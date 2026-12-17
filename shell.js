// Shared UI shell helpers across Dependency Map, Goal Tree, and Work Breakdown.
// Keep top-level scope side-effect-free so Node validation scripts can load it without a DOM.
const REPO_URL = 'https://github.com/tudorpetraru/icp';
const SITE_URL = 'https://tudorpetraru.github.io/icp/';
const SHELL_FONT = '"Space Grotesk", "Helvetica Neue", Arial, sans-serif';
const SHELL_KINDS = {
  R: 'Research',
  E: 'Engineering',
  P: 'Policy',
  F: 'Finance',
  M: 'Measurement'
};
const SCENARIO_COLORS = {
  icp: '#167878',
  space: '#7360c4',
  agi: '#be6525',
  asi: '#346ca7',
  longevity: '#bd4d65'
};

function shellEsc(s) {
  return String(s).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  }[c]));
}

function viewTargetsFor(key) {
  const entry = MAPS.find(m => m.key === key) || MAPS[0];
  return {
    map: entry.diagram,
    tree: entry.file,
    work: workURL(key === 'all' ? 'all' : entry.key)
  };
}

function renderTopNav(navEl, cfg) {
  const tabs = MAPS.map(m => {
    const active = cfg.currentKey === m.key;
    const style = `--tab-color:${SCENARIO_COLORS[m.key] || '#19202c'}`;
    if (cfg.onScopeChange) {
      return `<button type="button" class="tab" data-scope="${m.key}" style="${style}" aria-pressed="${active}">${shellEsc(m.name)}</button>`;
    }
    const href = cfg.view === 'tree' ? m.file : m.diagram;
    return `<a class="tab" href="${href}" style="${style}"${active ? ' aria-current="page"' : ''}>${shellEsc(m.name)}</a>`;
  });

  if (cfg.includeAll) {
    const active = cfg.currentKey === 'all';
    if (cfg.onScopeChange) {
      tabs.push(`<button type="button" class="tab" data-scope="all" style="--tab-color:#19202c" aria-pressed="${active}">All</button>`);
    } else {
      tabs.push(`<a class="tab" href="work-breakdown.html#all"${active ? ' aria-current="page"' : ''}>All</a>`);
    }
  }

  const selectItems = MAPS.map(m => ({ key: m.key, name: m.name, href: cfg.view === 'tree' ? m.file : m.diagram }));
  if (cfg.includeAll) selectItems.push({ key: 'all', name: 'All scenarios', href: 'work-breakdown.html#all' });

  const selectHtml = selectItems.map(item =>
    `<option value="${cfg.onScopeChange ? item.key : item.href}"${cfg.currentKey === item.key ? ' selected' : ''}>${shellEsc(item.name)}</option>`
  ).join('');

  const defaults = viewTargetsFor(cfg.currentKey);
  const mapHref = cfg.mapHref || defaults.map;
  const treeHref = cfg.treeHref || defaults.tree;
  const workHref = cfg.workHref || defaults.work;

  const guideEl = cfg.guideModalId
    ? `<button type="button" id="guidebtn" class="guide-btn" aria-haspopup="dialog">Guide</button>`
    : `<a class="guide-btn" href="${shellEsc(cfg.guideHref || 'guide.html')}">Guide</a>`;

  const githubEl = `<a class="guide-btn github-btn" href="${REPO_URL}" target="_blank" rel="noopener noreferrer" aria-label="View source on GitHub">
    <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/>
    </svg>
    <span>GitHub</span>
  </a>`;

  navEl.innerHTML = `
    <a class="brand" href="index.html" aria-label="ICP overview">
      <svg width="24" height="24" viewBox="0 0 26 26" aria-hidden="true">
        <path d="M5 6L20 13L5 20Z" fill="none" stroke="#435265" stroke-width="1.5"/>
        <circle cx="5" cy="6" r="4" fill="#418898"/>
        <circle cx="5" cy="20" r="4" fill="#cd782d"/>
        <circle cx="20" cy="13" r="5" fill="#222c3b"/>
      </svg>
      <span>ICP</span>
    </a>
    <div class="scenario-tabs">${tabs.join('')}</div>
    <select class="scenario-select" aria-label="Choose a scenario">${selectHtml}</select>
    <div class="view-switch" role="group" aria-label="Views">
      <a id="navViewMap" href="${shellEsc(mapHref)}"${cfg.view === 'map' ? ' aria-current="page"' : ''}>Dependency map</a>
      <a id="navViewTree" href="${shellEsc(treeHref)}"${cfg.view === 'tree' ? ' aria-current="page"' : ''}>Goal tree</a>
      <a id="navViewWork" href="${shellEsc(workHref)}"${cfg.view === 'work' ? ' aria-current="page"' : ''}>Work breakdown</a>
    </div>
    <div class="nav-actions">${guideEl}${githubEl}</div>`;

  const sel = navEl.querySelector('.scenario-select');
  if (cfg.onScopeChange) {
    navEl.querySelector('.scenario-tabs').addEventListener('click', e => {
      const btn = e.target.closest('button[data-scope]');
      if (btn) cfg.onScopeChange(btn.dataset.scope);
    });
    sel.addEventListener('change', e => cfg.onScopeChange(e.target.value));
  } else {
    sel.addEventListener('change', e => location.assign(e.target.value));
  }

  if (cfg.guideModalId) {
    const btn = navEl.querySelector('#guidebtn');
    if (btn) btn.onclick = () => document.getElementById(cfg.guideModalId).showModal();
  }
}

function updateTopNavScope(navEl, key) {
  for (const btn of navEl.querySelectorAll('.scenario-tabs button[data-scope]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.scope === key));
  }
  const sel = navEl.querySelector('.scenario-select');
  if (sel) sel.value = key;
}

function updateViewLinks({ mapHref, treeHref, workHref }) {
  const m = document.getElementById('navViewMap');
  const t = document.getElementById('navViewTree');
  const w = document.getElementById('navViewWork');
  if (m && mapHref) m.href = mapHref;
  if (t && treeHref) t.href = treeHref;
  if (w && workHref) w.href = workHref;
}

function initFilterShell(container, placeholder) {
  container.innerHTML = `
    <div class="filter-head">
      <h3>Filters</h3>
      <button type="button" id="filterReset">Reset</button>
    </div>
    <input type="search" id="filterSearch" class="filter-search" autocomplete="off" placeholder="${shellEsc(placeholder)}" aria-label="${shellEsc(placeholder)}">
    <div id="filterStatus" class="filter-status" role="status"></div>
    <div id="filterBody"></div>`;
  return {
    reset: container.querySelector('#filterReset'),
    search: container.querySelector('#filterSearch'),
    status: container.querySelector('#filterStatus'),
    body: container.querySelector('#filterBody')
  };
}

function renderLayerSection(title, items, hiddenSet, shape = 'dot') {
  const marker = shape === 'diamond' ? 'diamond' : 'dot';
  return `<section class="filter-section">
    <div class="section-head">
      <h3>${shellEsc(title)}</h3>
      <button type="button" data-action="show-all"${hiddenSet.size === 0 ? ' disabled' : ''}>Show all</button>
    </div>
    <div class="check-list">${items.map(item => {
      const checked = !hiddenSet.has(item.key);
      return `<label class="check-row check-layer${checked ? '' : ' unchecked'}">
        <input type="checkbox" data-group="${shellEsc(item.key)}" ${checked ? 'checked' : ''}>
        <span class="${marker}" style="--color:${item.color}"></span>
        <span class="check-label">${shellEsc(item.name)}</span>
        <span class="count">${item.count}</span>
      </label>`;
    }).join('')}</div>
  </section>`;
}

function renderWorkFilters(nowOnly, nowCount, kindOn, kindCounts) {
  const allOn = Object.keys(SHELL_KINDS).every(k => kindOn.has(k));
  return `<section class="filter-section">
    <h3>Readiness</h3>
    <label class="check-row check-counted">
      <input type="checkbox" id="filterNow" ${nowOnly ? 'checked' : ''}>
      <span>Start-now only</span>
      <span class="count">${nowCount}</span>
    </label>
  </section>
  <section class="filter-section">
    <div class="section-head">
      <h3>Action types</h3>
      <button type="button" data-action="all-kinds"${allOn ? ' disabled' : ''}>Show all</button>
    </div>
    <div class="check-list">${Object.entries(SHELL_KINDS).map(([k, label]) => {
      const checked = kindOn.has(k);
      return `<label class="check-row check-kind${checked ? '' : ' unchecked'}">
        <input type="checkbox" data-kind="${k}" ${checked ? 'checked' : ''}>
        <span class="k-badge">${k}</span>
        <span class="check-label">${shellEsc(label)}</span>
        <span class="count">${kindCounts[k] || 0}</span>
      </label>`;
    }).join('')}</div>
  </section>`;
}

function renderMetaPills(pills) {
  return `<div class="meta-pills">${pills.map(p =>
    `<span class="pill${p.cls ? ' ' + p.cls : ''}">${shellEsc(p.text)}</span>`
  ).join('')}</div>`;
}

function renderRelSection(title, rows, dirClass) {
  if (!rows.length) return '';
  const headingClass = dirClass ? ` class="${dirClass}"` : '';
  return `<section class="insp-section">
    <h3${headingClass}>${shellEsc(title)} · ${rows.length}</h3>
    <div>${rows.map(r => {
      const attrs = r.href
        ? `href="${shellEsc(r.href)}"`
        : `type="button" data-go="${shellEsc(r.id)}"`;
      const tag = r.href ? 'a' : 'button';
      return `<${tag} class="rel-row${dirClass ? ' ' + dirClass : ''}${r.cls ? ' ' + r.cls : ''}" ${attrs}>
        <span class="rel-arrow">${shellEsc(r.arrow || '→')}</span>
        <strong>${shellEsc(r.name)}</strong>
        <span class="year">${shellEsc(r.year != null ? String(r.year) : '')}</span>
        ${r.info ? `<small>${shellEsc(r.info)}</small>` : ''}
      </${tag}>`;
    }).join('')}</div>
  </section>`;
}

function renderPackageCards(packages, opts = {}) {
  return packages.map(p => {
    const activePkg = opts.activePkgId === p.id || p.actions.some(a => a.id === opts.activeActId);
    const pkgTag = opts.pkgNavigable ? 'button' : 'div';
    const pkgAttrs = opts.pkgNavigable
      ? `type="button" class="pkg-head" data-go="${shellEsc(p.navId || p.id)}" aria-pressed="${activePkg}"`
      : `class="pkg-head"`;
    const actsHtml = p.actions.map(a => {
      const activeAct = opts.activeActId === a.id;
      const actTag = opts.actNavigable ? 'button' : 'div';
      const actAttrs = opts.actNavigable
        ? `type="button" class="pkg-act${activeAct ? ' active' : ''}" data-go="${shellEsc(a.navId || a.id)}" aria-pressed="${activeAct}"`
        : `class="pkg-act"`;
      const meta = [a.code, SHELL_KINDS[a.kind] || a.discipline, a.now ? 'Start now' : 'Later']
        .filter(Boolean).join(' · ');
      return `<${actTag} ${actAttrs}>
        <span class="pkg-act-meta${a.now ? ' ready' : ''}"><span class="now-dot${a.now ? ' on' : ''}"></span>${shellEsc(meta)}</span>
        <span>${shellEsc(a.name)}</span>
      </${actTag}>`;
    }).join('');

    return `<section class="pkg-card${activePkg ? ' active' : ''}">
      <${pkgTag} ${pkgAttrs}><span>${shellEsc(p.name)}</span>${p.code ? `<span class="pkg-code">${shellEsc(p.code)}</span>` : ''}</${pkgTag}>
      <p class="pkg-done"><b>Done when</b> ${shellEsc(p.done)}</p>
      ${actsHtml}
    </section>`;
  }).join('');
}

function challengeIssueURL({ scenarioKey, scenarioName, nodeId, nodeName, year, page, hash }) {
  const title = `[${scenarioKey}.${nodeId}] ${nodeName}: challenge / source`;
  const liveUrl = `${SITE_URL}${page}#${encodeURIComponent(hash || nodeId)}`;
  const body = [
    `**Scenario:** ${scenarioName} (\`${scenarioKey}\`)`,
    `**Milestone:** ${nodeName} (\`${nodeId}\`, scenario year ${year})`,
    `**Direct link:** ${liveUrl}`,
    '',
    '### What should change?',
    '- [ ] Wrong or missing dependency link',
    '- [ ] Unrealistic or incomplete completion test',
    '- [ ] Missing or stronger primary source / empirical evidence',
    '- [ ] Year or start-now (2026) classification',
    '',
    '### Details & citations',
    'Describe the constraint, missing prerequisite, or reference:'
  ].join('\n');
  return `${REPO_URL}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

function renderChallengeBox(info) {
  const url = challengeIssueURL(info);
  return `<div class="challenge-box">
    <a class="button challenge-link" href="${shellEsc(url)}" target="_blank" rel="noopener noreferrer">Challenge this node on GitHub ↗</a>
    <span class="challenge-hint">Dispute a link, date, test, or suggest a source</span>
  </div>`;
}

function renderGateCard(metric, nodeLookup, opts = {}) {
  if (!metric || typeof RL_SCALE === 'undefined') return '';
  const meta = INVERSION_META[metric.inversion] || INVERSION_META.normal;
  const rlInfo = RL_SCALE[metric.rl] || { name: '' };
  const effInfo = RL_SCALE[metric.effectiveRL] || { name: '' };
  const effortInfo = EFFORT_SCALE[metric.effort] || { name: '' };
  const idPrefix = opts.idPrefix || '';

  const limiterBtns = metric.blockingLimiters.map(lid => {
    const ln = nodeLookup(lid);
    if (!ln) return '';
    return `<button type="button" class="gate-lim-btn" data-go="${shellEsc(idPrefix + lid)}">← ${shellEsc(ln.name)} <span>RL ${ln.rl}</span></button>`;
  }).filter(Boolean).join('');

  return `<section class="gate-card ${meta.cls}">
    <div class="gate-head">
      <span class="gate-kicker">Weakest-gate status</span>
      <span class="gate-badge ${meta.cls}">${shellEsc(meta.label)}</span>
    </div>
    <div class="gate-grid">
      <div class="gate-cell">
        <span class="gate-lbl">Local readiness</span>
        <strong>RL ${metric.rl}/9 · ${shellEsc(rlInfo.name)}</strong>
      </div>
      <div class="gate-cell">
        <span class="gate-lbl">Effective gate</span>
        <strong>RL ${metric.effectiveRL}/9 · ${metric.closureDebt > 0 ? `Capped −${metric.closureDebt}` : shellEsc(effInfo.name)}</strong>
      </div>
      <div class="gate-cell">
        <span class="gate-lbl">2026 resourcing</span>
        <strong>${shellEsc(effortInfo.name)} (${metric.effort}/3)</strong>
      </div>
      <div class="gate-cell">
        <span class="gate-lbl">Downstream reach</span>
        <strong>${metric.vetoReach} gated · ${metric.sinkReach} ${metric.sinkReach === 1 ? 'sink' : 'sinks'}</strong>
      </div>
    </div>
    ${limiterBtns ? `<div class="gate-limiters"><span class="gate-lbl">Capped by</span><div class="gate-lim-list">${limiterBtns}</div></div>` : ''}
    ${metric.capsNodes.length ? `<p class="gate-foot">Currently caps <b>${metric.capsNodes.length}</b> downstream ${metric.capsNodes.length === 1 ? 'milestone' : 'milestones'}.</p>` : ''}
  </section>`;
}

function renderGateOverview(gateMetrics, nodeLookup, opts = {}) {
  if (!gateMetrics || typeof INVERSION_META === 'undefined') return '';
  const { starved, overresourced, summary } = gateMetrics;
  if (!starved.length && !overresourced.length) return '';

  const starvedHtml = starved.slice(0, 4).map(m => {
    const n = nodeLookup(m.id);
    if (!n) return '';
    const sub = [
      m.capsNodes.length ? `Caps ${m.capsNodes.length} downstream` : '',
      m.sinkReach ? `${m.sinkReach} ${m.sinkReach === 1 ? 'sink' : 'sinks'}` : ''
    ].filter(Boolean).join(' · ') || 'Veto gate';
    return `<button type="button" class="item-row gate-row" data-go="${shellEsc(m.id)}">
      <span class="dot" style="--color:${INVERSION_META.starved.color}"></span>
      <strong>${shellEsc(n.name)}</strong>
      <span class="year">RL ${m.effectiveRL} · E${m.effort}</span>
      <small>${shellEsc(sub)}</small>
    </button>`;
  }).join('');

  const overHtml = overresourced.slice(0, 3).map(m => {
    const n = nodeLookup(m.id);
    if (!n) return '';
    const sub = m.closureDebt > 0
      ? `Effective RL ${m.effectiveRL} (debt −${m.closureDebt})`
      : 'Feeds starved downstream gates';
    return `<button type="button" class="item-row gate-row" data-go="${shellEsc(m.id)}">
      <span class="dot" style="--color:${INVERSION_META.overresourced.color}"></span>
      <strong>${shellEsc(n.name)}</strong>
      <span class="year">RL ${m.rl} · E3</span>
      <small>${shellEsc(sub)}</small>
    </button>`;
  }).join('');

  const toggleBtn = opts.showToggle
    ? `<button type="button" class="gate-lens-btn" data-command="toggle-gate" aria-pressed="${Boolean(opts.gateMode)}">${opts.gateMode ? 'Exit Weakest-gate lens' : 'Show on map (Weakest-gate lens) →'}</button>`
    : '';

  return `<section class="insp-section">
    <h3>Weakest gates &amp; inversion</h3>
    <p class="note">Shows where heavy 2026 funding (amber) runs into starved bottlenecks (crimson). Avg RL ${summary.avgRL} → Effective ${summary.avgEffectiveRL} · ${summary.maintainPct}% maintained.</p>
    ${toggleBtn}
    ${starvedHtml ? `<div class="list-group">Starved bottlenecks · ${starved.length}</div><div>${starvedHtml}</div>` : ''}
    ${overHtml ? `<div class="list-group">Heavily funded upstreams · ${overresourced.length}</div><div>${overHtml}</div>` : ''}
  </section>`;
}
