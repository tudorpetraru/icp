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
