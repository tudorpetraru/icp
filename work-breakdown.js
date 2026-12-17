(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = shellEsc;
  const colors = SCENARIO_COLORS;
  const model = createWorkModel(), index = model.index;
  const kindKeys = Object.keys(SHELL_KINDS);
  const mobile = matchMedia('(max-width:960px)');
  const total = (n, unit) => '<b>' + n + '</b> ' + unit + (n === 1 ? '' : 's');
  const countNow = actions => actions.filter(a => a.now).length;

  let scope = 'all', goal = null, selection = null, overview = [], lastOverview = 'all';
  let query = '', nowOnly = false;
  const hiddenGroups = new Set();
  const kindOn = new Set(kindKeys);
  let speculative = true, relatedOn = true, feedbackOn = false;
  let visibleNodeIds = null, visibleGoals = [], shownGoals = [];
  const computeAllGates = () => new Map([...PLANS.entries()].map(([k, plan]) => [k, computeGateMetrics(plan, { speculative })]));
  let gateMetricsByKey = computeAllGates();

  const inspector = $('inspector'), plot = $('plot'), emptyEl = $('empty');
  const filterUI = initFilterShell($('filters'), 'Find milestones, packages or actions');

  emptyEl.innerHTML = '<strong>No matching milestones</strong><p>Try another search or enable more scenarios, layers and action types.</p><button type="button" id="emptyClear">Clear filters</button>';
  emptyEl.querySelector('#emptyClear').onclick = () => resetFilters();

  renderTopNav($('sitepages'), {
    view: 'work',
    currentKey: scope,
    includeAll: true,
    onScopeChange: changeScope,
    mapHref: 'index.html',
    treeHref: 'icp_goal_tree.html',
    workHref: 'work-breakdown.html#all',
    guideHref: 'guide.html#work'
  });

  function options() {
    return { speculative, related: relatedOn, feedback: feedbackOn };
  }

  function go(id, replace = false) {
    if (location.hash !== '#' + id) history[replace ? 'replaceState' : 'pushState'](null, '', '#' + id);
    readPage();
  }

  function changeScope(key) {
    query = '';
    filterUI.search.value = '';
    nowOnly = false;
    hiddenGroups.clear();
    go(key);
  }

  function openItem(id) {
    const item = index.get(id);
    if (!item) return;
    hiddenGroups.delete(groupKey(index.get(item.goal)));
    const prefix = (!goal ? scope : lastOverview) === 'all' ? 'all/' : '';
    go(prefix + id, goal?.id === item.goal);
  }

  function resetFilters() {
    query = '';
    filterUI.search.value = '';
    nowOnly = false;
    hiddenGroups.clear();
    kindKeys.forEach(k => kindOn.add(k));
    speculative = true;
    relatedOn = true;
    feedbackOn = false;
    gateMetricsByKey = computeAllGates();
    if (goal) go(lastOverview);
    else build();
  }

  $('back').onclick = () => go(lastOverview);
  $('depth').onchange = () => readPage(true);

  const actionPasses = a => (!nowOnly || a.now) && kindOn.has(a.kind);
  const groupKey = g => scope === 'all' ? g.key : g.layer;
  const isNodeMuted = n => !goal && hiddenGroups.has(groupKey(index.get(n.goal)));

  function goalMatchesQueryAndWork(g) {
    const validActions = g.actions.filter(actionPasses);
    if (!validActions.length) return false;
    if (!query) return true;
    const gHit = [g.code, g.id, g.name, g.pillar, g.year, g.topic.name, g.desc]
      .some(s => String(s).toLowerCase().includes(query));
    if (gHit) return true;
    return g.packages.some(p => {
      if (!p.actions.some(actionPasses)) return false;
      if ([p.name, p.done, p.code].some(s => String(s).toLowerCase().includes(query))) return true;
      return p.actions.some(a => actionPasses(a) && [a.name, a.code, a.discipline].some(s => String(s).toLowerCase().includes(query)));
    });
  }

  function computeFilterState() {
    shownGoals = overview.filter(goalMatchesQueryAndWork);
    visibleGoals = shownGoals.filter(g => !hiddenGroups.has(groupKey(g)));
    const goalSet = new Set(shownGoals.map(g => g.id));

    if (!goal) {
      visibleNodeIds = new Set();
      for (const n of nodes) {
        if (n.level === 0) { if (goalSet.has(n.id)) visibleNodeIds.add(n.id); }
        else if (n.level === 1) { if (goalSet.has(n.goal) && n.actions.some(actionPasses)) visibleNodeIds.add(n.id); }
        else if (n.level === 2) { if (goalSet.has(n.goal) && actionPasses(n)) visibleNodeIds.add(n.id); }
      }
    } else {
      visibleNodeIds = new Set();
      for (const n of nodes) {
        if (n.goal !== goal.id) {
          visibleNodeIds.add(n.id);
        } else if (n.level === 0) {
          visibleNodeIds.add(n.id);
        } else if (n.level === 1) {
          const pkgMatch = n.actions.some(a => actionPasses(a) &&
            (!query || [n.name, n.done, n.code, a.name, a.code, a.discipline].some(s => String(s).toLowerCase().includes(query))));
          if (pkgMatch) visibleNodeIds.add(n.id);
        } else if (n.level === 2) {
          const pkg = index.get(n.parent);
          const actMatch = actionPasses(n) &&
            (!query || [pkg.name, pkg.done, pkg.code, n.name, n.code, n.discipline].some(s => String(s).toLowerCase().includes(query)));
          if (actMatch) visibleNodeIds.add(n.id);
        }
      }
    }
  }

  function renderLeftFilters() {
    const groupKey = g => scope === 'all' ? g.key : g.layer;
    const groupItems = scope === 'all'
      ? MAPS.map(m => ({
        key: m.key,
        name: m.name,
        color: colors[m.key],
        count: overview.filter(g => g.key === m.key && goalMatchesQueryAndWork(g)).length
      }))
      : Object.entries(PLANS.get(scope).LAYERS).map(([key, layer]) => ({
        key,
        name: layer.name,
        color: layer.color,
        count: overview.filter(g => g.layer === key && goalMatchesQueryAndWork(g)).length
      }));

    const baseGoals = goal ? [goal] : overview.filter(g => !hiddenGroups.has(groupKey(g)));
    const allActs = baseGoals.flatMap(g => g.actions);
    const kindCounts = Object.fromEntries(kindKeys.map(k => [
      k,
      allActs.filter(a => (!nowOnly || a.now) && a.kind === k).length
    ]));
    const nowCount = allActs.filter(a => a.now && kindOn.has(a.kind)).length;

    filterUI.status.innerHTML = goal
      ? `<span><b>${goal.packages.filter(p => visibleNodeIds.has(p.id)).length}</b> packages · <b>${goal.actions.filter(a => visibleNodeIds.has(a.id)).length}</b> actions</span>`
      : `<span><b>${visibleGoals.length}</b> of ${overview.length} milestones</span>`;

    filterUI.body.innerHTML = `
      ${renderLayerSection(scope === 'all' ? 'Scenarios' : 'Layers', groupItems, hiddenGroups, scope === 'all' ? 'diamond' : 'dot')}
      ${renderWorkFilters(nowOnly, nowCount, kindOn, kindCounts)}
      <section class="filter-section">
        <h3>Links</h3>
        <div class="check-list">
          <label class="check-row"><input id="speculative" type="checkbox" ${speculative ? 'checked' : ''}><span>Speculative links</span></label>
          <label class="check-row${scope !== 'all' ? ' disabled' : ''}"><input id="related" type="checkbox" ${relatedOn ? 'checked' : ''} ${scope !== 'all' ? 'disabled' : ''}><span>Related scenarios</span></label>
          <label class="check-row"><input id="feedback" type="checkbox" ${feedbackOn ? 'checked' : ''}><span>Feedback</span></label>
        </div>
      </section>`;
  }

  function applyFilters() {
    computeFilterState();
    renderLeftFilters();

    const shown = goal ? [goal] : visibleGoals;
    const packages = shown.flatMap(g => g.packages).filter(p => !goal || visibleNodeIds.has(p.id));
    const actions = shown.flatMap(g => g.actions).filter(a => (!goal ? actionPasses(a) : visibleNodeIds.has(a.id)));
    $('totals').innerHTML = [total(shown.length, 'milestone'), total(packages.length, 'work package'), total(actions.length, 'action')].join(' · ');

    if (marks) {
      marks.style('display', n => visibleNodeIds.has(n.id) ? null : 'none')
        .classed('layer-muted', n => isNodeMuted(n));
      paths.style('display', e => visibleNodeIds.has(e.source.id) && visibleNodeIds.has(e.target.id) ? null : 'none')
        .classed('layer-muted', e => isNodeMuted(e.source) || isNodeMuted(e.target));
    }

    emptyEl.hidden = goal ? true : shownGoals.length > 0;

    if (goal) renderDetail(goal, selection);
    else renderOverviewList();

    illuminate(null);
    scheduleLabels();
  }

  filterUI.search.addEventListener('input', () => {
    query = filterUI.search.value.trim().toLowerCase();
    applyFilters();
  });
  filterUI.search.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !goal) inspector.querySelector('.item-row[data-go]')?.click();
  });
  filterUI.reset.addEventListener('click', resetFilters);

  filterUI.body.addEventListener('change', e => {
    const grp = e.target.dataset.group;
    const k = e.target.dataset.kind;
    if (grp) {
      if (e.target.checked) hiddenGroups.delete(grp);
      else hiddenGroups.add(grp);
      if (goal) { go(lastOverview); return; }
      applyFilters();
    } else if (k) {
      if (e.target.checked) kindOn.add(k);
      else kindOn.delete(k);
      applyFilters();
    } else if (e.target.id === 'filterNow') {
      nowOnly = e.target.checked;
      applyFilters();
    } else if (e.target.id === 'speculative') {
      speculative = e.target.checked;
      gateMetricsByKey = computeAllGates();
      build();
    } else if (e.target.id === 'related') {
      relatedOn = e.target.checked;
      build();
    } else if (e.target.id === 'feedback') {
      feedbackOn = e.target.checked;
      build();
    }
    const sel = grp ? `input[data-group="${grp}"]` : k ? `input[data-kind="${k}"]` : `#${e.target.id}`;
    filterUI.body.querySelector(sel)?.focus({ preventScroll: true });
  });

  filterUI.body.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.action === 'show-all') {
      hiddenGroups.clear();
      if (goal) go(lastOverview);
      else applyFilters();
      return;
    }
    if (btn.dataset.action === 'all-kinds') {
      kindKeys.forEach(k => kindOn.add(k));
      applyFilters();
    }
  });

  function renderOverviewList() {
    let section = '', html = '';
    for (const g of shownGoals) {
      const title = scope === 'all' ? g.topic.name : g.pillar;
      if (section !== title) {
        section = title;
        html += '<div class="list-group">' + esc(title) + '</div>';
      }
      const nowC = countNow(g.actions);
      const muted = hiddenGroups.has(groupKey(g));
      html += `<button type="button" class="item-row${muted ? ' muted' : ''}" data-go="${g.id}" data-goal="${g.id}">
        <span class="dot" style="--color:${colors[g.key]}"></span>
        <strong>${esc(g.name)}</strong>
        <span class="year">${g.year}</span>
        <small>${g.actions.length} actions · ${nowC} start now</small>
      </button>`;
    }

    const heading = scope === 'all' ? 'All five ICP scenarios' : PLANS.get(scope).MAP.heading;
    const summary = scope === 'all'
      ? 'Select a milestone to inspect its work packages, completion tests, actions and direct links across scenarios.'
      : PLANS.get(scope).MAP.summary;

    inspector.innerHTML = `<div class="eyebrow">Overview</div>
      <h2 class="insp-title">${esc(heading)}</h2>
      <p class="insp-desc">${esc(summary)}</p>
      <section class="insp-section">
        <h3>Milestones · ${visibleGoals.length}</h3>
        <div>${html || '<p class="note">No milestones match these filters.</p>'}</div>
      </section>`;
    inspector.scrollTop = 0;
  }

  function renderDetail(g, o) {
    const plan = PLANS.get(g.key);
    const layer = plan.LAYERS[g.layer];
    const rel = model.neighbors(g).filter(r =>
      (speculative || !r.edge.low) &&
      (relatedOn || r.direction !== 'related') &&
      (feedbackOn || r.direction !== 'feedback')
    );

    const toRows = (dir, arrowFn) => rel.filter(r => r.direction === dir).map(({ node: n, edge: e }) => ({
      id: n.id,
      name: n.name,
      year: n.year,
      arrow: arrowFn(e),
      info: [dir === 'related' ? n.topic.name : '', dir === 'feedback' ? (e.source === g.id ? 'Outgoing' : 'Incoming') : '',
        e.kind === 'partial' ? 'Partial' : '', e.low ? 'Speculative' : '', e.label].filter(Boolean).join(' · ')
    }));

    const shownPackages = g.packages
      .filter(p => visibleNodeIds.has(p.id))
      .map(p => ({
        ...p,
        actions: p.actions.filter(a => visibleNodeIds.has(a.id))
      }));

    const pills = [
      { text: `${plan.MAP.yearLabel} ${g.year}` },
      { text: g.maintain ? 'Ongoing' : 'Milestone' },
      ...(g.sink ? [{ text: plan.MAP.sinkLabel, cls: 'risk' }] : []),
      ...(g.risk ? [{ text: 'Risk to prevent', cls: 'risk' }] : []),
      ...(g.evidence ? [{ text: `Evidence · ${g.evidence}` }] : []),
      { text: `${g.actions.length} actions · ${countNow(g.actions)} now` }
    ];

    inspector.innerHTML = `<div class="insp-bar">
        <button type="button" data-action="overview">← Overview</button>
      </div>
      <div class="eyebrow"><span class="diamond" style="--color:${colors[g.key]}"></span>${esc(g.topic.name)} · ${esc(layer ? layer.name : g.pillar)}</div>
      <h2 class="insp-title">${esc(g.name)}</h2>
      ${renderMetaPills(pills)}
      <p class="insp-desc">${esc(g.desc)}</p>
      ${g.source ? `<p class="insp-ref"><a target="_blank" rel="noopener" href="${esc(g.source[1])}">${esc(g.source[0])} ↗</a></p>` : ''}
      ${renderGateCard(gateMetricsByKey.get(g.key)?.byId.get(g.local), lid => index.get(g.key + '.' + lid), { idPrefix: g.key + '.' })}
      ${renderChallengeBox({ scenarioKey: g.key, scenarioName: plan.MAP.heading, nodeId: g.local, nodeName: g.name, year: g.year, page: 'work-breakdown.html', hash: g.id })}
      ${renderRelSection('Direct inputs', toRows('input', () => '←'), 'up')}
      ${renderRelSection('Direct outputs', toRows('output', () => '→'), 'down')}
      ${renderRelSection('Related scenarios', toRows('related', () => '↗'), '')}
      ${renderRelSection('Feedback and influence', toRows('feedback', e => e.source === g.id ? '→' : '←'), '')}
      <section class="insp-section">
        <h3>Work packages · ${shownPackages.length}</h3>
        <p class="note">${countNow(g.actions)} of ${g.actions.length} actions can start under the 2026 assumptions.</p>
        ${shownPackages.length
          ? renderPackageCards(shownPackages.map(p => ({
            ...p,
            navId: o === p ? g.id : p.id,
            actions: p.actions.map(a => ({ ...a, navId: o === a ? g.id : a.id }))
          })), { pkgNavigable: true, actNavigable: true, activePkgId: o?.id, activeActId: o?.id })
          : '<p class="note">No work packages match the active filters.</p>'}
      </section>
      <p class="note">Years follow this scenario. Work packages can extend beyond the milestone.</p>`;

    inspector.scrollTop = 0;
    const active = inspector.querySelector('.pkg-act.active,.pkg-card.active .pkg-head');
    if (active && !mobile.matches) {
      const offset = active.getBoundingClientRect().bottom - inspector.getBoundingClientRect().bottom;
      if (offset > 0) inspector.scrollTop = offset + 36;
    }
  }

  inspector.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.action === 'overview') { go(lastOverview); return; }
    if (b.dataset.go) openItem(b.dataset.go);
  });

  inspector.addEventListener('pointerover', e => {
    const id = e.target.closest('.item-row')?.dataset.goal;
    if (!goal && id && e.pointerType === 'mouse') illuminate(id);
  });
  inspector.addEventListener('pointerleave', () => { if (!goal) illuminate(null); });

  function legend() {
    const opt = options();
    const key = (cls, text) => '<span><i class="' + cls + '"></i>' + text + '</span>';
    $('legend').innerHTML = key('diamond', 'Milestone') +
      (goal || +$('depth').value > 0 ? key('pack', 'Work package') : '') +
      (goal || +$('depth').value > 1 ? key('act', 'Start-now action') : '') +
      (goal ? key('input', 'Input') + key('output', 'Output') : key('', 'Dependency')) +
      (goal || opt.speculative ? key('low', 'Speculative') : '') +
      (goal || opt.related && scope === 'all' ? key('related', 'Related') : '') +
      (!goal && opt.feedback ? key('feedback', 'Feedback') : '');
  }

  function readPage(keepScroll = false) {
    const hash = location.hash.slice(1), fromAll = hash.startsWith('all/');
    const id = fromAll ? hash.slice(4) : hash;
    const old = goal;
    selection = index.get(id) || null;
    goal = selection ? index.get(selection.goal) : null;
    scope = goal?.key || (PLANS.has(id) ? id : 'all');
    lastOverview = fromAll ? 'all' : scope;
    const same = goal && old === goal;
    if (old && old.key !== scope && scope !== 'all') {
      query = '';
      filterUI.search.value = '';
      nowOnly = false;
      hiddenGroups.clear();
    }

    updateTopNavScope($('sitepages'), scope);
    $('depthLabel').hidden = !!goal;
    $('back').hidden = !goal;
    $('back').textContent = lastOverview === 'all' ? '← All milestones' : '← Overview';

    if (scope === 'all') {
      updateViewLinks({
        mapHref: 'index.html',
        treeHref: 'icp_goal_tree.html',
        workHref: 'work-breakdown.html#all'
      });
    } else {
      const plan = PLANS.get(scope).MAP;
      const itemHash = goal ? '#' + selection.id.slice(scope.length + 1) : '';
      const goalHash = goal ? '#' + goal.local : '';
      updateViewLinks({
        mapHref: plan.diagram + goalHash,
        treeHref: plan.file + (goal ? itemHash : ''),
        workHref: workURL(scope, goal ? selection.id.slice(scope.length + 1) : '')
      });
    }

    overview = model.goals.filter(n => scope === 'all' || n.key === scope);
    document.title = (goal ? goal.name + ' · ' : '') + 'Work breakdown · ICP';
    legend();
    if (!same) build();
    else applyFilters();
    if (!keepScroll && !same && mobile.matches) window.scrollTo(0, 0);
  }

  const svg = d3.select('#network'), defs = svg.append('defs');
  const paint = { input: '#a64e0c', output: '#006c8d', normal: '#596677' };
  for (const [name, color] of Object.entries(paint)) {
    defs.append('marker').attr('id', 'arrow-' + name).attr('viewBox', '0 0 10 10').attr('refX', 9).attr('refY', 5)
      .attr('markerUnits', 'userSpaceOnUse').attr('markerWidth', 8).attr('markerHeight', 8).attr('orient', 'auto')
      .append('path').attr('d', 'M0,0 L10,5 L0,10Z').attr('fill', color);
  }

  const stage = svg.append('g'), wires = stage.append('g'), shapes = stage.append('g');
  const labels = svg.append('g').attr('aria-hidden', true);
  const measure = document.createElement('canvas').getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let simulation, nodes = [], edges = [], marks, paths, transform = d3.zoomIdentity, mode = 0;
  let glyphScale = 1, dragging = false, hovered = null, lit = null, animation = 0;

  const zoom = d3.zoom().scaleExtent([.04, 9]).on('zoom', e => {
    const previous = transform.k;
    transform = e.transform;
    stage.attr('transform', 'translate(' + transform.x + ',' + transform.y + ')');
    $('scale').textContent = Math.round(100 * transform.k) + '%';
    if (previous !== transform.k) draw();
    hideTip();
    scheduleLabels();
  });
  svg.call(zoom).on('dblclick.zoom', null);
  $('less').onclick = () => svg.call(zoom.scaleBy, .76);
  $('more').onclick = () => svg.call(zoom.scaleBy, 1.32);
  $('fit').onclick = fit;
  $('reset').onclick = resetFilters;

  function wrap(text, width, font) {
    measure.font = font + 'px ' + SHELL_FONT;
    const lines = [''];
    for (const word of text.split(/\s+/)) {
      const i = lines.length - 1, line = (lines[i] + ' ' + word).trim();
      if (lines[i] && measure.measureText(line).width > width * .91) lines.push(word);
      else lines[i] = line;
    }
    return lines;
  }

  function focusLayout(data) {
    const byId = new Map(nodes.map(n => [n.id, n]));
    function card(n, x, w, tag, role) {
      n.w = w; n.ax = x; n.tag = tag; n.role = role;
      n.lines = wrap(n.name, w - 28, 13);
      n.h = n.lines.length * 16 + 35;
    }
    const root = byId.get(goal.id);
    card(root, 121, 172, String(goal.year), 'milestone');
    root.lines = wrap(root.name, 166, 16);
    root.h = 90 + root.lines.length * 20;
    root.ay = 0;
    let y = 0;
    for (const pkg of goal.packages) {
      const p = byId.get(pkg.id);
      card(p, -104, 180, 'PACKAGE ' + pkg.code, 'package');
      const start = y;
      for (const task of pkg.actions) {
        const n = byId.get(task.id);
        card(n, -382, 262, (task.now ? '● NOW' : '○ LATER') + '   ' + task.discipline.toUpperCase(), 'action');
        n.ay = y + n.h / 2; y += n.h + 8;
      }
      y = Math.max(y, start + p.h + 8);
      p.ay = (start + y - 8) / 2;
      if (pkg.actions.length === 1) byId.get(pkg.actions[0].id).ay = p.ay;
      y += 13;
    }
    for (const n of nodes) if (n.level && n.goal === goal.id) n.ay -= (y - 21) / 2;
    y = 0;
    for (const direction of ['input', 'output', 'related']) {
      for (const link of data.related.filter(r => r.direction === direction)) {
        const n = byId.get(link.node.id);
        const tag = direction === 'related' ? 'RELATED' : direction.toUpperCase() + (link.edge.low ? ' · SPEC.' : '');
        card(n, 365, 210, '◆ ' + tag + '   ' + n.year, direction);
        n.ay = y + n.h / 2; y += n.h + 10;
      }
    }
    for (const n of nodes) {
      if (n.ax === 365) n.ay -= (y - 10) / 2;
      n.x = n.ax; n.y = n.ay;
      n.radius = n.role === 'milestone' ? 37 : n.w / 2;
    }
  }

  const positions = { icp: [0, 0], space: [440, -218], agi: [-440, -218], asi: [-440, 218], longevity: [440, 218] };
  function overviewLayout() {
    const space = [1, 1.44, 1.86][mode], single = scope !== 'all';
    const center = new Map();
    for (const [i, n] of nodes.entries()) {
      const [x, y] = single ? [0, 0] : positions[n.key];
      const indexInGroup = center.get(n.key) || 0;
      center.set(n.key, indexInGroup + 1);
      const angle = i * 2.399963, r = Math.sqrt(indexInGroup + 1) * 20;
      n.ax = x * space; n.ay = y * space;
      n.x = n.ax + Math.cos(angle) * r; n.y = n.ay + Math.sin(angle) * r;
      n.radius = n.level === 0 ? 9 + Math.min(n.links.length, 14) * .45 : n.level === 1 ? 6 : 4.7;
      n.role = ['milestone', 'package', 'action'][n.level];
    }
  }

  function simulate() {
    const focus = !!goal, single = scope !== 'all';
    const springs = d3.forceLink(edges).id(n => n.id);
    simulation = d3.forceSimulation(nodes).stop().velocityDecay(.41).alphaDecay(.067);
    if (focus) {
      springs.distance(e => Math.hypot(e.source.ax - e.target.ax, e.source.ay - e.target.ay)).strength(.23);
      simulation.force('links', springs).force('x', d3.forceX(n => n.ax).strength(.25))
        .force('y', d3.forceY(n => n.ay).strength(.25));
    } else {
      springs.distance(e => e.kind === 'related' ? 480 : e.kind === 'work' ? 37 : single ? 113 : 67)
        .strength(e => e.kind === 'related' ? .0006 : e.kind === 'work' ? .65 : mode ? .075 : .15);
      simulation.force('links', springs)
        .force('charge', d3.forceManyBody().strength(n => n.level ? -22 : single ? -200 : -75).distanceMax(single ? 390 : 265))
        .force('x', d3.forceX(n => n.ax).strength(single ? .045 : .14))
        .force('y', d3.forceY(n => n.ay).strength(single ? .098 : .17))
        .force('collision', d3.forceCollide(n => n.radius + (n.level ? 3 : single ? 12 : 6)).iterations(2));
      simulation.tick(85);
    }
    simulation.on('tick', draw).on('end', () => { draw(); scheduleLabels(); });
  }

  function fit() {
    const activeShown = visibleNodeIds ? nodes.filter(n => visibleNodeIds.has(n.id) && !isNodeMuted(n)) : nodes;
    const shown = activeShown.length ? activeShown : (visibleNodeIds ? nodes.filter(n => visibleNodeIds.has(n.id)) : nodes);
    if (!shown.length) return;
    const w = plot.clientWidth, h = plot.clientHeight;
    if (!w || !h) return;
    const x0 = d3.min(shown, n => n.x - (n.w / 2 || n.radius)), x1 = d3.max(shown, n => n.x + (n.w / 2 || n.radius));
    const y0 = d3.min(shown, n => n.y - (n.h / 2 || n.radius)), y1 = d3.max(shown, n => n.y + (n.h / 2 || n.radius));
    const margin = mobile.matches ? 14 : 28, top = goal ? 20 : 40, bottom = 36;
    const k = Math.min(goal ? 1.26 : 2.6, (w - 2 * margin) / Math.max(1, x1 - x0), (h - top - bottom) / Math.max(1, y1 - y0));
    glyphScale = Math.min(1, Math.max(goal ? .04 : mode ? .35 : .5, k));
    draw();
    svg.call(zoom.transform, d3.zoomIdentity.translate(w / 2, (h + top - bottom) / 2).scale(Math.max(.04, k))
      .translate(-(x0 + x1) / 2, -(y0 + y1) / 2));
  }

  function route(e) {
    const a = e.source, b = e.target, k = transform.k, s = glyphScale;
    const ax = a.x * k, ay = a.y * k, bx = b.x * k, by = b.y * k;
    if (!goal) {
      const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
      if (len <= (a.radius + b.radius) * s + 2) return '';
      const bend = Math.min(.18, 65 / len);
      const cx = (ax + bx) / 2 - dy * bend, cy = (ay + by) / 2 + dx * bend;
      const tangent = Math.hypot(cx - ax, cy - ay);
      const start = a.radius * s / tangent, end = (b.radius * s + 1) / tangent;
      return 'M' + (ax + (cx - ax) * start) + ',' + (ay + (cy - ay) * start) +
        ' Q' + cx + ',' + cy + ' ' + (bx + (cx - bx) * end) + ',' + (by + (cy - by) * end);
    }
    const step = bx >= ax ? 1 : -1;
    const x = ax + step * (a.radius + 2) * s, end = bx - step * (b.radius + 3) * s;
    const y = ay - (a.id === goal.id ? 16 * s : 0), last = by - (b.id === goal.id ? 16 * s : 0);
    const mid = (x + end) / 2;
    const bow = Math.max(0, 1 - Math.abs(last - y) / 30) * Math.min(18, Math.abs(end - x) * .2);
    return 'M' + x + ',' + y + ' C' + mid + ',' + (y - bow) + ' ' + mid + ',' + (last - bow) + ' ' + end + ',' + last;
  }

  function draw() {
    const k = transform.k;
    marks.attr('transform', n => 'translate(' + n.x * k + ',' + n.y * k + ') scale(' + glyphScale + ')');
    paths.attr('d', route);
    scheduleLabels();
  }

  function diamond(group, r, color, y = 0) {
    const size = r * Math.SQRT2;
    group.append('rect').attr('x', -size / 2).attr('y', -size / 2).attr('width', size).attr('height', size)
      .attr('rx', size * .12).attr('transform', 'translate(0,' + y + ') rotate(45)').attr('fill', color)
      .attr('stroke', '#fcfbf7').attr('stroke-width', 1.8);
  }

  function glyph(n) {
    const el = d3.select(this), color = colors[n.key];
    if (!goal) {
      el.append('circle').attr('r', Math.max(11, n.radius + 3)).attr('fill', 'transparent');
      if (!n.level) diamond(el, n.radius, color);
      else if (n.level === 1) el.append('rect').attr('width', 11).attr('height', 11).attr('x', -5.5).attr('y', -5.5)
        .attr('rx', 2).attr('fill', '#fcfbf7').attr('stroke', color).attr('stroke-width', 2);
      else el.append('circle').attr('r', n.radius).attr('fill', n.now ? '#09725f' : '#fcfbf7')
        .attr('stroke', n.now ? '#fcfbf7' : '#6a7685').attr('stroke-width', 1.2);
      el.append('circle').attr('class', 'pick').attr('r', n.radius + 3);
    } else if (n.id === goal.id) {
      el.append('circle').attr('class', 'pick').attr('cy', -16).attr('r', 43);
      diamond(el, 39, color, -16);
      el.append('text').attr('text-anchor', 'middle').attr('y', -11).style('fill', 'white').text(n.year);
      n.lines.forEach((s, i) => el.append('text').attr('text-anchor', 'middle').attr('y', 44 + i * 19)
        .style('font-size', '16px').style('font-weight', 700).text(s));
    } else {
      for (const [cls, delta] of [['pick', 3], ['sheet', 0]]) {
        el.append('rect').attr('class', cls).attr('x', -n.w / 2 - delta).attr('y', -n.h / 2 - delta)
          .attr('width', n.w + delta * 2).attr('height', n.h + delta * 2).attr('rx', 5);
      }
      const x = -n.w / 2 + 12, y = -n.h / 2;
      const ink = paint[n.role] || (n.level === 2 ? (n.now ? '#09725f' : '#535e70') : color);
      el.append('text').attr('class', 'tag').attr('x', x).attr('y', y + 17).style('fill', ink).text(n.tag);
      n.lines.forEach((s, i) => el.append('text').attr('x', x).attr('y', y + 35 + i * 16).text(s));
    }
  }

  function scheduleLabels() {
    if (!goal && !animation) animation = requestAnimationFrame(layoutLabels);
  }

  function layoutLabels() {
    animation = 0;
    if (goal) return;
    const width = plot.clientWidth, height = plot.clientHeight, k = transform.k;
    const points = nodes
      .filter(n => !visibleNodeIds || visibleNodeIds.has(n.id))
      .map(n => ({ n, x: transform.applyX(n.x), y: transform.applyY(n.y), r: n.radius * glyphScale }));
    const used = [], placed = [];

    function place(key, words, x, y, w, h, cls, color) {
      const l = x - w / 2, t = y - h / 2, r = l + w, b = t + h;
      if (l < 3 || r > width - 3 || t < 3 || b > height - 4) return false;
      if (used.some(s => l < s.r && r > s.l && t < s.b && b > s.t)) return false;
      used.push({ l, r, t, b });
      placed.push({ key, words, x, y, cls, color });
      return true;
    }

    if (scope === 'all') {
      for (const m of MAPS) {
        const group = points.filter(p => p.n.key === m.key);
        if (!group.length) continue;
        const x = (d3.min(group, p => p.x) + d3.max(group, p => p.x)) / 2;
        const y = d3.min(group, p => p.y - p.r) - 18;
        const mutedCls = hiddenGroups.has(m.key) ? 'field-label layer-muted' : 'field-label';
        place(m.key, m.name.toUpperCase(), x, y, m.name.length * 8.6 + 10, 20, mutedCls, colors[m.key]);
      }
    }

    const candidates = points.filter(p => p.x > 0 && p.x < width && p.y > 0 && p.y < height &&
      !isNodeMuted(p.n) && (p.n.level === 0 || k > 1.8 * p.n.level))
      .sort((a, b) => a.n.level - b.n.level || (b.n.links?.length || 0) - (a.n.links?.length || 0));

    const groups = new Map();
    const filtering = !!query || nowOnly || hiddenGroups.size > 0 || kindOn.size < kindKeys.length;
    const limit = scope === 'all' ? (k < .32 ? 0 : Math.floor(6 * k * k + 1)) : Math.floor(35 * k * k + 10);
    measure.font = '600 12px ' + SHELL_FONT;

    for (const p of candidates) {
      const { n, x, y, r } = p;
      if ((groups.get(n.key) || 0) >= limit && !filtering) continue;
      const text = n.name.length > 43 ? n.name.slice(0, 40) + '…' : n.name;
      const w = measure.measureText(text).width + 11;
      for (const [cx, cy] of [[x, y + r + 10], [x, y - r - 10], [x + r + w / 2 + 2, y], [x - r - w / 2 - 2, y]]) {
        if (points.some(q => q !== p && Math.abs(q.x - cx) < q.r + w / 2 && Math.abs(q.y - cy) < q.r + 8)) continue;
        if (place(n.id, text, cx, cy, w, 17, n.level ? 'caption small' : 'caption', null)) {
          groups.set(n.key, (groups.get(n.key) || 0) + 1);
          break;
        }
      }
    }

    labels.selectAll('text').data(placed, d => d.key).join('text').attr('x', d => d.x).attr('y', d => d.y)
      .attr('dy', '.35em').attr('text-anchor', 'middle').attr('class', d => d.cls)
      .style('fill', d => d.color).text(d => d.words);
    dimLabels();
  }

  function dimLabels() {
    labels.selectAll('text').classed('dimmed', d => !!lit && index.has(d.key) && !lit.has(d.key));
  }

  function illuminate(id) {
    if (!marks) return;
    const branch = selection?.level ? selection.parent || selection.id : null;
    const near = id || branch;
    lit = near ? new Set([near]) : null;
    paths.each(function (e) {
      const a = e.source.id, b = e.target.id;
      const active = near && (a === near || b === near);
      if (active) { lit.add(a); lit.add(b); }
      const direction = goal ? e.direction : !['work', 'related', 'feedback'].includes(e.kind) && active ? (a === near ? 'output' : 'input') : null;
      const marker = direction === 'input' || direction === 'output' ? direction : (active && e.kind === 'feedback' ? 'normal' : null);
      d3.select(this).classed('lit', !!active)
        .classed('input', direction === 'input').classed('output', direction === 'output')
        .classed('dimmed', near ? !active : false)
        .attr('marker-end', marker ? 'url(#arrow-' + marker + ')' : null);
    });
    marks.classed('hot', n => n.id === id).classed('selected', n => selection?.level && selection.id === n.id)
      .classed('dimmed', n => lit ? !lit.has(n.id) : false);
    dimLabels();
    scheduleLabels();
    if (!goal) for (const b of inspector.querySelectorAll('.item-row')) b.classList.toggle('hot', b.dataset.goal === id);
  }

  function showTip(n) {
    if (dragging) return;
    const tip = $('tip'), t = transform, root = index.get(n.goal);
    const meta = n.level === 0
      ? [n.topic.name, n.year, n.actions.length + ' actions', countNow(n.actions) + ' start now']
      : [root.name, n.level === 1 ? n.actions.length + ' actions' : n.discipline, n.now ? 'Can start now' : 'Later'];
    tip.innerHTML = '<b>' + esc(n.name) + '</b><small>' + esc(meta.join(' · ')) + '</small>';
    tip.hidden = false;
    const x = t.applyX(n.x), y = t.applyY(n.y), w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(6, Math.min(x - w / 2, plot.clientWidth - w - 6)) + 'px';
    tip.style.top = Math.max(6, Math.min(plot.clientHeight - h - 6, y > h + 27 ? y - h - 24 : y + 20)) + 'px';
  }
  function hideTip() { $('tip').hidden = true; }

  function activate(n) {
    if (goal && n.id === goal.id) {
      if (selection.level) openItem(goal.id);
      else go(lastOverview);
      return;
    }
    openItem(selection === index.get(n.id) ? n.goal : n.id);
  }

  function freezeLayout() {
    if (!simulation) return;
    simulation.alphaTarget(0).stop();
    for (const node of nodes) {
      node.vx = 0;
      node.vy = 0;
      if (goal) { node.ax = node.x; node.ay = node.y; }
    }
    draw();
    scheduleLabels();
  }

  function bind() {
    let dragMoved = false;
    marks.call(d3.drag().clickDistance(4)
      .subject((e, n) => ({ x: n.x * transform.k, y: n.y * transform.k }))
      .on('start', (e, n) => {
        dragging = true; dragMoved = false; hideTip();
        n.fx = n.x; n.fy = n.y;
      })
      .on('drag', (e, n) => {
        if (!dragMoved) {
          dragMoved = true;
          if (!reduced.matches) simulation.alphaTarget(.22).restart();
        }
        n.fx = e.x / transform.k; n.fy = e.y / transform.k;
        if (reduced.matches) { n.x = n.fx; n.y = n.fy; draw(); }
      })
      .on('end', (e, n) => {
        n.fx = n.fy = null;
        if (hovered === n) hovered = null;
        if (!e.active) {
          dragging = false;
          if (reduced.matches && dragMoved) simulation.alpha(.35).tick(55);
          freezeLayout();
        }
      }))
      .on('click', (e, n) => { e.stopPropagation(); activate(n); })
      .on('pointerenter', (e, n) => {
        if (e.pointerType === 'mouse' && !dragging) {
          if (hovered && hovered !== n) { hovered.fx = hovered.fy = null; }
          hovered = n;
          n.fx = n.x; n.fy = n.y;
          if (!reduced.matches) simulation.alphaTarget(.22).restart();
          illuminate(n.id);
          if (!goal) showTip(n);
        }
      })
      .on('pointerleave', (e, n) => {
        hideTip();
        illuminate(null);
        if (!dragging) {
          if (hovered) { hovered.fx = hovered.fy = null; hovered = null; }
          n.fx = n.fy = null;
          freezeLayout();
        }
      })
      .on('focus', (e, n) => {
        if (!e.currentTarget.matches(':focus-visible')) return;
        const x = transform.applyX(n.x), y = transform.applyY(n.y);
        if (x < 22 || x > plot.clientWidth - 22 || y < 30 || y > plot.clientHeight - 45) svg.call(zoom.translateTo, n.x, n.y);
        illuminate(n.id);
        if (!goal) showTip(n);
      })
      .on('blur', () => { hideTip(); illuminate(null); })
      .on('keydown', (e, n) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(n); return; }
        const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key];
        if (step) {
          e.preventDefault();
          const els = marks.nodes().filter(el => el.style.display !== 'none');
          const i = els.indexOf(e.currentTarget);
          if (i < 0 || !els.length) return;
          e.currentTarget.tabIndex = -1;
          const next = els[(i + step + els.length) % els.length];
          next.tabIndex = 0;
          next.focus({ preventScroll: true });
        }
      });
  }

  function build() {
    simulation?.stop();
    hovered = null;
    hideTip();
    labels.selectAll('*').remove();
    mode = +$('depth').value;

    let data;
    if (goal) {
      const raw = model.breakdown(goal);
      const filteredRelated = raw.related.filter(r =>
        (speculative || !r.edge.low) &&
        (relatedOn || r.direction !== 'related')
      );
      const localIds = new Set([goal.id, ...goal.packages.map(p => p.id), ...goal.actions.map(a => a.id)]);
      const relNodes = filteredRelated.map(r => r.node);
      const relEdges = filteredRelated.map(r => r.edge);
      const fbEdges = feedbackOn
        ? model.neighbors(goal).filter(r => r.direction === 'feedback' && (speculative || !r.edge.low))
        : [];
      const allRelNodes = [...relNodes, ...fbEdges.map(r => r.node).filter(n => !relNodes.includes(n))];
      data = {
        nodes: [...localIds].map(id => index.get(id)).concat(allRelNodes),
        edges: [...model.work.filter(e => localIds.has(e.target)), ...relEdges, ...fbEdges.map(r => r.edge)],
        related: [...filteredRelated, ...fbEdges]
      };
    } else {
      data = model.graph(scope, mode, options());
    }

    nodes = data.nodes.map(n => ({ ...n }));
    const directions = new Map((data.related || []).map(r => [r.edge, r.direction]));
    edges = data.edges.map(e => ({ ...e, direction: directions.get(e) }));
    svg.classed('focused', !!goal);
    if (goal) focusLayout(data); else overviewLayout();
    simulate();

    paths = wires.selectAll('path').data(edges).join('path')
      .attr('class', e => 'edge ' + e.kind + (e.low ? ' low' : ''));
    shapes.selectAll('*').remove();
    marks = shapes.selectAll('g').data(nodes).join('g')
      .attr('class', n => 'graph-node ' + n.role).attr('data-id', n => n.id)
      .attr('role', 'button').attr('tabindex', (n, i) => i === 0 ? 0 : -1)
      .attr('aria-label', n => n.name + ', ' + (n.level === 0 ? 'milestone, ' + n.year + ', ' + n.topic.name : n.level === 1 ? 'work package' : 'action'))
      .each(glyph);
    bind();
    applyFilters();
    draw();
    fit();
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.activeElement === filterUI.search && filterUI.search.value) {
        query = '';
        filterUI.search.value = '';
        applyFilters();
      } else if (goal) {
        go(lastOverview);
      } else if (query || nowOnly || hiddenGroups.size || kindOn.size < kindKeys.length) {
        resetFilters();
      }
    }
    if (e.key === '/' && document.activeElement !== filterUI.search) {
      e.preventDefault();
      filterUI.search.focus();
    }
  });

  window.addEventListener('hashchange', () => readPage());
  new ResizeObserver(fit).observe(plot);
  readPage();
  document.fonts.ready.then(() => { if (goal) build(); else scheduleLabels(); });
})();
