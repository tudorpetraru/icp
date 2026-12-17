const { MAP, LAYERS, NODES, LINKS, SHADOW, PILLARS, TREE, RISK } = singlePlan();
/* Each page provides read-only scenario data shared with its goal tree and work breakdown. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = shellEsc;
  const small = matchMedia('(max-width:960px)');
  const chart = $('chart'), filtersEl = $('filters'), inspector = $('inspector');
  const kindKeys = Object.keys(SHELL_KINDS);

  const pillarByGoal = new Map();
  PILLARS.forEach((p, pi) => {
    p.nodes.forEach((gid, gi) => pillarByGoal.set(gid, { name: p.name, code: `${pi + 1}.${gi + 1}` }));
  });

  const nodes = NODES.map(n => {
    const pInfo = pillarByGoal.get(n.id) || { name: '', code: '' };
    const actions = [];
    const packages = (TREE[n.id] || []).map(([name, done, tasks], j) => {
      const pid = `${n.id}.${j + 1}`;
      const pkgCode = pInfo.code ? `${pInfo.code}.${j + 1}` : String(j + 1);
      const pkgActions = tasks.map((raw, k) => {
        const now = raw.startsWith('!');
        const body = now ? raw.slice(1) : raw;
        const act = {
          id: `${pid}.${k + 1}`,
          code: `${pkgCode}.${k + 1}`,
          kind: body[0],
          discipline: SHELL_KINDS[body[0]],
          now,
          name: body.slice(2)
        };
        actions.push(act);
        return act;
      });
      return { id: pid, code: pkgCode, name, done, actions: pkgActions };
    });
    const searchBlob = [
      n.name, n.year, n.id, n.desc, pInfo.name,
      ...packages.flatMap(p => [p.name, p.done, ...p.actions.map(a => `${a.name} ${a.discipline}`)])
    ].join(' ').toLowerCase();
    return {
      ...n,
      radius: Math.round(19 + (n.r - 14) * .38),
      pillar: pInfo.name,
      packages,
      actions,
      searchBlob
    };
  });

  const byId = new Map(nodes.map(n => [n.id, n]));
  const node = id => byId.get(id);
  const hidden = new Set();
  const kindOn = new Set(kindKeys);
  const colors = { up: '#b4570c', down: '#067c9e', risk: '#c22f42', edge: '#536075', feedback: '#86734a' };

  let query = '';
  let nowOnly = false;
  let speculative = MAP.key === 'longevity';
  let risks = false;
  let selected = null;
  let direct = false;
  let currentZoom = 1;
  let gateMode = false;
  let gateMetrics = computeGateMetrics({ NODES, LINKS, RISK }, { speculative });
  let starterDismissed = false;
  const starters = (typeof STARTER_TRACES !== 'undefined' && STARTER_TRACES[MAP.key]) || [];

  renderTopNav($('sitepages'), {
    view: 'map',
    currentKey: MAP.key,
    mapHref: MAP.diagram,
    treeHref: MAP.file,
    workHref: workURL(MAP.key),
    guideModalId: 'guide'
  });

  $('tools').innerHTML = `
    <button type="button" id="gatebtn" aria-pressed="false" title="Highlight starved weakest gates and Program-of-Record inversion">Weakest-gate lens</button>
    <button type="button" id="minus" class="zoom" aria-label="Zoom out">−</button>
    <button type="button" id="plus" class="zoom" aria-label="Zoom in">+</button>
    <button type="button" id="fit" title="Fit visible nodes">Fit</button>
    <button type="button" id="reset" title="Reset layout and filters">Reset</button>`;

  document.querySelector('footer').innerHTML = `
    <span id="stats"></span>
    <span class="desktop-hint">Select to trace · Drag to move · Scroll to zoom · Esc to clear</span>
    <span id="scale">100%</span>`;

  const filterUI = initFilterShell(filtersEl, 'Filter milestones, years or actions');

  const matchesWork = n => n.actions.some(a => (!nowOnly || a.now) && kindOn.has(a.kind));
  const matchesQuery = n => !query || n.searchBlob.includes(query);
  const nodeShown = n => matchesQuery(n) && matchesWork(n);
  const isLayerMuted = n => hidden.has(n.layer);
  const nodeActive = n => nodeShown(n) && !isLayerMuted(n);
  const edgeShown = e => nodeShown(node(e.source)) && nodeShown(node(e.target)) && (speculative || e.conf !== 'low');
  const edgeActive = e => edgeShown(e) && !isLayerMuted(node(e.source)) && !isLayerMuted(node(e.target));
  const related = (e, n) => e.source === n.id || e.target === n.id;
  const speculativeOnly = nodes.filter(n => !LINKS.some(e => e.conf !== 'low' && related(e, n))).length;

  // Compact year groups with equal column spacing. Every disc shows its exact year.
  const breaks = MAP.columnEnds;
  const columns = [];
  const layers = Object.keys(LAYERS);
  let lower = MAP.ticks[0];
  for (const end of breaks) {
    const group = nodes.filter(n => n.year >= lower && n.year <= end)
      .sort((a, b) => a.year - b.year || layers.indexOf(a.layer) - layers.indexOf(b.layer));
    const count = Math.ceil(group.length / 7), size = Math.ceil(group.length / count);
    for (let i = 0; i < group.length; i += size) {
      const part = group.slice(i, i + size);
      const first = part[0].year, last = part.at(-1).year;
      part.sort((a, b) => layers.indexOf(a.layer) - layers.indexOf(b.layer) || a.year - b.year);
      columns.push({ label: first === last ? String(first) : first + '–' + last, part });
    }
    lower = end + 1;
  }

  const cols = columns.length, rows = Math.max(...columns.map(c => c.part.length));
  const svg = d3.select(chart).append('svg').attr('role', 'group').attr('aria-label', MAP.heading);
  const defs = svg.append('defs');
  for (const [name, color] of Object.entries(colors)) {
    defs.append('marker').attr('id', 'arrow-' + name).attr('viewBox', '0 0 10 10')
      .attr('refX', 9).attr('refY', 5).attr('markerUnits', 'userSpaceOnUse')
      .attr('markerWidth', 8).attr('markerHeight', 8).attr('orient', 'auto')
      .append('path').attr('d', 'M0,0 L10,5 L0,10Z').attr('fill', color);
  }

  const g = svg.append('g'), grid = g.append('g').attr('class', 'axis');
  const axis = grid.selectAll('g').data(columns).join('g');
  axis.append('text').attr('text-anchor', 'middle').attr('y', 21).text(c => c.label);

  const edge = g.append('g').selectAll('path').data(LINKS).join('path').attr('class', 'edge');
  const shadow = g.append('g').selectAll('path').data(SHADOW).join('path')
    .attr('class', 'edge risk').attr('stroke', colors.risk).attr('stroke-dasharray', '6 4')
    .attr('stroke-width', 2.2).attr('marker-end', 'url(#arrow-risk)');
  const dot = g.append('g').selectAll('g').data(nodes).join('g')
    .attr('class', 'node').attr('data-node', n => n.id).attr('role', 'button').attr('tabindex', 0)
    .attr('aria-label', n => n.name + ', ' + n.year + ', ' + LAYERS[n.layer].name);

  dot.each(function (n) {
    const sel = d3.select(this), c = LAYERS[n.layer].color;
    sel.append('title').text(n.name + ' · ' + n.year + '\n' + n.desc);
    sel.append('circle').attr('r', n.radius + 5).attr('fill', 'var(--paper)');
    if (n.frag === 'maintain') sel.append('circle').attr('class', 'pulse').attr('r', n.radius + 3)
      .attr('stroke', c).attr('stroke-width', 2).attr('fill', 'none');
    if (n.sink) sel.append('circle').attr('r', n.radius + 6).attr('fill', 'none')
      .attr('stroke', c).attr('stroke-width', 1.6).attr('stroke-dasharray', '3 2');
    sel.append('circle').attr('class', 'disc').attr('r', n.radius).attr('stroke', c)
      .attr('stroke-width', 2.6).attr('fill', c).attr('fill-opacity', .16);
    sel.append('circle').attr('class', 'gate-ring').attr('r', n.radius + 7).attr('fill', 'none');
    sel.append('circle').attr('class', 'focus').attr('r', n.radius + 9).attr('fill', 'none');
    sel.append('text').attr('class', 'gate-tag').attr('text-anchor', 'middle').attr('y', -(n.radius + 12)).text('WEAKEST GATE');
    sel.append('text').attr('class', 'year').attr('text-anchor', 'middle').attr('dy', '.35em').text(n.year);
    const label = sel.append('text').attr('class', 'label').attr('text-anchor', 'middle');
    const words = n.name.split(' ').flatMap(w => w.length > 17 ? w.split(/(?<=-)/) : [w]), lines = [];
    let current = '';
    for (const word of words) {
      const line = (current + (current.endsWith('-') ? '' : ' ') + word).trim();
      if (current && line.length > 17) { lines.push(current); current = word; }
      else current = line;
    }
    lines.push(current);
    n.lines = lines.length;
    lines.forEach((s, i) => label.append('tspan').attr('x', 0).attr('y', n.radius + 20 + i * 14).text(s));
  });

  const emptyEl = document.createElement('div');
  emptyEl.id = 'empty';
  emptyEl.className = 'empty-state';
  emptyEl.setAttribute('role', 'status');
  emptyEl.hidden = true;
  emptyEl.innerHTML = '<strong>No matching milestones</strong><p>Try another search or enable more layers and action types.</p><button type="button" id="emptyClear">Clear filters</button>';
  chart.appendChild(emptyEl);
  emptyEl.querySelector('#emptyClear').onclick = () => resetFilters();

  const starterBar = document.createElement('div');
  starterBar.className = 'starter-bar';
  starterBar.setAttribute('role', 'region');
  starterBar.setAttribute('aria-label', 'Starter traces');
  if (starters.length) {
    starterBar.innerHTML = `<span class="starter-label">Try tracing:</span>` +
      starters.map((s, idx) => `<button type="button" class="starter-pill" data-starter-idx="${idx}" title="${esc(s.desc)}">${esc(s.label)}</button>`).join('') +
      `<button type="button" class="starter-close" aria-label="Dismiss starter traces">×</button>`;
    chart.appendChild(starterBar);
    starterBar.addEventListener('click', e => {
      e.stopPropagation();
      if (e.target.closest('.starter-close')) {
        starterDismissed = true;
        starterBar.hidden = true;
        return;
      }
      const btn = e.target.closest('[data-starter-idx]');
      if (btn) applyStarter(starters[Number(btn.dataset.starterIdx)]);
    });
  } else {
    starterBar.hidden = true;
  }

  const gateBanner = document.createElement('div');
  gateBanner.className = 'gate-banner';
  gateBanner.setAttribute('role', 'region');
  gateBanner.setAttribute('aria-label', 'Weakest-gate lens key');
  gateBanner.hidden = true;
  chart.appendChild(gateBanner);
  gateBanner.addEventListener('click', e => {
    e.stopPropagation();
    if (e.target.closest('.gate-banner-close')) {
      gateMode = false;
      refresh(true);
    }
  });

  function applyStarter(item) {
    if (!item) return;
    if (item.id && node(item.id)) {
      choose(node(item.id));
      return;
    }
    if (item.filter === 'now') {
      hidden.clear();
      query = '';
      filterUI.search.value = '';
      kindKeys.forEach(k => kindOn.add(k));
      nowOnly = true;
      selected = null;
      setHash('');
      refresh();
      fit();
    }
  }

  function walk(start, from, to) {
    const seen = new Set([start]), paths = new Set();
    for (const id of seen) {
      for (const l of LINKS) {
        if (l.type === 'f' || l[from] !== id || !edgeActive(l)) continue;
        paths.add(l);
        seen.add(l[to]);
      }
      if (direct) break;
    }
    seen.delete(start);
    return { seen, paths };
  }

  function paint(focus) {
    const up = focus && walk(focus.id, 'target', 'source');
    const down = focus && walk(focus.id, 'source', 'target');
    const focusLimSet = new Set(focus ? (gateMetrics.byId.get(focus.id)?.blockingLimiters || []) : []);
    const active = n => !focus || n === focus || up.seen.has(n.id) || down.seen.has(n.id) || (gateMode && focusLimSet.has(n.id));
    const sideNodes = new Set();
    if (focus) {
      for (const e of [...LINKS.filter(l => l.type === 'f'), ...(risks ? SHADOW : [])])
        if (edgeActive(e) && related(e, focus)) sideNodes.add(e.source === focus.id ? e.target : e.source);
    }
    const gateVisual = {
      starved:       { fill: '#b31e33', opacity: 0.24, stroke: '#b31e33', width: 3.2 },
      overresourced: { fill: '#c96a1e', opacity: 0.20, stroke: '#c96a1e', width: 3.0 },
      capped:        { fill: '#475569', opacity: 0.14, stroke: '#475569', width: 2.4 },
      risk:          { fill: '#8f2438', opacity: 0.10, stroke: '#8f2438', width: 1.8 },
      premise:       { fill: '#94a3b8', opacity: 0.08, stroke: '#94a3b8', width: 1.6 },
      normal:        { fill: '#94a3b8', opacity: 0.08, stroke: '#94a3b8', width: 1.6 }
    };
    chart.classList.toggle('gate-mode', gateMode);
    dot.style('display', n => nodeShown(n) ? null : 'none')
      .classed('chosen', n => focus === n)
      .classed('layer-muted', n => isLayerMuted(n))
      .classed('gate-starved', n => gateMode && gateMetrics.byId.get(n.id)?.inversion === 'starved')
      .classed('gate-overresourced', n => gateMode && gateMetrics.byId.get(n.id)?.inversion === 'overresourced')
      .classed('gate-capped', n => gateMode && gateMetrics.byId.get(n.id)?.inversion === 'capped')
      .classed('gate-limiter', n => gateMode && !!focus && focusLimSet.has(n.id))
      .attr('aria-pressed', n => n === selected)
      .attr('opacity', n => isLayerMuted(n) ? .22 : active(n) ? 1 : sideNodes.has(n.id) ? .7 : .16);
    dot.select('.year').text(n => {
      if (!gateMode) return n.year;
      const m = gateMetrics.byId.get(n.id);
      if (!m) return n.year;
      return m.closureDebt > 0 ? `${m.rl}→${m.effectiveRL}` : `RL ${m.effectiveRL}`;
    });
    dot.select('title').text(n => {
      if (!gateMode) return n.name + ' · ' + n.year + '\n' + n.desc;
      const m = gateMetrics.byId.get(n.id);
      if (!m) return n.name;
      const limText = m.blockingLimiters.length
        ? ' (capped by ' + m.blockingLimiters.map(id => node(id)?.name || id).join(', ') + ')'
        : '';
      return `${n.name} · Local RL ${m.rl}/9, Effective RL ${m.effectiveRL}/9${limText} · 2026 resourcing: ${EFFORT_SCALE[m.effort].name} (${m.effort}/3)`;
    });
    dot.select('.disc')
      .attr('fill', n => gateMode ? gateVisual[gateMetrics.byId.get(n.id)?.inversion || 'normal'].fill : LAYERS[n.layer].color)
      .attr('fill-opacity', n => gateMode ? gateVisual[gateMetrics.byId.get(n.id)?.inversion || 'normal'].opacity : .16)
      .attr('stroke-width', n => gateMode ? gateVisual[gateMetrics.byId.get(n.id)?.inversion || 'normal'].width : 2.6)
      .attr('stroke', n => {
        if (!gateMode) return up?.seen.has(n.id) ? colors.up : down?.seen.has(n.id) ? colors.down : LAYERS[n.layer].color;
        return gateVisual[gateMetrics.byId.get(n.id)?.inversion || 'normal'].stroke;
      });
    edge.each(function (e) {
      const path = d3.select(this), feedback = e.type === 'f', low = e.conf === 'low';
      const shown = edgeShown(e), muted = !edgeActive(e);
      const dir = !muted && (up?.paths.has(e) ? 'up' : down?.paths.has(e) ? 'down' : null);
      const lit = !muted && (dir || (feedback && focus && edgeActive(e) && related(e, focus)));
      const kind = muted ? 'edge' : (dir || (feedback ? 'feedback' : 'edge'));
      path.style('display', shown ? null : 'none')
        .classed('layer-muted', muted)
        .attr('stroke', muted ? '#9aa3af' : colors[kind])
        .attr('stroke-width', (e.type === 's' ? 1.7 : 1.05) + (lit ? 1 : 0))
        .attr('stroke-dasharray', feedback ? '5 5' : low ? '2 4' : null)
        .attr('opacity', muted ? (focus ? .04 : .12) : lit ? (low ? .75 : 1) : focus ? .06 : low ? .32 : .44)
        .attr('marker-end', lit ? 'url(#arrow-' + kind + ')' : null);
    });
    shadow.style('display', e => risks && edgeShown(e) ? null : 'none')
      .classed('layer-muted', e => !edgeActive(e))
      .attr('stroke', e => edgeActive(e) ? colors.risk : '#9aa3af')
      .attr('marker-end', e => edgeActive(e) ? 'url(#arrow-risk)' : null)
      .attr('opacity', e => !edgeActive(e) ? (focus ? .04 : .12) : !focus || related(e, focus) ? .9 : .09);
    return { up, down };
  }

  function crossColumn(part, preferred, previous, target, offset) {
    const clear = y => part.every(n => Math.abs(n.y - y) > n.radius + 7);
    const lanes = [preferred, previous, target, ...part.map(n => n.y - n.radius - 12 + offset / 3)];
    let best = preferred, cost = Infinity;
    for (const y of lanes) {
      if (!clear(y)) continue;
      const label = part.some(n => y > n.y + n.radius && y < n.y + n.radius + 26 + (n.lines - 1) * 14);
      const score = Math.abs(y - preferred) + .6 * Math.abs(y - previous) + (label ? 42 : 0);
      if (score < cost) { best = y; cost = score; }
    }
    return best;
  }

  function route(e, i) {
    const a = node(e.source), b = node(e.target);
    const offset = ((i % 7) - 3) * 3;
    const sign = a.x <= b.x ? 1 : -1;
    const start = a.x + sign * (a.radius + 4), end = b.x - sign * (b.radius + 7);
    const path = d3.path();
    if (Math.abs(b.x - a.x) < 84) {
      const dir = a.col === cols - 1 ? -1 : 1;
      const x = a.x + dir * (51 + Math.abs(offset));
      path.moveTo(a.x + dir * (a.radius + 4), a.y);
      path.arcTo(x, a.y, x, b.y, 10);
      path.arcTo(x, b.y, b.x, b.y, 10);
      path.lineTo(b.x + dir * (b.radius + 7), b.y);
    } else if (Math.abs(a.col - b.col) > 1 && !a.moved && !b.moved) {
      const steps = Math.abs(a.col - b.col), dx = (b.x - a.x) / steps;
      let y = a.y;
      path.moveTo(start, y);
      for (let j = 1; j <= steps; j++) {
        const x = a.x + (j - .5) * dx + offset;
        const next = j === steps ? b.y : crossColumn(columns[a.col + j * sign].part,
          j * 2 <= steps ? a.y : b.y, y, b.y, offset);
        if (next === y) continue;
        const bend = Math.min(9, Math.abs(next - y) / 2);
        path.arcTo(x, y, x, next, bend);
        path.arcTo(x, next, x + sign * 20, next, bend);
        y = next;
      }
      path.lineTo(end, b.y);
    } else {
      const mid = (start + end) / 2 + offset;
      const bend = Math.min(11, Math.abs(b.y - a.y) / 2, Math.abs(end - start) / 4);
      path.moveTo(start, a.y);
      path.arcTo(mid, a.y, mid, b.y, bend);
      path.arcTo(mid, b.y, end, b.y, bend);
      path.lineTo(end, b.y);
    }
    return path.toString();
  }

  function draw() {
    dot.attr('transform', n => 'translate(' + n.x + ',' + n.y + ')');
    edge.attr('d', route);
    shadow.attr('d', route);
  }

  let worldW, worldH, viewW, viewH;
  const zoom = d3.zoom().scaleExtent([.08, 4]).on('zoom', e => {
    g.attr('transform', e.transform);
    currentZoom = e.transform.k;
    $('scale').textContent = Math.round(100 * currentZoom) + '%';
  });
  svg.call(zoom).on('dblclick.zoom', null).on('click', () => clear());

  function frame(x, y, k) {
    svg.call(zoom.transform, d3.zoomIdentity.translate(x, y).scale(k));
  }

  function fit(initial = false) {
    const activeShown = nodes.filter(nodeActive);
    const shown = activeShown.length ? activeShown : nodes.filter(nodeShown);
    if (!shown.length || !viewW || !viewH) return;
    const x0 = initial ? -24 : Math.min(...shown.map(n => n.x - 68));
    const x1 = initial ? worldW + 24 : Math.max(...shown.map(n => n.x + 68));
    const y0 = initial ? -8 : Math.min(0, ...shown.map(n => n.y - 40));
    const y1 = initial ? worldH + 16 : Math.max(...shown.map(n => n.y + n.radius + n.lines * 14 + 16));
    let k = Math.min(viewW / Math.max(1, x1 - x0), viewH / Math.max(1, y1 - y0), 1.25);
    if (initial && small.matches) k = Math.max(.93, k);
    frame(Math.max(0, (viewW - (x1 - x0) * k) / 2) - x0 * k, Math.max(0, (viewH - (y1 - y0) * k) / 2) - y0 * k, k);
  }

  function ensureVisible(n) {
    if (!viewW || !viewH) return;
    const t = d3.zoomTransform(svg.node()), k = small.matches ? Math.max(t.k, .92) : t.k;
    const x = t.applyX(n.x), y = t.applyY(n.y);
    if (t.k === k && x > 68 * k && x < viewW - 68 * k && y > 35 * k && y < viewH - 80 * k) return;
    frame(viewW / 2 - n.x * k, viewH / 2 - (n.y + 18) * k, k);
  }

  function layout() {
    viewW = chart.clientWidth;
    viewH = chart.clientHeight;
    if (!viewW || !viewH) return;
    const cw = Math.max(138, viewW / cols), rh = Math.max(110, (viewH - 32) / rows);
    worldW = cw * cols;
    worldH = 32 + rows * rh;
    axis.attr('transform', (_, i) => 'translate(' + ((i + .5) * cw) + ',0)');
    columns.forEach(({ part }, col) => {
      part.forEach((n, j) => {
        n.col = col;
        n.moved = false;
        n.x = (col + .5) * cw;
        n.y = 32 + (j + .5) * (worldH - 32) / part.length - 17;
      });
    });
    draw();
    fit(true);
    if (selected && nodeShown(selected)) ensureVisible(selected);
  }

  dot.call(d3.drag().clickDistance(4)
    .on('start', function () { d3.select(this).raise(); })
    .on('drag', (e, n) => { n.x = e.x; n.y = e.y; n.moved = true; draw(); }))
    .on('click', (e, n) => { e.stopPropagation(); choose(n); })
    .on('pointerenter', (e, n) => { if (!selected && e.pointerType === 'mouse') paint(n); })
    .on('pointerleave', () => { if (!selected) paint(null); })
    .on('keydown', (e, n) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(n); }
    })
    .on('focus', (e, n) => { if (e.currentTarget.matches(':focus-visible')) ensureVisible(n); });

  function renderLeftFilters(activeNodes) {
    filterUI.status.innerHTML = `<span><b>${activeNodes.length}</b> of ${nodes.length} milestones</span>`;

    const layerItems = layers.map(key => ({
      key,
      name: LAYERS[key].name,
      color: LAYERS[key].color,
      count: nodes.filter(n => n.layer === key && matchesQuery(n) && matchesWork(n)).length
    }));

    const basePool = nodes.filter(n => !hidden.has(n.layer) && matchesQuery(n));
    const kindCounts = Object.fromEntries(kindKeys.map(k => [
      k,
      basePool.reduce((sum, n) => sum + n.actions.filter(a => (!nowOnly || a.now) && a.kind === k).length, 0)
    ]));
    const nowCount = basePool.reduce((sum, n) => sum + n.actions.filter(a => a.now && kindOn.has(a.kind)).length, 0);

    const lowCount = LINKS.filter(l => l.conf === 'low').length;
    filterUI.body.innerHTML = `
      ${renderLayerSection('Layers', layerItems, hidden, 'dot')}
      ${renderWorkFilters(nowOnly, nowCount, kindOn, kindCounts)}
      <section class="filter-section">
        <h3>Links &amp; lens</h3>
        <div class="check-list">
          <label class="check-row check-counted"><input id="specbtn" type="checkbox" ${speculative ? 'checked' : ''}><span>Speculative links</span><span class="count">${lowCount}</span></label>
          <label class="check-row check-counted risk"><input id="riskbtn" type="checkbox" ${risks ? 'checked' : ''}><span>Risk links</span><span class="count">${SHADOW.length}</span></label>
          <label class="check-row check-counted"><input id="gateCheck" type="checkbox" ${gateMode ? 'checked' : ''}><span>Weakest-gate lens</span><span class="count">${gateMetrics.starved.length}</span></label>
        </div>
        ${speculativeOnly && !speculative ? `<p class="filter-note">${speculativeOnly} goals have only speculative links. Turn on <b>Speculative links</b> to see them.</p>` : ''}
      </section>`;
  }

  function crossLinks(n) {
    const ref = MAP.key + '.' + n.id;
    const refs = RELATED.filter(pair => pair.includes(ref)).map(pair => pair.find(id => id !== ref));
    if (!refs.length) return '';
    return renderRelSection('Related scenarios', refs.map(r => {
      const [key, id] = r.split('.'), m = MAPS.find(x => x.key === key);
      return { name: m.name + ' · ' + id, arrow: '↗', href: `${m.diagram}#${id}`, info: 'Cross-scenario reference' };
    }));
  }

  function renderOverview(shownNodes, activeNodes) {
    const shownSet = new Set(shownNodes);
    const groups = PILLARS.map(p => {
      const items = p.nodes.map(node).filter(n => shownSet.has(n));
      if (!items.length) return '';
      return `<div class="list-group">${esc(p.name)}</div>` + items.map(n => {
        const nowCount = n.actions.filter(a => a.now).length;
        return `<button type="button" class="item-row${isLayerMuted(n) ? ' muted' : ''}" data-go="${n.id}">
          <span class="dot" style="--color:${LAYERS[n.layer].color}"></span>
          <strong>${esc(n.name)}</strong>
          <span class="year">${n.year}</span>
          <small>${n.actions.length} actions · ${nowCount} start now</small>
        </button>`;
      }).join('');
    }).join('');

    const starterHtml = starters.length ? `<section class="insp-section">
        <h3>Start here</h3>
        <div class="starter-list">${starters.map((s, idx) => `<button type="button" class="starter-btn" data-starter-idx="${idx}">
          <strong>${esc(s.label)} →</strong>
          <small>${esc(s.desc)}</small>
        </button>`).join('')}</div>
      </section>` : '';

    return `<div class="eyebrow">Overview</div>
      <h2 class="insp-title">${esc(MAP.heading)}</h2>
      <p class="insp-desc">${esc(MAP.summary)}</p>
      ${starterHtml}
      ${renderGateOverview(gateMetrics, node, { showToggle: true, gateMode })}
      <section class="insp-section">
        <h3>Milestones · ${activeNodes.length}</h3>
        <div>${groups || '<p class="note">No milestones match the active filters.</p>'}</div>
      </section>
      <section class="insp-section">
        <h3>Key</h3>
        <div class="legend-list">
          <span class="swatch-wrap"><i class="legend-line"></i></span><span>Strong dependency</span>
          <span class="swatch-wrap"><i class="legend-line partial"></i></span><span>Partial support</span>
          ${LINKS.some(e => e.type === 'f') ? '<span class="swatch-wrap"><i class="legend-line feedback"></i></span><span>Feedback or influence</span>' : ''}
          <span class="swatch-wrap"><i class="legend-line low"></i></span><span>Speculative link</span>
          <span class="swatch-wrap"><span class="dot" style="--color:var(--down)"></span></span><span>Pulsing ring: ongoing maintenance</span>
        </div>
      </section>`;
  }

  function renderDetails(n, trace) {
    const mapEdgeRows = (list, isInputDir) => list.map(l => {
      const isInput = isInputDir === undefined ? l.target === n.id : isInputDir;
      const other = node(isInput ? l.source : l.target);
      const info = [l.conf === 'low' ? 'Speculative' : '', l.type === 'w' ? 'Partial' : '', l.label].filter(Boolean).join(' · ');
      return { id: other.id, name: other.name, year: other.year, arrow: isInput ? '←' : '→', info, cls: isLayerMuted(other) ? 'muted' : '' };
    });

    const links = LINKS.filter(l => related(l, n) && edgeShown(l));
    const input = links.filter(l => l.target === n.id && l.type !== 'f');
    const output = links.filter(l => l.source === n.id && l.type !== 'f');
    const feedback = links.filter(l => l.type === 'f');
    const risk = risks ? SHADOW.filter(l => related(l, n) && edgeShown(l)) : [];
    const hiddenCount = LINKS.filter(l => related(l, n) && !edgeShown(l)).length;
    const layer = LAYERS[n.layer];
    const nowCount = n.actions.filter(a => a.now).length;

    const pills = [
      { text: `${MAP.yearLabel} ${n.year}` },
      { text: n.frag === 'maintain' ? 'Ongoing' : 'Milestone' },
      ...(n.sink ? [{ text: MAP.sinkLabel, cls: 'risk' }] : []),
      ...(RISK.includes(n.id) ? [{ text: 'Risk to prevent', cls: 'risk' }] : []),
      ...(n.evidence ? [{ text: `Evidence · ${n.evidence}` }] : []),
      { text: `${n.actions.length} actions · ${nowCount} now` }
    ];

    const indirectUp = Math.max(0, trace.up.seen.size - input.length);
    const indirectDown = Math.max(0, trace.down.seen.size - output.length);

    return `<div class="insp-bar">
        <button type="button" data-command="back">← Overview</button>
        <div class="seg-toggle">
          <button type="button" aria-pressed="${!direct}" data-command="full">Full trace</button>
          <button type="button" aria-pressed="${direct}" data-command="direct">Direct only</button>
        </div>
      </div>
      <div class="eyebrow"><span class="dot" style="--color:${layer.color}"></span>${esc(layer.name)}${n.pillar && layer.name.toLowerCase() !== n.pillar.toLowerCase() ? ' · ' + esc(n.pillar) : ''}</div>
      <h2 class="insp-title">${esc(n.name)}</h2>
      ${renderMetaPills(pills)}
      <p class="insp-desc">${esc(n.desc)}</p>
      ${n.source ? `<p class="insp-ref"><a target="_blank" rel="noopener" href="${esc(n.source[1])}">${esc(n.source[0])} ↗</a></p>` : ''}
      ${renderGateCard(gateMetrics.byId.get(n.id), node)}
      ${renderChallengeBox({ scenarioKey: MAP.key, scenarioName: MAP.heading, nodeId: n.id, nodeName: n.name, year: n.year, page: MAP.diagram, hash: n.id })}
      ${hiddenCount ? `<p class="note">${hiddenCount} adjacent ${hiddenCount === 1 ? 'link is' : 'links are'} hidden by filters.</p>` : ''}
      ${renderRelSection('Direct inputs', mapEdgeRows(input, true), 'up')}
      ${indirectUp ? `<p class="note">+ ${indirectUp} indirect upstream</p>` : ''}
      ${renderRelSection('Direct outputs', mapEdgeRows(output, false), 'down')}
      ${indirectDown ? `<p class="note">+ ${indirectDown} indirect downstream</p>` : ''}
      ${renderRelSection('Feedback / influence', mapEdgeRows(feedback), '')}
      ${renderRelSection('Risks', mapEdgeRows(risk), 'risk')}
      ${crossLinks(n)}
      <section class="insp-section">
        <h3>Work packages · ${n.packages.length}</h3>
        ${renderPackageCards(n.packages)}
      </section>`;
  }

  function refresh(keepScroll = false) {
    if (selected && (!nodeShown(selected) || isLayerMuted(selected))) selected = null;
    gateMetrics = computeGateMetrics({ NODES, LINKS, RISK }, { speculative });
    $('gatebtn').setAttribute('aria-pressed', String(gateMode));
    const shownNodes = nodes.filter(nodeShown);
    const activeNodes = shownNodes.filter(n => !isLayerMuted(n));
    emptyEl.hidden = shownNodes.length > 0;
    gateBanner.hidden = !gateMode;
    if (gateMode) {
      const s = gateMetrics.summary;
      gateBanner.innerHTML = `<div class="gate-banner-top">
          <div class="gate-banner-keys">
            <span class="gate-key-item"><span class="dot" style="--color:#b31e33"></span>Starved bottleneck (${s.starvedCount})</span>
            <span class="gate-key-item"><span class="dot" style="--color:#c96a1e"></span>Heavily funded upstream (${s.overresourcedCount})</span>
            <span class="gate-key-item"><span class="dot" style="--color:#475569"></span>Capped by upstream (${s.cappedCount})</span>
          </div>
          <button type="button" class="gate-banner-close">Exit lens ×</button>
        </div>
        <div class="gate-banner-help">Discs show <b>2026 Readiness (RL 1–9)</b>. <b>"6→3"</b> = locally RL 6, capped to RL 3 by a weaker prerequisite. Click any node to trace its weakest gate.</div>`;
    }
    starterBar.hidden = !starters.length || starterDismissed || !!selected || !!query || nowOnly ||
      hidden.size > 0 || kindOn.size !== kindKeys.length || !shownNodes.length;
    const trace = paint(selected);
    renderLeftFilters(activeNodes);

    const top = inspector.scrollTop;
    inspector.innerHTML = selected ? renderDetails(selected, trace) : renderOverview(shownNodes, activeNodes);
    inspector.scrollTop = keepScroll ? top : 0;

    updateViewLinks({
      mapHref: MAP.diagram + (selected ? '#' + selected.id : ''),
      treeHref: MAP.file + (selected ? '#' + selected.id : ''),
      workHref: workURL(MAP.key, selected?.id)
    });

    $('stats').textContent = activeNodes.length + ' nodes · ' + LINKS.filter(edgeActive).length + ' links' +
      (risks ? ' · ' + SHADOW.filter(edgeActive).length + ' risks' : '') + ' · Rev ' + MAP.revision;
  }

  function setHash(id) {
    if (location.hash.slice(1) !== id) history.replaceState(null, '', location.href.split('#')[0] + (id ? '#' + id : ''));
  }

  function choose(n) {
    hidden.delete(n.layer);
    if (!nodeShown(n)) {
      query = '';
      filterUI.search.value = '';
      nowOnly = false;
      kindKeys.forEach(k => kindOn.add(k));
    }
    selected = n;
    setHash(n.id);
    refresh();
    ensureVisible(n);
  }

  function clear() {
    selected = null;
    setHash('');
    refresh();
  }

  function resetFilters() {
    hidden.clear();
    query = '';
    filterUI.search.value = '';
    nowOnly = false;
    kindKeys.forEach(k => kindOn.add(k));
    speculative = MAP.key === 'longevity';
    risks = false;
    direct = false;
    gateMode = false;
    clear();
    layout();
  }

  function readHash() {
    const n = node(location.hash.slice(1));
    if (n) choose(n); else clear();
  }

  filterUI.search.addEventListener('input', () => {
    query = filterUI.search.value.trim().toLowerCase();
    refresh();
  });

  filterUI.reset.addEventListener('click', resetFilters);

  filterUI.body.addEventListener('change', e => {
    const grp = e.target.dataset.group;
    const k = e.target.dataset.kind;
    if (grp) {
      if (e.target.checked) hidden.delete(grp);
      else hidden.add(grp);
    } else if (k) {
      if (e.target.checked) kindOn.add(k);
      else kindOn.delete(k);
    } else if (e.target.id === 'filterNow') {
      nowOnly = e.target.checked;
    } else if (e.target.id === 'specbtn') {
      speculative = e.target.checked;
    } else if (e.target.id === 'riskbtn') {
      risks = e.target.checked;
    } else if (e.target.id === 'gateCheck') {
      gateMode = e.target.checked;
    }
    refresh(true);
    const sel = grp ? `input[data-group="${grp}"]` : k ? `input[data-kind="${k}"]` : `#${e.target.id}`;
    filterUI.body.querySelector(sel)?.focus({ preventScroll: true });
  });

  filterUI.body.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.action === 'show-all') { hidden.clear(); refresh(true); return; }
    if (btn.dataset.action === 'all-kinds') { kindKeys.forEach(k => kindOn.add(k)); refresh(true); }
  });

  inspector.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const { go, command, starterIdx } = btn.dataset;
    if (starterIdx !== undefined) { applyStarter(starters[Number(starterIdx)]); return; }
    if (go) { choose(node(go)); return; }
    if (command === 'back') { clear(); return; }
    if (command === 'toggle-gate') { gateMode = !gateMode; refresh(true); return; }
    if (command === 'direct' || command === 'full') {
      direct = command === 'direct';
      refresh(true);
    }
  });

  inspector.addEventListener('pointerover', e => {
    if (selected || e.pointerType !== 'mouse') return;
    const row = e.target.closest('.item-row[data-go]');
    if (row) paint(node(row.dataset.go));
  });
  inspector.addEventListener('pointerleave', () => {
    if (!selected) paint(null);
  });

  $('gatebtn').onclick = () => { gateMode = !gateMode; refresh(true); };
  $('plus').onclick = () => svg.call(zoom.scaleBy, 1.3);
  $('minus').onclick = () => svg.call(zoom.scaleBy, 1 / 1.3);
  $('fit').onclick = () => fit();
  $('reset').onclick = resetFilters;

  document.addEventListener('keydown', e => {
    if ($('guide').open) return;
    if (e.key === 'Escape') {
      if (document.activeElement === filterUI.search && filterUI.search.value) {
        query = '';
        filterUI.search.value = '';
        refresh();
      } else {
        clear();
      }
    }
    if (e.key === '/' && document.activeElement !== filterUI.search) {
      e.preventDefault();
      filterUI.search.focus();
    }
  });

  window.addEventListener('hashchange', readHash);
  new ResizeObserver(layout).observe(chart);
  layout();
  readHash();
})();
