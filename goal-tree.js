const { MAP, LAYERS, NODES, LINKS, SHADOW, PILLARS, TREE, RISK } = singlePlan();
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = shellEsc;
  const KINDS = SHELL_KINDS;
  const kindKeys = Object.keys(KINDS);
  const COLX = [0, 220, 458, 768, 1026];
  const WIDTH = [196, 214, 287, 233, 386];
  const LABEL_START = [18, 13, 14, 12, 22];
  const COLNAMES = ['Vision', 'Pillar', MAP.colGoal, 'Sub-goal', 'Action'];
  const RISKS = new Set(typeof RISK !== 'undefined' ? RISK : []);

  $('h1').textContent = MAP.title;
  $('rev').textContent = MAP.rev;

  renderTopNav($('sitepages'), {
    view: 'tree',
    currentKey: MAP.key,
    mapHref: MAP.diagram,
    treeHref: MAP.file,
    workHref: workURL(MAP.key),
    guideHref: 'guide.html'
  });

  $('tools').innerHTML = `
    <button type="button" id="expand">Expand all</button>
    <button type="button" id="collapse">Collapse</button>
    <button type="button" id="zoomOut" class="zoom" aria-label="Zoom out">−</button>
    <button type="button" id="zoomIn" class="zoom" aria-label="Zoom in">+</button>
    <button type="button" id="fit" title="Fit visible tree">Fit</button>
    <button type="button" id="reset" title="Reset tree and filters">Reset</button>`;

  const nodeMeta = {};
  NODES.forEach(n => { nodeMeta[n.id] = { ...n, sink: !!n.sink }; });
  const layerColor = l => LAYERS[l].color;
  const ROOTC = Object.values(LAYERS)[0].color;

  // Build full data tree
  const ALL = Object.create(null);
  function mk(o) { ALL[o.id] = o; return o; }
  const ROOT = mk({ id: 'ROOT', type: 'root', name: MAP.root, children: [] });
  PILLARS.forEach((p, pi) => {
    const P = mk({ id: p.id, type: 'pillar', name: p.name, sub: p.sub, parent: ROOT, children: [] });
    ROOT.children.push(P);
    p.nodes.forEach((gid, gi) => {
      const m = nodeMeta[gid];
      const G = mk({ id: gid, type: 'goal', name: m.name, meta: m, code: `${pi + 1}.${gi + 1}`, parent: P, children: [] });
      P.children.push(G);
      (TREE[gid] || []).forEach((s, si) => {
        const S = mk({ id: gid + '.' + (si + 1), type: 'sub', name: s[0], done: s[1], code: `${G.code}.${si + 1}`, parent: G, children: [] });
        G.children.push(S);
        s[2].forEach((a, ai) => {
          const now = a[0] === '!';
          const body = now ? a.slice(1) : a;
          const kind = body[0];
          const text = body.slice(2);
          const A = mk({ id: S.id + '.' + (ai + 1), type: 'act', name: text, kind, now, code: `${S.code}.${ai + 1}`, parent: S });
          S.children.push(A);
        });
      });
    });
  });

  const ups = {}, downs = {}, risksOut = {}, risksIn = {};
  LINKS.forEach(({ source: s, target: t, type: st, conf, label }) => {
    (downs[s] = downs[s] || []).push({ id: t, st, conf, label });
    (ups[t] = ups[t] || []).push({ id: s, st, conf, label });
  });
  SHADOW.forEach(({ source: s, target: t, label }) => {
    (risksOut[s] = risksOut[s] || []).push({ id: t, label });
    (risksIn[t] = risksIn[t] || []).push({ id: s, label });
  });

  const wrap = $('treewrap'), inspector = $('inspector'), stats = $('stats');
  const filterUI = initFilterShell($('filters'), 'Filter goals, tests or actions');

  const open = new Set();
  const hiddenLayers = new Set();
  const kindOn = new Set(kindKeys);
  const visible = new Map();

  let query = '';
  let nowOnly = false;
  let speculative = true;
  let gateMetrics = computeGateMetrics({ NODES, LINKS, RISK }, { speculative });
  let selected = null;
  let matches = [];
  let focused = null;
  let rows = [];
  let pos = {};
  let availableCounts = Object.fromEntries(kindKeys.map(k => [k, 0]));
  let nowCount = 0;
  let layerCounts = Object.fromEntries(Object.keys(LAYERS).map(l => [l, 0]));
  let activeStats = { g: 0, s: 0, a: 0, n: 0 };

  const empty = document.createElement('div');
  empty.id = 'empty';
  empty.className = 'empty-state';
  empty.setAttribute('role', 'status');
  empty.hidden = true;
  empty.innerHTML = '<strong>No matching actions</strong><p>Try another search or include more action types.</p><button type="button" id="emptyClear">Clear filters</button>';
  wrap.appendChild(empty);
  empty.querySelector('#emptyClear').onclick = () => clearFilters();

  function active() {
    return query !== '' || nowOnly || kindOn.size !== kindKeys.length;
  }
  function hit(o) {
    return !!query && o !== ROOT && [o.name, o.done, o.meta?.year, o.meta?.desc].some(s => s != null && String(s).toLowerCase().includes(query));
  }
  function children(o) { return visible.get(o)?.children || []; }
  function counts(o) { return visible.get(o).counts; }
  function goalOf(o) {
    let p = o;
    while (p && p.type !== 'goal') p = p.parent;
    return p || null;
  }
  function isLayerMuted(o) {
    if (!o || o.type === 'root') return false;
    if (o.type === 'pillar') {
      const kids = children(o);
      return kids.length > 0 && kids.every(g => hiddenLayers.has(g.meta.layer));
    }
    const g = goalOf(o);
    return !!(g && hiddenLayers.has(g.meta.layer));
  }

  function goalMatchesWorkAndQuery(G, fromParent) {
    const matched = fromParent || hit(G);
    for (const S of G.children) {
      const subMatched = matched || hit(S);
      for (const A of S.children) {
        if ((nowOnly && !A.now) || !kindOn.has(A.kind)) continue;
        if (!query || subMatched || hit(A)) return true;
      }
    }
    return false;
  }

  function filter() {
    visible.clear();
    const available = Object.fromEntries(kindKeys.map(k => [k, 0]));
    layerCounts = Object.fromEntries(Object.keys(LAYERS).map(l => [l, 0]));
    nowCount = 0;
    activeStats = { g: 0, s: 0, a: 0, n: 0 };

    function visit(o, fromParent, inMutedLayer) {
      const matched = hit(o);
      const c = { g: 0, s: 0, a: 0, n: 0 };
      const kids = [];
      if (o.type === 'act') {
        if ((nowOnly && !o.now) || (query && !matched && !fromParent)) return false;
        if (!inMutedLayer) available[o.kind]++;
        if (!kindOn.has(o.kind)) return false;
        if (!inMutedLayer && o.now) nowCount++;
        c.a = 1;
        c.n = Number(o.now);
      } else if (o.type === 'goal') {
        const muted = hiddenLayers.has(o.meta.layer);
        if (goalMatchesWorkAndQuery(o, fromParent)) layerCounts[o.meta.layer]++;
        for (const child of o.children) {
          if (!visit(child, fromParent || matched, muted)) continue;
          kids.push(child);
          for (const key of Object.keys(c)) c[key] += counts(child)[key];
        }
        if (!kids.length) return false;
        c.g++;
        if (!muted) {
          activeStats.g++;
          activeStats.s += c.s;
          activeStats.a += c.a;
          activeStats.n += c.n;
        }
      } else {
        for (const child of o.children) {
          if (!visit(child, fromParent || matched, inMutedLayer)) continue;
          kids.push(child);
          for (const key of Object.keys(c)) c[key] += counts(child)[key];
        }
        if (!kids.length && o !== ROOT) return false;
        if (o.type === 'sub') c.s++;
      }
      visible.set(o, { children: kids, counts: c, matched });
      return true;
    }

    visit(ROOT, false, false);
    availableCounts = available;
    matches = Object.values(ALL).filter(o => visible.get(o)?.matched);
    const c = counts(ROOT);

    stats.innerHTML = `${activeStats.g} goals · ${activeStats.s} sub-goals · ${activeStats.a} actions · ${activeStats.n} can start now`;
    empty.hidden = c.a !== 0;
    for (const b of document.querySelectorAll('#fit,#expand,#collapse')) b.disabled = !c.a;
  }

  function renderLeftFilters() {
    const idx = matches.indexOf(selected);
    const matchInfo = matches.length
      ? `<span><b>${idx >= 0 ? (idx + 1) + ' of ' : ''}${matches.length}</b> ${matches.length === 1 ? 'match' : 'matches'}</span>`
      : `<span><b>${activeStats.g}</b> goals · <b>${activeStats.a}</b> actions</span>`;
    const matchNav = matches.length > 1
      ? `<span class="match-nav"><button type="button" data-move="-1">Prev</button><button type="button" data-move="1">Next</button></span>`
      : '';
    filterUI.status.innerHTML = matchInfo + matchNav;

    const layerItems = Object.keys(LAYERS).map(key => ({
      key,
      name: LAYERS[key].name,
      color: LAYERS[key].color,
      count: layerCounts[key] || 0
    }));

    const lowCount = LINKS.filter(l => l.conf === 'low').length;
    filterUI.body.innerHTML = `
      ${renderLayerSection('Layers', layerItems, hiddenLayers, 'dot')}
      ${renderWorkFilters(nowOnly, nowCount, kindOn, availableCounts)}
      <section class="filter-section">
        <h3>Links</h3>
        <div class="check-list">
          <label class="check-row check-counted"><input id="specbtn" type="checkbox" ${speculative ? 'checked' : ''}><span>Speculative arcs</span><span class="count">${lowCount}</span></label>
        </div>
      </section>`;
  }

  function resetOpen(expand) {
    open.clear();
    for (const o of visible.keys()) if (expand || o === ROOT || o.type === 'pillar') open.add(o.id);
  }

  function clearFilters() {
    filterUI.search.value = query = '';
    nowOnly = false;
    speculative = true;
    hiddenLayers.clear();
    kindKeys.forEach(k => kindOn.add(k));
    applyFilters();
  }

  function applyFilters() {
    query = filterUI.search.value.trim().toLowerCase();
    filter();
    resetOpen(active());
    if (!visible.has(selected)) selected = null;
    if (query && !matches.includes(selected)) selected = matches[0] || null;
    if (selected) reveal(selected);
    refresh();
  }

  function moveMatch(step) {
    if (!matches.length) return;
    const i = matches.indexOf(selected);
    goTo(matches[i < 0 ? 0 : (i + step + matches.length) % matches.length].id);
  }

  filterUI.search.addEventListener('input', applyFilters);
  filterUI.search.addEventListener('keydown', e => {
    if (e.key === 'Enter' && matches.length) { e.preventDefault(); moveMatch(e.shiftKey ? -1 : 1); }
  });
  filterUI.reset.addEventListener('click', () => {
    selected = null;
    clearFilters();
  });
  filterUI.status.addEventListener('click', e => {
    const b = e.target.closest('button[data-move]');
    if (b) moveMatch(+b.dataset.move);
  });
  filterUI.body.addEventListener('change', e => {
    const grp = e.target.dataset.group;
    const k = e.target.dataset.kind;
    if (grp) {
      if (e.target.checked) hiddenLayers.delete(grp);
      else hiddenLayers.add(grp);
      if (selected && isLayerMuted(selected)) selected = null;
      filter();
      refresh(true);
    } else if (k) {
      if (e.target.checked) kindOn.add(k);
      else kindOn.delete(k);
      applyFilters();
    } else if (e.target.id === 'filterNow') {
      nowOnly = e.target.checked;
      applyFilters();
    } else if (e.target.id === 'specbtn') {
      speculative = e.target.checked;
      refresh(true);
    }
    const sel = grp ? `input[data-group="${grp}"]` : k ? `input[data-kind="${k}"]` : `#${e.target.id}`;
    filterUI.body.querySelector(sel)?.focus({ preventScroll: true });
  });
  filterUI.body.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.action === 'show-all') { hiddenLayers.clear(); filter(); refresh(true); return; }
    if (btn.dataset.action === 'all-kinds') { kindKeys.forEach(k => kindOn.add(k)); applyFilters(); }
  });

  const svg = d3.select('#tree'), g = svg.append('g');
  const gHead = g.append('g'), gLinks = g.append('g'), gArcs = g.append('g'), gNodes = g.append('g');
  const zoom = d3.zoom().scaleExtent([.02, 3]).on('zoom', e => {
    g.attr('transform', e.transform);
    $('scale').textContent = Math.round(100 * e.transform.k) + '%';
  });
  svg.call(zoom).on('dblclick.zoom', null);
  $('zoomIn').onclick = () => svg.call(zoom.scaleBy, 1.3);
  $('zoomOut').onclick = () => svg.call(zoom.scaleBy, 1 / 1.3);

  const measure = document.createElement('canvas').getContext('2d');
  function wrapLabel(o, depth) {
    const display = depth < 2;
    const start = LABEL_START[depth];
    const budget = WIDTH[depth] - start - [0, 32, 63, 29, 0][depth] - 5;
    measure.font = (display ? '700 ' + (14 - depth) + 'px ' : '600 12px ') + SHELL_FONT;
    const lines = [''];
    for (const word of o.name.split(/\s+/)) {
      const i = lines.length - 1, line = (lines[i] + ' ' + word).trim();
      const length = measure.measureText(display ? line.toUpperCase() : line).width + (display ? line.length * .65 : 0);
      if (lines[i] && length > budget) lines.push(word); else lines[i] = line;
    }
    o.lines = lines;
    o.height = Math.max(28, 16 * lines.length + 8);
  }

  function render() {
    if (!empty.hidden) {
      gHead.selectAll('*').remove();
      gLinks.selectAll('*').remove();
      gArcs.selectAll('*').remove();
      gNodes.selectAll('*').remove();
      rows = [];
      pos = {};
      return;
    }
    const h = d3.hierarchy({ data: ROOT }, n => {
      const o = n.data;
      n.hit = visible.get(o).matched;
      n.total = children(o).length;
      n.collapsed = n.total > 0 && !open.has(o.id);
      return n.collapsed ? null : children(o).map(data => ({ data }));
    });
    rows = [];
    pos = {};
    h.eachBefore(d => {
      const o = d.data.data;
      if (!o.lines) wrapLabel(o, d.depth);
      rows.push(o);
      pos[o.id] = d;
    });
    d3.tree().nodeSize([1, 1]).separation((a, b) =>
      (a.data.data.height + b.data.data.height) / 2 + (a.parent === b.parent ? 2 : 12))(h);
    h.each(d => d.y = COLX[d.depth]);
    if (!focused || !pos[focused.id]) focused = selected || ROOT;

    const minX = d3.min(h.descendants(), d => d.x);
    const maxDepth = d3.max(h.descendants(), d => d.depth);
    gHead.selectAll('text').data(COLNAMES.slice(0, maxDepth + 1)).join('text')
      .attr('class', 'colhead').attr('x', (d, i) => COLX[i] - 6).attr('y', minX - 34).text(d => d);

    gLinks.selectAll('path').data(h.links(), d => d.target.data.data.id).join('path')
      .attr('class', d => 'link' + (isLayerMuted(d.target.data.data) ? ' layer-muted' : ''))
      .attr('d', d3.linkHorizontal().source(l => ({ y: l.source.y + WIDTH[l.source.depth] - 5, x: l.source.x })).x(d => d.y).y(d => d.x))
      .style('stroke', d => { const t = d.target.data.data; return t.type === 'goal' ? layerColor(t.meta.layer) : null; })
      .style('stroke-opacity', d => d.target.data.data.type === 'goal' ? .45 : null);

    const sel = gNodes.selectAll('g.node').data(h.descendants(), d => d.data.data.id);
    sel.exit().remove();
    const en = sel.enter().append('g').attr('tabindex', 0).attr('role', 'treeitem')
      .on('click', (e, d) => { e.stopPropagation(); activate(d.data.data); })
      .on('keydown', (e, d) => onKey(e, d.data.data));

    const all = en.merge(sel);
    all.each(function (d) {
      const s = d3.select(this);
      if (this.labelLines !== d.data.data.lines) {
        s.selectAll('*').remove();
        drawNode(s, d);
        this.labelLines = d.data.data.lines;
      }
      updateNode(s, d);
    });
    all.attr('transform', d => `translate(${d.y},${d.x})`);
    drawArcs(pos);
  }

  function drawNode(s, d) {
    const o = d.data.data;
    s.attr('class', 'node n-' + o.type);
    s.append('rect').attr('class', 'hit').attr('x', -10).attr('y', -o.height / 2).attr('height', o.height).attr('width', WIDTH[d.depth] + 10);
    if (o.type === 'root') {
      s.append('circle').attr('r', 11).style('fill', ROOTC).style('fill-opacity', .25).style('stroke', ROOTC).style('stroke-width', 3);
    }
    if (o.type === 'pillar') {
      s.append('rect').attr('x', -6).attr('y', -6).attr('width', 12).attr('height', 12).attr('rx', 2).style('fill', 'var(--ink-strong)');
    }
    if (o.type === 'goal') {
      const c = layerColor(o.meta.layer);
      if (o.meta.sink) s.append('circle').attr('r', 11).style('fill', 'none').style('stroke', 'var(--danger)').style('stroke-dasharray', '3 2.5').style('stroke-width', 1.2);
      s.append('circle').attr('r', 7).style('fill', c).style('fill-opacity', o.meta.frag === 'maintain' ? .08 : .3).style('stroke', c).style('stroke-width', o.meta.frag === 'maintain' ? 1.4 : 2.2);
      if (o.meta.frag === 'maintain') s.append('circle').attr('r', 2.4).style('fill', c);
    }
    if (o.type === 'sub') {
      s.append('path').attr('d', 'M0,-5L5,0L0,5L-5,0Z').style('fill', 'var(--panel)').style('stroke', 'var(--edge)').style('stroke-width', 1.4);
    }
    if (o.type === 'act') {
      s.append('circle').attr('r', 3.6).attr('class', 'adot').style('stroke-width', 1.4);
      s.append('text').attr('class', 'n-kind').attr('x', 9).attr('dy', '0.35em').text(o.kind);
    }
    const lx = LABEL_START[d.depth];
    const label = s.append('text').attr('class', 'n-label');
    o.lines.forEach((line, i) => label.append('tspan').attr('x', lx)
      .attr('y', (i - (o.lines.length - 1) / 2) * 16).attr('dy', '0.35em').text(line));
    if (o.type === 'goal') s.append('text').attr('class', 'n-year').attr('dy', '0.35em');
    s.append('text').attr('class', 'n-badge').attr('dy', '0.35em');
    s.append('title').text(o.type === 'goal' ? o.name + ' — ' + o.meta.desc : o.type === 'sub' ? o.name + ' — done when: ' + o.done : o.name);
  }

  function updateNode(s, d) {
    const o = d.data.data;
    s.attr('tabindex', focused === o ? 0 : -1).attr('aria-level', d.depth + 1)
      .attr('aria-selected', selected === o).attr('aria-label', o.name + (o.meta ? ', ' + MAP.yearLabel + ' ' + o.meta.year : ''));
    if (o.meta) s.select('.n-year').attr('x', WIDTH[2] - 60).text(o.meta.year);
    s.select('.n-badge').attr('text-anchor', 'end').attr('x', WIDTH[d.depth] - 5).text(d.data.collapsed ? '+' + d.data.total : '');
    if (o.type === 'act') s.select('.adot').style('fill', o.now ? 'var(--now)' : 'var(--panel)').style('stroke', o.now ? 'var(--now)' : 'var(--dim)');
    s.attr('aria-expanded', d.data.collapsed ? 'false' : (d.children ? 'true' : null));
    const okArc = e => speculative || e.conf !== 'low';
    const up = selected && selected.type === 'goal' && (ups[selected.id] || []).some(u => u.id === o.id && okArc(u));
    const dn = selected && selected.type === 'goal' && (downs[selected.id] || []).some(u => u.id === o.id && okArc(u));
    s.classed('sel', selected && selected.id === o.id).classed('is-up', !!up).classed('is-down', !!dn)
      .classed('match', !!d.data.hit)
      .classed('layer-muted', isLayerMuted(o))
      .classed('faded', !!(selected && selected.type === 'goal' && o.type === 'goal' && !up && !dn && selected.id !== o.id));
  }

  function drawArcs(pos) {
    const arcs = [];
    if (selected && selected.type === 'goal' && pos[selected.id]) {
      const me = pos[selected.id];
      const okArc = e => speculative || e.conf !== 'low';
      (ups[selected.id] || []).forEach(u => { if (pos[u.id] && okArc(u)) arcs.push({ a: pos[u.id], b: me, dir: 'up', st: u.st, conf: u.conf, k: u.id + '>', srcId: u.id, dstId: selected.id }); });
      (downs[selected.id] || []).forEach(u => { if (pos[u.id] && okArc(u)) arcs.push({ a: me, b: pos[u.id], dir: 'down', st: u.st, conf: u.conf, k: '>' + u.id, srcId: selected.id, dstId: u.id }); });
    }
    gArcs.selectAll('path').data(arcs, d => d.k).join('path')
      .attr('class', d => `arc ${d.dir} ${d.st} ${d.conf}${isLayerMuted(ALL[d.srcId]) || isLayerMuted(ALL[d.dstId]) ? ' layer-muted' : ''}`)
      .attr('d', d => {
        const x = d.a.y - 10, y1 = d.a.x, y2 = d.b.x;
        const bulge = Math.min(82, 20 + Math.abs(y2 - y1) * .11);
        return `M${x},${y1} C${x - bulge},${y1} ${x - bulge},${y2} ${x},${y2}`;
      })
      .attr('marker-end', d => `url(#ah-${d.dir})`);
  }

  const defs = svg.append('defs');
  ['up', 'down'].forEach(k => defs.append('marker').attr('id', 'ah-' + k).attr('viewBox', '0 0 10 10')
    .attr('refX', 9).attr('refY', 5).attr('markerWidth', 6).attr('markerHeight', 6).attr('orient', 'auto')
    .append('path').attr('d', 'M0,1L9,5L0,9Z').style('fill', `var(--${k})`));

  function frame(o, overview = false, keepScale = false) {
    if (!empty.hidden || !rows.length) return;
    const { width: w, height: h } = svg.node().getBoundingClientRect();
    if (!w || !h) return;
    const b = g.node().getBBox(), n = o && pos[o.id];
    if (!b.width || !b.height) return;
    const fit = Math.min((w - 40) / b.width, (h - 70) / b.height);
    let k = Math.min(1.12, Math.max(overview ? .02 : .93, fit));
    if (keepScale) k = Math.max(.93, d3.zoomTransform(svg.node()).k);
    let x = 20 - b.x * k, y = 18 - b.y * k;
    if (b.width * k <= w - 40) x = (w - b.width * k) / 2 - b.x * k;
    else if (n) {
      const inset = Math.min(120, Math.max(24, (w - k * WIDTH[n.depth]) / 2));
      x = Math.min(x, Math.max(w - 18 - (b.x + b.width) * k, inset - n.y * k));
    } else if (!overview) {
      const first = rows.find(o => o.type === 'goal') || rows.find(o => o.type === 'pillar');
      if (first) {
        const t = pos[first.id];
        x = Math.min(x, Math.max(22 - t.y * k, w - 14 - (t.y + WIDTH[t.depth]) * k));
      }
    }
    if (b.height * k <= h - 70) y = (h - 40 - b.height * k) / 2 - b.y * k;
    else if (n) y = Math.min(y, Math.max(h - 55 - (b.y + b.height) * k, (h - 40) / 2 - n.x * k));
    svg.call(zoom.transform, d3.zoomIdentity.translate(x, y).scale(k));
  }

  function reveal(o) {
    for (let p = o; p; p = p.parent) open.add(p.id);
  }

  function refresh(keepScale = false) {
    gateMetrics = computeGateMetrics({ NODES, LINKS, RISK }, { speculative });
    focused = selected || ROOT;
    render();
    renderLeftFilters();
    showPanel(selected);
    frame(selected, false, keepScale);
    const hash = selected && selected !== ROOT ? '#' + encodeURIComponent(selected.id) : '';
    if (hash !== location.hash) {
      history.replaceState(history.state, '', location.href.split('#')[0] + hash);
    }
  }

  function activate(o) {
    if (isLayerMuted(o)) {
      if (o.type === 'pillar') children(o).forEach(g => hiddenLayers.delete(g.meta.layer));
      else {
        const gNode = goalOf(o);
        if (gNode && gNode.meta) hiddenLayers.delete(gNode.meta.layer);
      }
      filter();
    }
    if (selected === o && o !== ROOT && open.has(o.id)) open.delete(o.id);
    else open.add(o.id);
    selected = o;
    refresh(true);
  }

  function goTo(id) {
    const o = ALL[id];
    if (!o) return;
    if (!visible.has(o) || isLayerMuted(o)) {
      if (o.type === 'pillar') children(o).forEach(g => hiddenLayers.delete(g.meta.layer));
      else {
        const gNode = goalOf(o);
        if (gNode && gNode.meta) hiddenLayers.delete(gNode.meta.layer);
      }
      filter();
      if (!visible.has(o)) clearFilters();
    }
    reveal(o);
    selected = o;
    refresh();
  }

  function loadHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { id = ''; }
    const o = ALL[id];
    if (o) goTo(id);
    else { selected = null; refresh(); }
  }

  function onKey(e, o) {
    const index = rows.indexOf(o);
    let next = o;
    switch (e.key) {
      case 'Enter': case ' ': activate(o); break;
      case 'Home': next = ROOT; break;
      case 'End': next = rows[rows.length - 1]; break;
      case 'ArrowDown': next = rows[index + 1]; break;
      case 'ArrowUp': next = rows[index - 1]; break;
      case 'ArrowLeft':
        if (o !== ROOT && open.has(o.id) && children(o).length) {
          open.delete(o.id); selected = o; refresh(true);
        } else next = o.parent;
        break;
      case 'ArrowRight':
        if (!open.has(o.id) && children(o).length) { open.add(o.id); render(); }
        else next = children(o)[0];
        break;
      default: return;
    }
    e.preventDefault();
    if (next) {
      focused = next;
      const target = gNodes.selectAll('.node').attr('tabindex', d => d.data.data === next ? 0 : -1)
        .filter(d => d.data.data === next).node();
      frame(next, false, true);
      if (target) target.focus({ preventScroll: true });
    }
  }

  svg.on('click', () => { if (selected) { selected = null; refresh(); } });
  $('fit').onclick = () => frame(null, true);
  $('expand').onclick = () => { resetOpen(true); refresh(); };
  $('collapse').onclick = () => {
    resetOpen(false);
    if (selected && (selected.type === 'sub' || selected.type === 'act')) selected = null;
    refresh();
  };
  $('reset').onclick = () => {
    selected = null;
    clearFilters();
  };

  function goalConnections(o) {
    const u = ups[o.id] || [], d = downs[o.id] || [], ro = risksOut[o.id] || [], ri = risksIn[o.id] || [];
    const okEdge = e => visible.has(ALL[e.id]) && (speculative || e.conf !== 'low');
    const toRows = (edges, arrow) => edges.filter(okEdge).map(e => ({
      id: e.id,
      name: nodeMeta[e.id].name,
      year: nodeMeta[e.id].year,
      arrow,
      info: [e.st === 'w' ? 'Partial support' : '', e.conf === 'low' ? 'Speculative' : '', e.label].filter(Boolean).join(' · '),
      cls: isLayerMuted(ALL[e.id]) ? 'muted' : ''
    }));
    const direct = e => e.st !== 'f', feedback = e => e.st === 'f';
    const hiddenCount = [...u, ...d, ...ro, ...ri].filter(e => !okEdge(e)).length;

    const ref = MAP.key + '.' + o.id;
    const refs = RELATED.filter(pair => pair.includes(ref)).map(pair => pair.find(id => id !== ref)).map(r => {
      const [key, id] = r.split('.'), m = MAPS.find(x => x.key === key);
      return { name: m.name + ' · ' + id, arrow: '↗', href: `${m.file}#${id}`, info: 'Cross-scenario reference' };
    });

    return renderRelSection('Direct inputs', toRows(u.filter(direct), '←'), 'up') +
      renderRelSection('Direct outputs', toRows(d.filter(direct), '→'), 'down') +
      renderRelSection('Feedback from', toRows(u.filter(feedback), '←'), '') +
      renderRelSection('Feedback to', toRows(d.filter(feedback), '→'), '') +
      renderRelSection('Risk links · incoming', toRows(ri, '←'), 'risk') +
      renderRelSection('Risk links · outgoing', toRows(ro, '→'), 'risk') +
      renderRelSection('Related scenarios', refs, '') +
      (hiddenCount ? `<p class="note">${hiddenCount} related ${hiddenCount === 1 ? 'link is' : 'links are'} hidden by filters.</p>` : '');
  }

  function legendHtml() {
    return `<section class="insp-section">
      <h3>Key</h3>
      <div class="legend-list">
        ${Object.entries(KINDS).map(([k, v]) => `<span class="swatch-wrap"><span class="k-badge">${k}</span></span><span>${esc(v)}</span>`).join('')}
        <span class="swatch-wrap"><span class="now-dot on"></span></span><span>${esc(MAP.nowLabel)}</span>
        <span class="swatch-wrap"><span class="now-dot"></span></span><span>Waits on upstream goals</span>
        <span class="swatch-wrap"><svg width="16" height="16" viewBox="-8 -8 16 16"><circle r="5.5" fill="var(--layer-hub)" fill-opacity=".3" stroke="var(--layer-hub)" stroke-width="2"/></svg></span><span>Milestone</span>
        <span class="swatch-wrap"><svg width="16" height="16" viewBox="-8 -8 16 16"><circle r="5.5" fill="none" stroke="var(--layer-planet)" stroke-width="1.4"/><circle r="2" fill="var(--layer-planet)"/></svg></span><span>Maintained state</span>
        <span class="swatch-wrap"><svg width="16" height="16" viewBox="-8 -8 16 16"><circle r="7" fill="none" stroke="var(--danger)" stroke-dasharray="3 2.5"/></svg></span><span>${esc(MAP.sinkLabel)}</span>
      </div>
    </section>`;
  }

  function crumbs(o) {
    const c = [];
    let p = o.parent;
    while (p && p.type !== 'root') {
      c.unshift(`<button type="button" data-go="${p.id}">${esc(p.name)}</button>`);
      p = p.parent;
    }
    return `<div class="crumbs">${c.join('<span>/</span>')}</div>`;
  }

  function pkgDataFromSub(s) {
    return {
      id: s.id,
      code: s.code,
      name: s.name,
      done: s.done,
      actions: children(s).map(a => ({ id: a.id, code: a.code, kind: a.kind, now: a.now, name: a.name }))
    };
  }

  function showPanel(o) {
    let h = '';
    if (!empty.hidden) {
      h = `<div class="eyebrow">Filtered view</div>
        <h2 class="insp-title">No results</h2>
        <p class="note">No actions match these filters.</p>`;
    } else if (!o || o.type === 'root') {
      const pillarRows = PILLARS.filter(p => visible.has(ALL[p.id])).map(p => {
        const pNode = ALL[p.id], c = counts(pNode);
        return `<button type="button" class="item-row${isLayerMuted(pNode) ? ' muted' : ''}" data-go="${p.id}">
          <span class="dot" style="--color:var(--ink);border-radius:2px"></span>
          <strong>${esc(p.name)}</strong>
          <span class="year">${c.g} goals</span>
          <small>${c.a} actions · ${c.n} start now</small>
        </button>`;
      }).join('');
      h = `<div class="eyebrow">Overview</div>
        <h2 class="insp-title">${esc(MAP.heading)}</h2>
        <p class="insp-desc">${esc(MAP.lede)}</p>
        ${renderGateOverview(gateMetrics, id => nodeMeta[id])}
        <section class="insp-section">
          <h3>Pillars</h3>
          <div>${pillarRows}</div>
        </section>
        ${legendHtml()}`;
    } else if (o.type === 'pillar') {
      const p = PILLARS.find(x => x.id === o.id);
      const c = counts(o);
      const goalRows = children(o).map(G => {
        const k = counts(G);
        return `<button type="button" class="item-row${isLayerMuted(G) ? ' muted' : ''}" data-go="${G.id}">
          <span class="dot" style="--color:${layerColor(G.meta.layer)}"></span>
          <strong>${esc(G.name)}</strong>
          <span class="year">${G.meta.year}</span>
          <small>${k.a} actions · ${k.n} start now</small>
        </button>`;
      }).join('');
      h = `<div class="insp-bar"><button type="button" data-go="ROOT">← Overview</button></div>
        <div class="eyebrow">Pillar</div>
        <h2 class="insp-title">${esc(o.name)}</h2>
        ${renderMetaPills([{ text: `${c.g} goals` }, { text: `${c.s} sub-goals` }, { text: `${c.a} actions · ${c.n} now` }])}
        <p class="insp-desc">${esc(p.sub)}.</p>
        <section class="insp-section">
          <h3>Goals · ${children(o).length}</h3>
          <div>${goalRows}</div>
        </section>`;
    } else if (o.type === 'goal') {
      const m = o.meta, c = counts(o);
      const pills = [
        { text: `${MAP.yearLabel} ${m.year}` },
        { text: m.frag === 'maintain' ? 'Maintained state' : 'Milestone' },
        ...(m.sink ? [{ text: MAP.sinkLabel, cls: 'risk' }] : []),
        ...(RISKS.has(o.id) ? [{ text: 'Risk to prevent', cls: 'risk' }] : []),
        ...(m.evidence ? [{ text: `Evidence · ${m.evidence}` }] : []),
        { text: `${c.a} actions · ${c.n} now` }
      ];
      const pkgList = children(o).map(pkgDataFromSub);
      h = `<div class="insp-bar"><button type="button" data-go="ROOT">← Overview</button><button type="button" data-go="${o.parent.id}">Pillar ↑</button></div>
        <div class="eyebrow"><span class="dot" style="--color:${layerColor(m.layer)}"></span>${esc(LAYERS[m.layer].name)}${LAYERS[m.layer].name.toLowerCase() === o.parent.name.toLowerCase() ? '' : ' · ' + esc(o.parent.name)}</div>
        <h2 class="insp-title">${esc(m.name)}</h2>
        ${renderMetaPills(pills)}
        <p class="insp-desc">${esc(m.desc)}</p>
        <p class="insp-ref">${m.source ? `<a href="${esc(m.source[1])}" target="_blank" rel="noopener">${esc(m.source[0])} ↗</a>` : esc(MAP.noteLabel)}</p>
        ${renderGateCard(gateMetrics.byId.get(o.id), id => nodeMeta[id])}
        ${renderChallengeBox({ scenarioKey: MAP.key, scenarioName: MAP.heading, nodeId: o.id, nodeName: m.name, year: m.year, page: MAP.file, hash: o.id })}
        ${goalConnections(o)}
        <section class="insp-section">
          <h3>Work packages · ${pkgList.length}</h3>
          ${renderPackageCards(pkgList, { pkgNavigable: true, actNavigable: true })}
        </section>`;
    } else if (o.type === 'sub') {
      const pkg = pkgDataFromSub(o);
      h = `<div class="insp-bar"><button type="button" data-go="ROOT">← Overview</button><button type="button" data-go="${o.parent.id}">Goal ↑</button></div>
        ${crumbs(o)}
        <div class="eyebrow">Sub-goal</div>
        <h2 class="insp-title">${esc(o.name)}</h2>
        ${renderChallengeBox({ scenarioKey: MAP.key, scenarioName: MAP.heading, nodeId: o.id, nodeName: o.name, year: goalOf(o).meta.year, page: MAP.file, hash: o.id })}
        <section class="insp-section">
          ${renderPackageCards([pkg], { pkgNavigable: false, actNavigable: true, activePkgId: o.id })}
        </section>`;
    } else {
      const parentPkg = pkgDataFromSub(o.parent);
      h = `<div class="insp-bar"><button type="button" data-go="ROOT">← Overview</button><button type="button" data-go="${o.parent.id}">Sub-goal ↑</button></div>
        ${crumbs(o)}
        <div class="eyebrow">Action · ${esc(KINDS[o.kind])}</div>
        <h2 class="insp-title">${esc(o.name)}</h2>
        ${renderMetaPills([{ text: o.now ? 'Can start now' : 'Waits on upstream goals', cls: o.now ? 'now' : '' }])}
        <p class="insp-desc"><b>Serves:</b> ${esc(o.parent.name)} — done when ${esc(o.parent.done)}</p>
        ${renderChallengeBox({ scenarioKey: MAP.key, scenarioName: MAP.heading, nodeId: o.id, nodeName: o.name, year: goalOf(o).meta.year, page: MAP.file, hash: o.id })}
        <section class="insp-section">
          <h3>Sibling actions</h3>
          ${renderPackageCards([parentPkg], { pkgNavigable: true, actNavigable: true, activeActId: o.id })}
        </section>`;
    }

    let goalNode = o;
    while (goalNode && goalNode.type !== 'goal') goalNode = goalNode.parent;
    updateViewLinks({
      mapHref: MAP.diagram + (goalNode ? '#' + encodeURIComponent(goalNode.id) : ''),
      treeHref: MAP.file + (o && o !== ROOT ? '#' + encodeURIComponent(o.id) : ''),
      workHref: workURL(MAP.key, goalNode ? o.id : '')
    });

    inspector.innerHTML = h;
    inspector.scrollTop = 0;
  }

  inspector.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.go) {
      if (b.dataset.go === 'ROOT') { selected = null; refresh(); }
      else goTo(b.dataset.go);
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.activeElement === filterUI.search && filterUI.search.value) {
        filterUI.search.value = '';
        applyFilters();
      } else if (selected) {
        selected = null;
        refresh();
      }
    }
    if (e.key === '/' && document.activeElement !== filterUI.search) {
      e.preventDefault();
      filterUI.search.focus();
    }
  });

  filter();
  resetOpen(false);
  loadHash();
  addEventListener('hashchange', loadHash);
  new ResizeObserver(() => {
    const width = Math.min(386, Math.max(216, wrap.clientWidth - 42));
    if (width !== WIDTH[4]) {
      WIDTH[4] = width;
      for (const o of Object.values(ALL)) if (o.type === 'act') delete o.lines;
      render();
    }
    frame(selected);
  }).observe(wrap);
  document.fonts.ready.then(() => {
    for (const o of Object.values(ALL)) delete o.lines;
    render();
    frame(selected);
  });
})();
