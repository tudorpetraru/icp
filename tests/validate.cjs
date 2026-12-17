'use strict';

// Run with node tests/validate.cjs from any directory. No browser or packages needed.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const text = value => typeof value === 'string' && value.trim().length > 0;
const list = value => Array.isArray(value) && value.length > 0;
const pages = new Set();
const scripts = new Set();
const catalog = vm.runInNewContext(read('catalog.js') + '\n;MAPS', {}, {filename: 'catalog.js', timeout: 1000});

function unique(set, id, context) {
  assert(text(id) && id === id.trim(), `${context}: missing or malformed ID`);
  assert(!set.has(id), `${context}: duplicate ${id}`);
  set.add(id);
}

// Check the local classic scripts referenced by each page, without running any UI.
function checkPage(page, dataFile) {
  unique(pages, page, 'HTML page');
  const html = read(page);
  const data = [];
  for (const [, attrs, inline] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    const src = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
    if (!src) {
      if (!/\btype\s*=\s*["'](?!text\/javascript|application\/javascript)/i.test(attrs))
        new vm.Script(inline, { filename: page });
      continue;
    }
    if (/^(?:[a-z]+:|\/\/)/i.test(src)) continue;
    const file = path.normalize(path.join(path.dirname(page), src.split(/[?#]/)[0]));
    if (file.startsWith('data' + path.sep)) data.push(file);
    if (!scripts.has(file)) {
      new vm.Script(read(file), { filename: file });
      scripts.add(file);
    }
  }
  assert(data.length === 1 && data[0] === dataFile, `${page} should load ${dataFile} exactly once, found [${data}]`);
  for (const token of ['shell.css', 'shell.js', 'id="sitepages"', 'id="filters"', 'id="inspector"']) {
    assert(html.includes(token), `${page} missing shared shell requirement: ${token}`);
  }
  assert(!/IBM Plex Mono/i.test(html), `${page} must only use Space Grotesk`);
}

function checkGraph(nodes, links, shadows) {
  const next = new Map(), neighbors = new Map();
  for (const id of nodes.keys()) {
    next.set(id, []);
    neighbors.set(id, []);
  }
  for (const [kind, edges] of [['LINKS', links], ['SHADOW', shadows]]) {
    const pairs = new Set();
    for (const {source, target, type, conf, label} of edges) {
      const key = `${source} → ${target}`;
      unique(pairs, key, kind);
      assert(nodes.has(source) && nodes.has(target) && source !== target, `${kind}: invalid edge ${key}`);
      if (kind === 'SHADOW') {
        assert(text(label), `Missing risk label on ${key}`);
        continue;
      }
      assert(['s', 'w', 'f'].includes(type) && ['high', 'low'].includes(conf), `Invalid type or confidence on ${key}`);
      if (type === 'f') continue; // Feedback may point to earlier years or close a loop.
      assert(nodes.get(source).year <= nodes.get(target).year, `Backward dependency ${key}`);
      next.get(source).push(target);
      neighbors.get(source).push(target);
      neighbors.get(target).push(source);
    }
  }
  const active = new Set(), done = new Set();
  function visit(id) {
    if (done.has(id)) return;
    assert(!active.has(id), `Dependency cycle: ${[...active, id].join(' → ')}`);
    active.add(id);
    next.get(id).forEach(visit);
    active.delete(id);
    done.add(id);
  }
  for (const id of nodes.keys()) visit(id);

  // Several starting points are allowed. All must join the same dependency graph.
  const connected = new Set([nodes.keys().next().value]);
  for (const id of connected) for (const other of neighbors.get(id)) connected.add(other);
  const missing = [...nodes.keys()].filter(id => !connected.has(id));
  assert(!missing.length, `Disconnected goals: ${missing.join(', ')}`);
}

function validate(file, entry) {
  const extract = '\n;singlePlan()';
  const {MAP, LAYERS, NODES, LINKS, SHADOW, PILLARS, TREE, RISK} =
    vm.runInNewContext(read('catalog.js') + '\n' + read(file) + extract, {}, {filename: file, timeout: 1000});
  for (const key of ['key', 'diagram', 'file'])
    assert(text(entry[key]) && MAP[key] === entry[key], `MAP.${key} does not match catalog.js`);
  for (const key of ['title', 'heading', 'root', 'summary', 'yearLabel', 'nowLabel'])
    assert(text(MAP[key]), `Missing MAP.${key}`);
  const ticks = MAP.ticks;
  assert(list(ticks) && ticks.length >= 2 && ticks.every((y, i) =>
    Number.isInteger(y) && (!i || ticks[i-1] < y)), 'Expected strictly increasing year ticks');
  assert(list(NODES) && list(PILLARS) && list(LINKS) && Array.isArray(SHADOW) && Array.isArray(RISK),
    'Missing or invalid data arrays');
  const advertised = MAP.rev?.match(/\b(\d+) goals\b/i);
  if (advertised) assert(Number(advertised[1]) === NODES.length, 'Incorrect goal count in MAP.rev');
  const ids = new Set(['ROOT']), nodes = new Map(), assigned = new Set(), risks = new Set();
  for (const [id, layer] of Object.entries(LAYERS))
    assert(text(id) && text(layer.name) && text(layer.color), `Invalid layer ${id}`);
  for (const n of NODES) {
    unique(ids, n.id, 'Node');
    assert(Object.hasOwn(LAYERS, n.layer), `${n.id}: missing layer ${n.layer}`);
    assert(text(n.name) && text(n.desc) && Number.isFinite(n.r) && n.r > 0 &&
      ['maintain', 'solve'].includes(n.frag), `${n.id}: invalid node metadata`);
    assert(Number.isInteger(n.year) && ticks[0] <= n.year && n.year <= ticks.at(-1),
      `${n.id}: year ${n.year} outside timeline`);
    assert(Number.isInteger(n.rl) && n.rl >= 1 && n.rl <= 9, `${n.id}: invalid rl ${n.rl}`);
    assert(Number.isInteger(n.effort) && n.effort >= 0 && n.effort <= 3, `${n.id}: invalid effort ${n.effort}`);
    nodes.set(n.id, n);
  }
  for (const n of NODES) {
    if (n.orGroups !== undefined) {
      assert(Array.isArray(n.orGroups), `${n.id}: orGroups must be array`);
      for (const grp of n.orGroups) {
        assert(list(grp), `${n.id}: empty orGroup`);
        for (const mid of grp) assert(nodes.has(mid), `${n.id}: unknown orGroup node ${mid}`);
      }
    }
  }
  for (const layer of Object.keys(LAYERS))
    assert(NODES.some(n => n.layer === layer), `Unused layer ${layer}`);
  checkGraph(nodes, LINKS, SHADOW);
  for (const id of RISK) {
    unique(risks, id, 'Risk');
    assert(nodes.has(id), `Unknown risk goal ${id}`);
  }
  for (const p of PILLARS) {
    unique(ids, p.id, 'Pillar');
    assert(text(p.name) && text(p.sub) && list(p.nodes), `${p.id}: invalid or empty pillar`);
    for (const id of p.nodes) {
      unique(assigned, id, 'Pillar membership');
      assert(nodes.has(id), `${p.id}: unknown goal ${id}`);
    }
  }
  for (const id of Object.keys(TREE)) assert(nodes.has(id), `Unexpected goal in tree: ${id}`);
  let subgoals = 0, actions = 0, now = 0;
  for (const id of nodes.keys()) {
    assert(assigned.has(id), `${id}: missing pillar`);
    assert(list(TREE[id]), `${id}: missing sub-goals`);
    TREE[id].forEach((sub, i) => {
      const key = `${id}.${i + 1}`;
      unique(ids, key, 'Sub-goal');
      assert(list(sub) && sub.length === 3 && text(sub[0]) && text(sub[1]) && list(sub[2]),
        `${key}: expected a title, completion test and actions`);
      subgoals++;
      sub[2].forEach((action, j) => {
        unique(ids, `${key}.${j + 1}`, 'Action');
        assert(text(action) && /^!?[REPFM]\|\s*\S/.test(action), `${key}: invalid action ${action}`);
        actions++;
        if (action.startsWith('!')) now++;
      });
    });
  }
  return {goals: nodes.size, links: LINKS.length, feedback: LINKS.filter(l => l.type === 'f').length,
    shadows: SHADOW.length, subgoals, actions, now};
}

const files = fs.readdirSync(path.join(root, 'data')).filter(f => f.endsWith('.js')).sort();
assert(list(catalog) && files.length, 'No maps found');
const expected = new Set();
for (const entry of catalog) unique(expected, entry.key, 'Map catalog');
assert.deepEqual(files, [...expected].map(key => key + '.js').sort(), 'Map catalog and datasets disagree');
const results = {};
for (const entry of catalog) {
  const name = entry.key + '.js';
  const file = path.join('data', name);
  try {
    results[name] = validate(file, entry);
    checkPage(entry.diagram, file);
    checkPage(entry.file, file);
  } catch (error) {
    console.error(`${name}: ${error.message}`);
    process.exitCode = 1;
  }
}
if (Object.keys(results).length === catalog.length) {
  const rows = Object.values(results);
  results.Total = Object.fromEntries(Object.keys(rows[0]).map(k => [k, rows.reduce((sum, row) => sum + row[k], 0)]));
}
if (Object.keys(results).length) console.table(results);

// Exercise the combined view with its real script order and all scenario IDs.
const context = vm.createContext({});
const workPage = read('work-breakdown.html');
for (const [, raw] of workPage.matchAll(/<script defer src="([^"]+)"/g)) {
  const file = raw.split(/[?#]/)[0];
  const script = new vm.Script(read(file), {filename:file});
  if (file !== 'work-breakdown.js') script.runInContext(context);
}
const model = vm.runInContext('createWorkModel()', context);
const total = results.Total;
assert.equal(model.goals.length, total.goals);
const settings = {speculative:true, related:true, feedback:true};
const full = model.graph('all', 2, settings);
assert.equal(full.nodes.length, total.goals+total.subgoals+total.actions);
assert.equal(model.work.length, total.subgoals+total.actions);
assert.equal(full.edges.length, total.links+model.work.length+vm.runInContext('RELATED.length',context));
for (const g of model.goals) {
  const graph=model.breakdown(g), ids=new Set(graph.nodes.map(n=>n.id));
  assert.equal(ids.size,graph.nodes.length,g.id);
  for (const n of [g,...g.packages,...g.actions]) assert(ids.has(n.id),n.id);
  for (const e of graph.edges) assert(ids.has(e.source)&&ids.has(e.target),g.id);
}
const sampleGoal = model.goals[0];
const navCardHtml = context.renderPackageCards(sampleGoal.packages.slice(0, 1), { pkgNavigable: true, actNavigable: true });
const staticCardHtml = context.renderPackageCards(sampleGoal.packages.slice(0, 1), { pkgNavigable: false, actNavigable: false });
assert(navCardHtml.startsWith('<section class="pkg-card') && navCardHtml.includes('<button type="button" class="pkg-head"'), 'renderPackageCards navigable header malformed');
assert(staticCardHtml.startsWith('<section class="pkg-card') && staticCardHtml.includes('<div class="pkg-head"'), 'renderPackageCards static header malformed');
assert(!/<(?:type|class)=/i.test(navCardHtml + staticCardHtml), 'renderPackageCards emitted malformed HTML tag');

// Verify social card, starter traces, challenge issue links, and meta tags across all pages.
const ogStat = fs.statSync(path.join(root, 'og-card.png'));
assert(ogStat.isFile() && ogStat.size > 1024, 'og-card.png missing or empty');

const starters = vm.runInContext('STARTER_TRACES', context);
for (const entry of catalog) {
  const items = starters[entry.key];
  assert(list(items) && items.length >= 2, `Missing STARTER_TRACES for ${entry.key}`);
  const goalIds = new Set(model.goals.filter(g => g.key === entry.key).map(g => g.local));
  for (const item of items) {
    assert(text(item.label) && text(item.desc), `Starter trace in ${entry.key} missing label/desc`);
    if (item.id) assert(goalIds.has(item.id), `Unknown starter trace node ${entry.key}.${item.id}`);
    else assert(item.filter === 'now', `Starter trace in ${entry.key} must specify id or filter:"now"`);
  }
}

const challengeHtml = context.renderChallengeBox({
  scenarioKey: sampleGoal.key,
  scenarioName: sampleGoal.topic.name,
  nodeId: sampleGoal.local,
  nodeName: sampleGoal.name,
  year: sampleGoal.year,
  page: 'index.html',
  hash: sampleGoal.local
});
assert(challengeHtml.includes('https://github.com/tudorpetraru/icp/issues/new?title='), 'renderChallengeBox missing GitHub issue link');

// Verify Weakest-Gate & Program-of-Record Inversion model across all 5 scenarios.
for (const entry of catalog) {
  const plan = vm.runInContext(`PLANS.get(${JSON.stringify(entry.key)})`, context);
  const nodeIds = new Set(plan.NODES.map(n => n.id));
  for (const specFlag of [true, false]) {
    const gm = context.computeGateMetrics(plan, { speculative: specFlag });
    assert(gm.starved.length >= 1, `${entry.key} (speculative=${specFlag}): expected >= 1 starved veto gate`);
    for (const n of plan.NODES) {
      const m = gm.byId.get(n.id);
      assert(m && m.effectiveRL >= 1 && m.effectiveRL <= m.rl, `${entry.key}.${n.id}: invalid effectiveRL`);
      assert(list(m.limiters) && m.limiters.every(lid => nodeIds.has(lid)), `${entry.key}.${n.id}: invalid limiters`);
    }
    const cardHtml = context.renderGateCard(gm.byId.get(gm.starved[0].id), id => plan.NODES.find(x => x.id === id));
    const overHtml = context.renderGateOverview(gm, id => plan.NODES.find(x => x.id === id), { showToggle: true, gateMode: false });
    assert(cardHtml.includes('gate-card') && overHtml.includes('Starved bottlenecks') && overHtml.includes('data-command="toggle-gate"'), `${entry.key}: gate UI helper malformed`);
  }
}

const allHtmlPages = [
  ...catalog.flatMap(entry => [entry.diagram, entry.file]),
  'work-breakdown.html',
  'guide.html'
];
for (const page of allHtmlPages) {
  const html = read(page);
  assert(html.includes('name="description"'), `${page} missing meta description`);
  assert(html.includes('property="og:image"'), `${page} missing og:image`);
}

// Ensure Work Breakdown, guide, CSS, and shared JS stay aligned on the unified shell and single font.
for (const token of ['shell.css', 'shell.js', 'id="sitepages"', 'id="filters"', 'id="inspector"']) {
  assert(workPage.includes(token), `work-breakdown.html missing shared shell requirement: ${token}`);
}
for (const file of ['work-breakdown.html', 'guide.html', 'shell.css', 'diagram.css', 'goal-tree.css', 'work-breakdown.css', 'shell.js', 'gate-model.js', 'diagram.js', 'goal-tree.js', 'work-breakdown.js']) {
  const src = read(file);
  assert(!/IBM Plex Mono/i.test(src), `${file} must not reference IBM Plex Mono`);
  if (file.endsWith('.css')) assert(!/--mono\b|--font-mono\b/i.test(src), `${file} must not define monospace font variables`);
}
console.log('Verified',model.goals.length,'milestones and',full.nodes.length,'work breakdown nodes.');
