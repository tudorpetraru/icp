// Shared UI shell helpers across Dependency Map, Goal Tree, and Work Breakdown.
// Keep top-level scope side-effect-free so Node validation scripts can load it without a DOM.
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
    ${guideEl}`;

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
