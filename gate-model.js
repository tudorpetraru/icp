// Formal Weakest-Gate & Program-of-Record Inversion model across all ICP scenarios.
// Keep top-level scope side-effect-free so Node validation scripts can load it without a DOM.
const RL_SCALE = {
  1: { name: 'Principle', desc: 'Hypothesis, concept, or early debate (no experimental or institutional proof)' },
  2: { name: 'Formulated', desc: 'Mechanism, protocol, or policy framework defined on paper' },
  3: { name: 'Lab / Draft', desc: 'Bench proof, animal/preclinical model, or formal draft rule/treaty' },
  4: { name: 'Component', desc: 'Subsystem validated in controlled lab, Phase 1 human trial, or agency pilot' },
  5: { name: 'Relevant env', desc: 'Validated in relevant operating conditions, Phase 2 trial, or narrow enactment' },
  6: { name: 'Prototype', desc: 'Integrated demonstrator at realistic scale, Phase 3 trial, or multi-party pilot' },
  7: { name: 'Pre-operational', desc: 'Real-world deployment with fragility, coverage gaps, or unresolved edge cases' },
  8: { name: 'Operational', desc: 'Routine scale operation, but unclosed, single-chokepoint, or subsidy-dependent' },
  9: { name: 'Closed & resilient', desc: 'Sustained under disruption, supply interruption, and ongoing maintenance decay' }
};

const EFFORT_SCALE = {
  0: { name: 'Neglected', desc: 'Orphaned; virtually no dedicated funding or owner relative to veto power' },
  1: { name: 'Niche', desc: 'Small academic, philanthropic, or pilot work; far below closure scale' },
  2: { name: 'Active', desc: 'Meaningful public or private programs exist, though uneven or fragmented' },
  3: { name: 'Program of Record', desc: 'Heavy global capital, talent, and institutional focus already flowing here' }
};

const INVERSION_META = {
  starved: { label: 'Starved veto gate', cls: 'starved', color: '#b31e33' },
  overresourced: { label: 'Over-resourced upstream', cls: 'overresourced', color: '#b4570c' },
  capped: { label: 'Upstream-capped', cls: 'capped', color: '#475569' },
  risk: { label: 'Failure / risk branch', cls: 'risk', color: '#8f2438' },
  premise: { label: 'Scenario premise', cls: 'premise', color: '#64748b' },
  normal: { label: 'Proportional', cls: 'normal', color: '#09725f' }
};

function isPremiseNode(n) {
  return !!n && (n.layer === 'premise' || n.layer === 'given') && !n.sink;
}

function computeGateMetrics(plan, opts = {}) {
  const speculative = opts.speculative !== false;
  const nodes = plan.NODES || [];
  const links = plan.LINKS || [];
  const riskSet = new Set(plan.RISK || []);
  const nodeMap = new Map(nodes.map(n => [n.id, n]));

  // Active forward edges (excluding feedback loops and hidden speculative links)
  const forwardLinks = links.filter(l => l.type !== 'f' && (speculative || l.conf !== 'low'));
  const activeIn = new Map(nodes.map(n => [n.id, []]));
  const activeOut = new Map(nodes.map(n => [n.id, []]));
  const inDegree = new Map(nodes.map(n => [n.id, 0]));

  for (const l of forwardLinks) {
    if (!nodeMap.has(l.source) || !nodeMap.has(l.target)) continue;
    activeIn.get(l.target).push(l);
    activeOut.get(l.source).push(l);
    inDegree.set(l.target, inDegree.get(l.target) + 1);
  }

  // Kahn's topological sort
  const queue = [];
  for (const n of nodes) {
    if (inDegree.get(n.id) === 0) queue.push(n.id);
  }
  const topo = [];
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i];
    topo.push(id);
    for (const l of activeOut.get(id)) {
      const nextDeg = inDegree.get(l.target) - 1;
      inDegree.set(l.target, nextDeg);
      if (nextDeg === 0) queue.push(l.target);
    }
  }
  if (topo.length < nodes.length) {
    for (const n of nodes) if (!topo.includes(n.id)) topo.push(n.id);
  }

  // Effective RL & limiters propagation (AND min on strong links, OR max on orGroups)
  const eff = new Map();
  const lim = new Map();
  const blockingMap = new Map();
  const gatingOut = new Map(nodes.map(n => [n.id, new Set()]));

  const uniq = arr => [...new Set(arr)];

  for (const id of topo) {
    const v = nodeMap.get(id);
    const ins = activeIn.get(id);
    const activeInSources = new Set(ins.map(l => l.source));

    const activeOrGroups = (v.orGroups || [])
      .map(grp => grp.filter(m => activeInSources.has(m) && !isPremiseNode(nodeMap.get(m))))
      .filter(grp => grp.length > 0);
    const orMemberSet = new Set(activeOrGroups.flat());

    const andSources = uniq(
      ins.filter(l => l.type === 's' && !orMemberSet.has(l.source) && !isPremiseNode(nodeMap.get(l.source))).map(l => l.source)
    );

    for (const u of andSources) gatingOut.get(u).add(id);
    for (const grp of activeOrGroups) {
      for (const m of grp) gatingOut.get(m).add(id);
    }

    const upstreamTerms = [];
    for (const u of andSources) {
      upstreamTerms.push({ val: eff.get(u), limiters: lim.get(u) });
    }
    for (const grp of activeOrGroups) {
      let bestVal = -Infinity;
      let bestLimiters = [];
      for (const m of grp) {
        const val = eff.get(m);
        if (val > bestVal) {
          bestVal = val;
          bestLimiters = [...lim.get(m)];
        } else if (val === bestVal) {
          bestLimiters.push(...lim.get(m));
        }
      }
      upstreamTerms.push({ val: bestVal, limiters: uniq(bestLimiters) });
    }

    const minUp = upstreamTerms.length ? Math.min(...upstreamTerms.map(t => t.val)) : Infinity;
    const effectiveRL = Math.min(v.rl, minUp);
    let nodeLimiters;
    if (v.rl < minUp || minUp === Infinity) {
      nodeLimiters = [id];
    } else if (minUp < v.rl) {
      nodeLimiters = uniq(upstreamTerms.filter(t => t.val === minUp).flatMap(t => t.limiters));
    } else {
      nodeLimiters = uniq([id, ...upstreamTerms.filter(t => t.val === minUp).flatMap(t => t.limiters)]);
    }

    eff.set(id, effectiveRL);
    lim.set(id, nodeLimiters);
    blockingMap.set(id, nodeLimiters.filter(x => x !== id));
  }

  // Downstream reachability along gating edges (for vetoReach & sinkReach) and all forward edges
  function reachable(startId, adjMap, includeSelf = false) {
    const seen = new Set([startId]);
    const stack = [startId];
    while (stack.length) {
      const cur = stack.pop();
      for (const nxt of adjMap.get(cur)) {
        if (!seen.has(nxt)) {
          seen.add(nxt);
          stack.push(nxt);
        }
      }
    }
    if (!includeSelf) seen.delete(startId);
    return seen;
  }

  const forwardTargetsMap = new Map(nodes.map(n => [n.id, new Set(activeOut.get(n.id).map(l => l.target))]));
  const byId = new Map();

  // Pass 1: compute reach, capsNodes, and identify starved / risk
  for (const v of nodes) {
    const id = v.id;
    const isRisk = riskSet.has(id);
    const isPremise = isPremiseNode(v);
    const effectiveRL = eff.get(id);
    const closureDebt = v.rl - effectiveRL;
    const limiters = lim.get(id);
    const blockingLimiters = blockingMap.get(id);

    const gReach = reachable(id, gatingOut, false);
    let vetoReach = 0;
    let sinkReach = v.sink && !isRisk ? 1 : 0;
    for (const targetId of gReach) {
      if (riskSet.has(targetId)) continue;
      vetoReach++;
      if (nodeMap.get(targetId).sink) sinkReach++;
    }

    const capsNodes = [];
    for (const w of nodes) {
      if (w.id === id || riskSet.has(w.id)) continue;
      const wLim = lim.get(w.id);
      const wEff = eff.get(w.id);
      const wDebt = w.rl - wEff;
      if (wLim.includes(id) && (wEff <= 4 || wDebt > 0)) {
        capsNodes.push(w.id);
      }
    }

    let inversion = 'normal';
    if (isRisk) {
      inversion = 'risk';
    } else if (isPremise) {
      inversion = 'premise';
    } else if (v.rl <= 3 && v.effort <= 1 && (v.sink || vetoReach > 0 || capsNodes.length > 0)) {
      inversion = 'starved';
    }

    byId.set(id, {
      id,
      name: v.name,
      layer: v.layer,
      year: v.year,
      frag: v.frag,
      sink: !!v.sink,
      isRisk,
      isPremise,
      rl: v.rl,
      effort: v.effort,
      effectiveRL,
      closureDebt,
      limiters,
      blockingLimiters,
      vetoReach,
      sinkReach,
      capsNodes,
      inversion
    });
  }

  // Pass 2: identify over-resourced upstreams & upstream-capped nodes
  const starvedIds = new Set([...byId.values()].filter(m => m.inversion === 'starved').map(m => m.id));
  for (const m of byId.values()) {
    if (m.inversion === 'risk' || m.inversion === 'starved' || m.inversion === 'premise') continue;
    const fReach = reachable(m.id, forwardTargetsMap, false);
    let downstreamStarved = false;
    for (const tid of fReach) {
      if (riskSet.has(tid)) continue;
      const tm = byId.get(tid);
      if (tm.effectiveRL <= 3 && tm.limiters.some(lid => lid !== m.id && starvedIds.has(lid))) {
        downstreamStarved = true;
        break;
      }
    }
    if (m.effort === 3 && (m.closureDebt >= 2 || downstreamStarved)) {
      m.inversion = 'overresourced';
    } else if (m.closureDebt > 0) {
      m.inversion = 'capped';
    }
  }

  const allMetrics = [...byId.values()];
  const starved = allMetrics
    .filter(m => m.inversion === 'starved')
    .sort((a, b) =>
      (b.sinkReach * 3 + b.capsNodes.length * 2 + b.vetoReach - b.rl * 2 - b.effort) -
      (a.sinkReach * 3 + a.capsNodes.length * 2 + a.vetoReach - a.rl * 2 - a.effort)
    );
  const overresourced = allMetrics
    .filter(m => m.inversion === 'overresourced')
    .sort((a, b) =>
      (b.effort * 3 + b.closureDebt + b.vetoReach) -
      (a.effort * 3 + a.closureDebt + a.vetoReach)
    );

  const nonRiskNonPremise = allMetrics.filter(m => !m.isRisk && !m.isPremise);
  const avgRL = nonRiskNonPremise.length ? Number((nonRiskNonPremise.reduce((s, m) => s + m.rl, 0) / nonRiskNonPremise.length).toFixed(1)) : 0;
  const avgEffectiveRL = nonRiskNonPremise.length ? Number((nonRiskNonPremise.reduce((s, m) => s + m.effectiveRL, 0) / nonRiskNonPremise.length).toFixed(1)) : 0;
  const maintainCount = nodes.filter(n => n.frag === 'maintain').length;

  return {
    byId,
    starved,
    overresourced,
    summary: {
      total: nodes.length,
      starvedCount: starved.length,
      overresourcedCount: overresourced.length,
      cappedCount: allMetrics.filter(m => m.closureDebt > 0 && !m.isRisk && !m.isPremise).length,
      avgRL,
      avgEffectiveRL,
      maintainPct: nodes.length ? Math.round((maintainCount / nodes.length) * 100) : 0
    }
  };
}
