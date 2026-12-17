# Integrated Civilizational Plan

Explore the live interactive maps at **[tudorpetraru.github.io/icp](https://tudorpetraru.github.io/icp/index.html)**.

The plan explores five questions through paired views. A **dependency map** shows what a milestone relies on and what it could enable. Its **goal tree** breaks the same milestone into sub-goals, completion tests and actions.

Open [the guide](./guide.html) or choose a starting point below. All eleven interactive views work directly from the project folder in a browser with JavaScript enabled.

| Question | Dependency map | Goal tree | Work breakdown |
| --- | --- | --- | --- |
| What could aligned superintelligence accelerate, and what would still take time? | [Civilizational plan](./index.html) | [Civilizational goals](./icp_goal_tree.html) | [Work](./work-breakdown.html#icp) |
| What must a settlement sustain if supplies stop? | [Multiplanetary society](./multiplanetary_society_diagram.html) | [Settlement goals](./icp_goal_tree_multiplanetary.html) | [Work](./work-breakdown.html#space) |
| Which signals should prompt a policy change? | [AGI transition](./agi_transition_map.html) | [Policy goals](./icp_goal_tree_agi_transition.html) | [Work](./work-breakdown.html#agi) |
| Who controls advanced AI under different scenarios? | [Superintelligence pathways](./superintelligence_pathways_map.html) | [Control and governance goals](./icp_goal_tree_superintelligence.html) | [Work](./work-breakdown.html#asi) |
| What would it take to keep gaining healthy years? | [Longevity](./longevity_immortality_blueprint.html) | [Longevity goals](./icp_goal_tree_longevity.html) | [Work](./work-breakdown.html#longevity) |

## Work breakdown

[Explore all 219 milestones across all five scenarios](./work-breakdown.html#all) or open the work breakdown from any map or tree. Select a diamond to inspect actions, work packages, completion tests and direct links. Hovering gently flexes nearby connections and settles cleanly on leave; drag nodes to rearrange the network. The layout carries no schedule or duration information. The **Show** menu expands the network through work packages or individual actions.

## Why use a dependency map?

Rockwell’s 1987 *Integrated Space Plan* traced how one space capability could enable another. This project applies that idea to the wider question of what advanced intelligence could accelerate. It separates the search for a design from the time needed to build, test and govern it.

A useful example is [fusion power](./index.html#FUS). A successful electricity pilot might help propulsion research, but a flight system still needs to manage heat, mass and reliability. Room-temperature superconductivity is one possible enabling technology. The map also allows work on fusion with cooled magnets. Compare the direct and full traces with speculative links on and off to see which conclusions depend on that assumption.

## Read a scenario

Each topic has its own assumptions. The civilizational plan assumes aligned superintelligence in 2027. The pathways map compares several possible futures. **Dates are illustrative.** Columns group years to make crowded periods readable. Read the year on each node to compare dates. Some sub-goals extend beyond the initial milestone.

For example, the [lunar industry pilot](./index.html#LUNA) asks whether a useful material can be produced locally. A [continuous lunar base](./multiplanetary_society_diagram.html#MOONT2) must also keep residents safe through supply interruptions. Links under **Related scenarios** connect these questions without making one a prerequisite for the other.

## Trace a dependency

- Use the **Start here** cards in the right sidebar or the **Try tracing** strip at the bottom of the map for one-click starter traces, or press `/` to search in the left **Filters** sidebar.
- Select a node for its description, links, and work packages in the right **Details** sidebar. **Direct only** shows its immediate neighbors. **Full trace** follows visible dependencies upstream in amber and downstream in cyan.
- Thick lines show strong dependencies. Thin lines show partial support or alternative routes. Dashed feedback links show influence that can run back to an earlier milestone. The trace excludes feedback and red **Risk links** from the dependency chain.
- Unchecked **Layers** (or **Scenarios** in Work breakdown) stay visible as muted grayed-out nodes and links to preserve context; click **Show all** to restore them.
- **Readiness** (`Start-now only`, covering 321 actions that can begin in 2026 without waiting for ASI) and **Action types** (`R` research, `E` engineering, `P` policy, `F` finance, `M` measurement) have separate checkboxes with live counts.
- **Links** toggles control **Speculative links** (visible by default in the longevity scenario) and **Risk links**. Pulsing rings mark ongoing work; dashed outer rings mark irreducible sinks or veto gates.
- Drag the canvas to pan, scroll to zoom, or drag individual nodes. **Fit** frames the visible nodes. **Reset** restores the map and filters. Press `Esc` or select empty space to clear the trace.

## Inspect the work

Use the top view switcher to open **Goal tree** or **Work breakdown** while keeping your current scenario and selected milestone. Select a goal to read its sub-goals, the **Done when** tests and the actions behind each test in the right sidebar. Select it again to fold the branch.

On the Goal tree, use **Prev** and **Next** to step through search matches, **Expand all** to open matching branches, **Collapse** to return to the goal level, and **Fit** for an overview.

## Weakest-gate & Program-of-Record inversion

Every milestone across all five maps is scored in `data/*.js` with a 2026 generalized **Readiness Level (`rl` 1–9)** (where `9` means closed and resilient under disruption) and **Resourcing (`effort` 0–3)**, evaluated by `gate-model.js`:

- **Effective RL** propagates through strong prerequisites (`AND` min) and alternative routes (`OR` max via `orGroups`), surfacing exact upstream `blockingLimiters` and `closureDebt` on every milestone card.
- **Starved veto gates** (`rl <= 3`, `effort <= 1` gating downstream milestones or sinks) and **Over-resourced upstreams** (`effort = 3` feeding starved downstream gates) highlight the Program-of-Record inversion.
- Toggle **Weakest-gate lens** on any dependency map to view `Effective RL` directly on node discs and highlight starved gates and upstream limiters.

## Challenge the plan & contribute

Every milestone's right-hand Details sidebar includes a **Challenge this node on GitHub ↗** button that pre-fills an issue linked to that exact milestone (`[scenario.ID]`). Contributions disputing dependencies, completion tests, dates, start-now flags, or proposing primary sources are welcome.

## Maintain the project

Each file in `data/` supplies all three views of one topic. `catalog.js` lists the pages, starter traces, and cross-topic references. `gate-model.js` computes weakest-gate and inversion metrics. The shared shell and renderers are `shell.js`/`shell.css`, `diagram.js`, `goal-tree.js`, and `work-breakdown.js` (with `work-model.js`), with corresponding stylesheets. The project includes D3 locally in `vendor/`.

Run `node tests/validate.cjs` to check page bindings, goal IDs, dates, graph connectivity, forward dependency cycles, starter traces, meta tags, and action structure. Feedback links are checked separately from forward dependencies.
