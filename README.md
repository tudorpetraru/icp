# Integrated Civilizational Plan

The plan explores five questions through paired views. A **dependency map** shows what a milestone relies on and what it could enable. Its **goal tree** breaks the same milestone into sub-goals, completion tests and actions.

Open [the guide](./guide.html) or choose a starting point below. All eleven views work directly from the project folder in a browser with JavaScript enabled.

| Question | Dependency map | Goal tree |
| --- | --- | --- |
| What could aligned superintelligence accelerate, and what would still take time? | [Civilizational plan](./index.html) | [Civilizational goals](./icp_goal_tree.html) |
| What must a settlement sustain if supplies stop? | [Multiplanetary society](./multiplanetary_society_diagram.html) | [Settlement goals](./icp_goal_tree_multiplanetary.html) |
| Which signals should prompt a policy change? | [AGI transition](./agi_transition_map.html) | [Policy goals](./icp_goal_tree_agi_transition.html) |
| Who controls advanced AI under different scenarios? | [Superintelligence pathways](./superintelligence_pathways_map.html) | [Control and governance goals](./icp_goal_tree_superintelligence.html) |
| What would it take to keep gaining healthy years? | [Longevity](./longevity_immortality_blueprint.html) | [Longevity goals](./icp_goal_tree_longevity.html) |

## Work breakdown

[Explore all milestones](./work-breakdown.html) or open the work breakdown from a map or tree. Select a diamond to inspect actions, work packages, completion tests and direct links. Drag nodes to rearrange the network. The layout carries no schedule or duration information. The Show menu expands the network through packages or individual actions.

## Why use a dependency map?

Rockwell’s 1987 *Integrated Space Plan* traced how one space capability could enable another. This project applies that idea to the wider question of what advanced intelligence could accelerate. It separates the search for a design from the time needed to build, test and govern it.

A useful example is [fusion power](./index.html#FUS). A successful electricity pilot might help propulsion research, but a flight system still needs to manage heat, mass and reliability. Room-temperature superconductivity is one possible enabling technology. The map also allows work on fusion with cooled magnets. Compare the direct and full traces with speculative links on and off to see which conclusions depend on that assumption.

## Read a scenario

Each topic has its own assumptions. The civilizational plan assumes aligned superintelligence in 2027. The pathways map compares several possible futures. **Dates are illustrative.** Columns group years to make crowded periods readable. Read the year on each node to compare dates. Some sub-goals extend beyond the initial milestone.

For example, the [lunar industry pilot](./index.html#LUNA) asks whether a useful material can be produced locally. A [continuous lunar base](./multiplanetary_society_diagram.html#MOONT2) must also keep residents safe through supply interruptions. Links under **Related maps** connect these questions without making one a prerequisite for the other.

## Trace a dependency

- Search in the left **Filters** sidebar or press `/` to filter milestones, years, and actions. Select a node for its description, links, and work packages in the right **Details** sidebar. **Direct only** shows its immediate neighbors. **Full trace** follows visible dependencies upstream in amber and downstream in cyan.
- Thick lines show strong dependencies. Thin lines show partial support or alternative routes. Dashed feedback links show influence that can run back to an earlier milestone. The trace excludes feedback and red **Risk links** from the dependency chain.
- Use **Layers**, **Work** (`Start-now only` and `R`/`E`/`P`/`F`/`M`), and **Speculative links** in the left sidebar across all views. Speculative links are visible by default in the longevity scenario. A node may appear isolated when these links are hidden. Pulsing rings mark ongoing work. The node details explain special dashed rings.
- Drag the canvas to pan, scroll to zoom, or drag individual nodes. **Fit** frames the visible nodes. **Reset** restores the map and filters. Press `Esc` or select empty space to clear the trace.

## Inspect the work

Use the top view switcher to open **Goal tree** or **Work breakdown** while keeping your current scenario and selected milestone. Select a goal to read its sub-goals, the **Done when** tests and the actions behind each test in the right sidebar. Select it again to fold the branch.

Filter by search, layers, action type (**R** research, **E** engineering, **P** policy, **F** finance, **M** measurement), or **Start-now only** (actions that can begin under the scenario’s 2026 assumptions). On the Goal tree, use **Prev** and **Next** to step through search matches, **Expand all** to open matching branches, **Collapse** to return to the goal level, and **Fit** for an overview.

## Maintain the project

Each file in `data/` supplies all three views of one topic. `catalog.js` lists the pages and cross-topic references. The shared shell and renderers are `shell.js`/`shell.css`, `diagram.js`, `goal-tree.js`, and `work-breakdown.js` (with `work-model.js`), with corresponding stylesheets. The project includes D3 locally in `vendor/`.

Run `node tests/validate.cjs` to check page bindings, goal IDs, dates, graph connectivity, forward dependency cycles and action structure. Feedback links are checked separately from forward dependencies. For an interaction check, follow a map node into its tree, filter actions and return to the same node.
