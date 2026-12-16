// Stable addresses for the individual maps and trees.
const MAPS = [
  {
    "key": "icp",
    "diagram": "index.html",
    "name": "Civilizational Plan",
    "file": "icp_goal_tree.html"
  },
  {
    "key": "space",
    "diagram": "multiplanetary_society_diagram.html",
    "name": "Multiplanetary",
    "file": "icp_goal_tree_multiplanetary.html"
  },
  {
    "key": "agi",
    "diagram": "agi_transition_map.html",
    "name": "AGI transition",
    "file": "icp_goal_tree_agi_transition.html"
  },
  {
    "key": "asi",
    "diagram": "superintelligence_pathways_map.html",
    "name": "ASI pathways",
    "file": "icp_goal_tree_superintelligence.html"
  },
  {
    "key": "longevity",
    "diagram": "longevity_immortality_blueprint.html",
    "name": "Longevity",
    "file": "icp_goal_tree_longevity.html"
  }
];

// Cross-references between related questions. These are not prerequisite edges.
const RELATED = [
  ['icp.ASI','asi.ASI'], ['icp.ASI','asi.HANDOFF'], ['icp.ASI','agi.TRIGGERS'],
  ['icp.COMP','asi.CHIPS'], ['icp.COMP','agi.COMPUTE'], ['icp.GOV','agi.GOVCAP'],
  ['icp.EPIST','agi.PROVENANCE'], ['icp.WORK','agi.POSTWORK'], ['icp.MENT','agi.MEANING'],
  ['icp.ORB','space.LAUNCH'], ['icp.LUNA','space.MOONT2'], ['icp.MARS','space.MARST2'],
  ['icp.HAB','space.AGHAB'], ['icp.BACK','space.T5'], ['icp.ROB','space.ROBOT'],
  ['icp.LON','longevity.LEV'], ['icp.MED','longevity.TRIALS'], ['icp.NEU','longevity.BCI'],
  ['icp.DMIND','longevity.COPY'], ['icp.CONS','longevity.IDENTITY'],
  ['space.MED','longevity.PREV'], ['agi.ENTRY','asi.JUNIOR'], ['agi.UBI','asi.DIVIDEND'],
  ['agi.TREATY','asi.DEAL'], ['agi.SAFETY','asi.SAFETYCASE'], ['agi.VERIFY','asi.VERIFY']
];

const STARTER_TRACES = {
  icp: [
    { id: 'FUS', label: 'Fusion Power', desc: 'Trace upstream & downstream dependencies' },
    { id: 'GOV', label: 'Governance & Coordination', desc: 'An irreducible sink ASI cannot solve alone' },
    { filter: 'now', label: 'Start-now 2026 work', desc: 'Filter to actions that need no ASI' }
  ],
  space: [
    { id: 'MOONT2', label: 'Continuous Lunar Base', desc: 'T2 closure gates through a supply stop' },
    { id: 'T5', label: 'T5 Civilization', desc: 'Full multi-generation closure chain' },
    { filter: 'now', label: 'Start-now 2026 work', desc: 'Closure work that can start today' }
  ],
  agi: [
    { id: 'TRIGGERS', label: 'Decision Triggers', desc: 'Observable signals that shift policy' },
    { id: 'POSTWORK', label: 'Post-Work Social Contract', desc: 'Institutional chain for labor transition' },
    { filter: 'now', label: 'Start-now 2026 work', desc: 'No-regret policies ready in 2026' }
  ],
  asi: [
    { id: 'BRANCH', label: 'Control Branch Point', desc: 'Compare three governance pathways' },
    { id: 'RACE', label: 'Race or Slowdown?', desc: 'Trace both endings of AI 2027' },
    { filter: 'now', label: 'Start-now 2026 work', desc: 'Safety & verification work starting now' }
  ],
  longevity: [
    { id: 'LEV', label: 'Longevity Escape Velocity', desc: 'What repeated repair depends on' },
    { id: 'IDENTITY', label: 'Personal Continuity Contract', desc: 'Original brain vs. digital successor' },
    { filter: 'now', label: 'Start-now 2026 work', desc: 'Trials & research starting in 2026' }
  ]
};

// Classic scripts also work when the pages are opened directly from disk.
// Namespacing matters because different scenarios reuse goal IDs such as ASI.
const PLANS = new Map();
function registerPlan(plan) {
  const key = plan.MAP.key;
  if (PLANS.has(key)) throw new Error('Duplicate scenario ' + key);
  PLANS.set(key, plan);
}
function singlePlan() {
  if (PLANS.size !== 1) throw new Error('Expected one scenario');
  return PLANS.values().next().value;
}
function workURL(key, id) {
  return 'work-breakdown.html#' + key + (id ? '.' + encodeURIComponent(id) : '');
}
