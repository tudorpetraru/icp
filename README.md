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

- Search by name or year, or press `/` to focus the map search. Select a node for its description and links. **Direct only** shows its immediate neighbors. **Full trace** follows visible dependencies upstream in amber and downstream in cyan.
- Thick lines show strong dependencies. Thin lines show partial support or alternative routes. Dashed feedback links show influence that can run back to an earlier milestone. The trace excludes feedback and red **Risk links** from the dependency chain.
- Use **Layers** to show or hide groups. Use **Speculative links** to see lower-confidence connections. These are visible by default in the longevity scenario. A node may appear isolated when these links are hidden. Pulsing rings mark ongoing work. The node details explain special dashed rings.
- Drag the canvas to pan, scroll to zoom, or drag individual nodes. **Fit** frames the visible nodes. **Reset** restores the map. Press `Esc` or select empty space to clear the trace.

## Inspect the work

Open **Goal tree** from a selected milestone. Select a goal to read its sub-goals, the **Done when** tests and the actions behind each test. Select it again to fold the branch. Use the panel link to return to the corresponding map node.

Search the tree, use **Previous** and **Next** to step through matches, or filter by action type. **R** covers research, **E** engineering, **P** policy, **F** finance and **M** measurement. **Start-now only** keeps actions that can begin under the scenario’s 2026 assumptions. Some are preliminary research on uncertain ideas.

**Expand all** opens every matching branch. **Collapse** returns to the goal level. **Fit** shows an overview. On smaller screens, **Details** takes you to the panel below the diagram.

## Maintain the project

Each file in `data/` supplies all three views of one topic. `catalog.js` lists the pages and cross-topic references. The shared renderers are `diagram.js` and `goal-tree.js`, with corresponding stylesheets. The project includes D3 locally in `vendor/`.

Run `node tests/validate.cjs` to check page bindings, goal IDs, dates, graph connectivity, forward dependency cycles and action structure. Feedback links are checked separately from forward dependencies. For an interaction check, follow a map node into its tree, filter actions and return to the same node.
