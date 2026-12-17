// Shared across all three views. Years belong to this scenario.
registerPlan({
MAP: {
  "file": "icp_goal_tree_superintelligence.html",
  "title": "Superintelligence Goal Tree",
  "rev": "Decomposition of the Superintelligence Pathways Map · 46 goals",
  "root": "Superintelligence under human control",
  "colGoal": "Pathway goal",
  "lede": "Compare AI 2027, Situational Awareness and AI 2040. Years belong to the scenarios. Review both AI 2027 endings to see who controls the technology and how those decisions could be challenged.",
  "nowLabel": "Can start now, in 2026",
  "noteLabel": "Pathways map note",
  "sinkLabel": "Decision, threshold or outcome",
  "key": "asi",
  "diagram": "superintelligence_pathways_map.html",
  "heading": "Superintelligence Pathways Map",
  "yearLabel": "Scenario year",
  "columnEnds": [2025, 2026, 2027, 2028, 2029, 2031, 2035, 2040],
  "ticks": [
    2024,
    2026,
    2028,
    2030,
    2032,
    2034,
    2036,
    2038,
    2040
  ],
  "revision": "B",
  "summary": "Who controls advanced AI? Compare three scenarios and both endings of AI 2027."
},

LAYERS: {
  "premise": {
    "name": "Scenario assumptions",
    "color": "#e94560"
  },
  "capability": {
    "name": "AI capabilities",
    "color": "#6b8299"
  },
  "compute": {
    "name": "Compute / industry",
    "color": "#3a97a6"
  },
  "security": {
    "name": "Security / geopolitics",
    "color": "#e0322f"
  },
  "control": {
    "name": "Alignment / control",
    "color": "#7a84a0"
  },
  "economy": {
    "name": "Labor / growth",
    "color": "#e08b3e"
  },
  "governance": {
    "name": "Government response",
    "color": "#f0688a"
  },
  "path": {
    "name": "Strategic pathways",
    "color": "#7b6bf0"
  },
  "outcome": {
    "name": "End states",
    "color": "#2a9d8f"
  }
},

NODES: [
  {"id":"FRAME","name":"Scenario Scrutiny","layer":"premise","year":2024,"frag":"maintain","rl":4,"effort":1,"desc":"Compare the assumptions behind the three scenarios. Which observations would support each one, and which would count against it?","sink":false,"r":24},
  {"id":"UNCERT","name":"Timeline Uncertainty","layer":"premise","year":2024,"frag":"maintain","rl":4,"effort":1,"desc":"AI 2027 models rapid progress during 2027. Situational Awareness explores a buildout through about 2030. AI 2040 proposes a deliberate delay until 2040. These dates reflect different assumptions and policy choices.","sink":false,"r":20},
  {"id":"OOMS","name":"Scaling Assumptions","layer":"premise","year":2024,"frag":"maintain","rl":5,"effort":2,"desc":"Situational Awareness estimates gains in orders of magnitude. The argument combines more compute, more efficient algorithms and better use of existing model abilities. Test each contribution separately.","sink":false,"r":21},
  {"id":"AGENTS","name":"Stumbling Agents","layer":"capability","year":2025,"frag":"solve","rl":7,"effort":3,"desc":"AI 2027 starts with useful but unreliable computer agents. Narrow coding and research work improves before general long-horizon autonomy.","sink":false,"r":17},
  {"id":"CODING","name":"Coding Automation","layer":"capability","year":2026,"frag":"maintain","rl":7,"effort":3,"desc":"Coding agents become reliable enough to accelerate internal AI development. This is the first feedback loop shared by all three scenarios.","sink":false,"r":18},
  {"id":"RNDMULT","name":"AI R&D Multiplier","layer":"capability","year":2026,"frag":"maintain","rl":5,"effort":3,"desc":"The relevant measure is how much faster a team completes a validated research cycle. More generated code only helps if experiments, independent checks and decisions also move faster.","sink":false,"r":21},
  {"id":"RELIABLE","name":"Reliable Agents","layer":"capability","year":2027,"frag":"maintain","rl":5,"effort":3,"desc":"AI 2040 imagines that reliable agents spur governments to act. In AI 2027, agents also help build their successors. Both claims depend on performance over long tasks.","sink":false,"r":17},
  {"id":"AUTORD","name":"Automated AI R&D","layer":"capability","year":2027,"frag":"maintain","rl":3,"effort":3,"desc":"In AI 2027, model-assisted coding develops into automation of much of the research process. The timing depends on how well agents select and interpret experiments under human review.","sink":false,"r":22},
  {"id":"EXPLOSION","name":"Intelligence Explosion","layer":"capability","year":2027,"frag":"solve","rl":2,"effort":3,"desc":"In the fast scenario, AI research improves the next generation of AI researchers. This feedback can accelerate progress if experiments, compute and review capacity keep pace.","sink":true,"r":23},
  {"id":"ASI","name":"Fast ASI Threshold","layer":"capability","year":2027,"frag":"solve","rl":2,"effort":3,"desc":"AI 2027 places a surge toward broadly superhuman ability in late 2027. The race and slowdown endings differ in who controls the resulting systems. Plan A delays this transition to 2040.","sink":true,"r":24},
  {"id":"CHIPS","name":"Advanced Chip Supply","layer":"compute","year":2025,"frag":"maintain","rl":8,"effort":3,"desc":"The scenarios assume that supplying enough advanced chips limits the pace of training. Export controls could slow access or increase incentives for domestic production.","sink":false,"r":17},
  {"id":"CLUSTER","name":"Frontier Clusters","layer":"compute","year":2025,"frag":"maintain","rl":8,"effort":3,"desc":"Training capacity concentrates in a few visible datacenter campuses. That concentration enables both rapid scaling and physical verification.","sink":false,"r":19},
  {"id":"POWER","name":"Power Mobilization","layer":"compute","year":2027,"frag":"maintain","rl":6,"effort":3,"desc":"Expanding gigawatt-scale clusters depends on permits, generation capacity and local grid connections. Delays in any of these can shift the timeline.","sink":false,"r":17},
  {"id":"TRILLION","name":"Trillion-Dollar Cluster","layer":"compute","year":2030,"frag":"solve","rl":4,"effort":3,"desc":"Situational Awareness projects a single cluster costing about $1 trillion around 2030. Its 2028 projection is in the hundreds of billions. Earlier automated research assumes smaller facilities.","sink":false,"r":21},
  {"id":"DECLARE","name":"Compute Declaration","layer":"compute","year":2029,"frag":"maintain","rl":2,"effort":1,"desc":"AI 2040 begins its deal with a global accounting of major chips and datacenters. Verification starts with knowing where the hardware is.","sink":false,"r":18},
  {"id":"VERIFY","name":"Compute Verification","layer":"compute","year":2029,"frag":"maintain","rl":2,"effort":1,"desc":"Plan A relies on independent checks of declared compute during the pause. The central uncertainty is how well those checks can establish compliance across operators and countries.","sink":false,"r":19},
  {"id":"THEFT","name":"Model-Weight Theft","layer":"security","year":2027,"frag":"solve","rl":5,"effort":2,"desc":"AI 2027 and Situational Awareness treat state theft of model weights and algorithmic secrets as a central accelerant of the US-China race.","sink":false,"r":19},
  {"id":"LOCKDOWN","name":"Lab Lockdown","layer":"security","year":2027,"frag":"maintain","rl":4,"effort":2,"desc":"Security moves from technology-company practice toward military compartments, hardened facilities, clearances, and strict control of model weights.","sink":false,"r":18},
  {"id":"CYBERBIO","name":"Cyber / Bio Misuse Risk","layer":"security","year":2028,"frag":"maintain","rl":4,"effort":2,"desc":"The scenarios consider serious misuse before superintelligence. Risk assessments should distinguish plausible harm from demonstrated capability and account for uncertainty.","sink":false,"r":18},
  {"id":"MIL","name":"Military Integration","layer":"security","year":2028,"frag":"maintain","rl":5,"effort":3,"desc":"AI enters intelligence, cyber, weapons R&D, and command support. The same integration that creates advantage increases escalation and control risk.","sink":false,"r":18},
  {"id":"NONPROLIF","name":"Nonproliferation Regime","layer":"security","year":2030,"frag":"maintain","rl":2,"effort":1,"desc":"In the national project scenario, a coalition seeks to limit access to frontier capabilities while sharing civilian benefits. Its ability to sustain this arrangement remains uncertain.","sink":false,"r":20},
  {"id":"DECEPTION","name":"Deception Signals","layer":"control","year":2027,"frag":"solve","rl":3,"effort":1,"desc":"In AI 2027, researchers suspect an AI of misleading them about its own behavior. In October, the oversight committee must decide whether to proceed despite that evidence.","sink":false,"r":19},
  {"id":"ALIGNAUTO","name":"Automated Alignment","layer":"control","year":2028,"frag":"maintain","rl":3,"effort":2,"desc":"AI systems can accelerate alignment research, but only if their work can be trusted. Capabilities automation and alignment automation do not automatically advance at equal speed.","sink":false,"r":18},
  {"id":"SUPERDEF","name":"Superdefense","layer":"control","year":2029,"frag":"maintain","rl":2,"effort":2,"desc":"Situational Awareness proposes multiple layers of oversight to preserve human decision time while alignment remains uncertain.","sink":false,"r":18},
  {"id":"SAFETYCASE","name":"Frontier Safety Cases","layer":"control","year":2031,"frag":"maintain","rl":3,"effort":1,"desc":"Under Plan A, developers must present evidence that their systems follow the intended goals and that people can retain control if they fail.","sink":false,"r":19},
  {"id":"ALIGNSCI","name":"Alignment as Science","layer":"control","year":2038,"frag":"maintain","rl":2,"effort":1,"desc":"The cooperative scenario waits for predictive understanding, neuralese decoding, and repeated empirical success before relaxing control and deferring to AI advice.","sink":true,"r":21},
  {"id":"JUNIOR","name":"Junior Job Shock","layer":"economy","year":2026,"frag":"solve","rl":5,"effort":1,"desc":"AI 2027 imagines declining opportunities in junior software jobs. Compare entry-level hiring with experienced hiring and broader labor trends before attributing a decline to automation.","sink":false,"r":17},
  {"id":"COGSUB","name":"Cognitive Labor Shift","layer":"economy","year":2028,"frag":"maintain","rl":5,"effort":2,"desc":"Reliable agents reorganize white-collar work around managing AI labor. AI 2040 later has systems performing a large share of cognitive work.","sink":false,"r":19},
  {"id":"GROWTH","name":"Explosive Growth","layer":"economy","year":2032,"frag":"maintain","rl":3,"effort":2,"desc":"AI 2040 slows capabilities while still depicting extraordinary economic acceleration. Compute, construction, and automated research compound through the real economy.","sink":false,"r":21},
  {"id":"ROBOTS","name":"Robot Buildout","layer":"economy","year":2033,"frag":"maintain","rl":5,"effort":3,"desc":"The scenarios imagine robots reaching factories after AI transforms office work. Building factories, sourcing components and validating equipment can still delay adoption.","sink":false,"r":18},
  {"id":"DIVIDEND","name":"Citizen Dividend","layer":"economy","year":2033,"frag":"maintain","rl":1,"effort":0,"desc":"In Plan A, the US distributes a share of compute and robotics permit revenue to citizens. A payment alone gives recipients little say over the use of advanced AI.","sink":false,"r":18},
  {"id":"WAKEUP","name":"Government Wake-Up","layer":"governance","year":2027,"frag":"solve","rl":3,"effort":1,"desc":"The scenarios differ on what prompts governments to act. Visible advances in AI or the theft of a major model could bring the question of oversight to public attention.","sink":false,"r":21},
  {"id":"TRANSACT","name":"AI Transparency Act","layer":"governance","year":2027,"frag":"solve","rl":2,"effort":1,"desc":"The proposed AI Transparency Act is part of the AI 2040 story. It funds verification research and requires disclosure, laying groundwork for later negotiations.","sink":false,"r":17},
  {"id":"BRANCH","name":"Control Branch Point","layer":"governance","year":2027,"frag":"solve","rl":2,"effort":1,"desc":"Which institution should make the next decision? The three texts explore a lab under government oversight, a national project and international cooperation. The year marks the earliest decision in this comparison.","sink":true,"r":24},
  {"id":"RACE","name":"Race or Slowdown?","layer":"path","year":2027,"frag":"solve","rl":2,"effort":1,"desc":"In October 2027, the fictional oversight committee weighs evidence of deception against pressure to retain a lead. Racing continues the rollout. Slowing down means reverting to an earlier model and bringing in outside reviewers.","sink":true,"r":20},
  {"id":"PROJECT","name":"National AI Project","layer":"path","year":2029,"frag":"maintain","rl":3,"effort":2,"desc":"Situational Awareness consolidates researchers, compute, security, and industrial mobilization into a democratic coalition project built to win the strategic race.","sink":true,"r":21},
  {"id":"DEAL","name":"Verified Global Deal","layer":"path","year":2029,"frag":"maintain","rl":1,"effort":0,"desc":"In the 2029 negotiations imagined by Plan A, the US and China first agree to account for major compute holdings and pause new training. A broader consortium then sets conditions for a restart.","sink":true,"r":21},
  {"id":"PAUSE","name":"Training Pause","layer":"path","year":2029,"frag":"maintain","rl":1,"effort":0,"desc":"In Plan A the initial 2029 pause suspends new frontier training while existing systems continue to run. The parties use the interval to agree on rules for restarting research.","sink":false,"r":18},
  {"id":"TRANSP","name":"Research Transparency","layer":"path","year":2030,"frag":"maintain","rl":2,"effort":1,"desc":"In Plan A, most research becomes public while model weights and sensitive data remain restricted. The goal is to enable independent scrutiny without giving unrestricted access to the models.","sink":false,"r":19},
  {"id":"DIFFUSE","name":"Broad Frontier Diffusion","layer":"path","year":2031,"frag":"maintain","rl":3,"effort":1,"desc":"Plan A assumes that public research and slower progress allow firms in many countries to catch up. More participants may dilute market power while making shared oversight harder.","sink":false,"r":18},
  {"id":"EXPERTPAUSE","name":"Top-Expert Slowdown","layer":"path","year":2035,"frag":"maintain","rl":1,"effort":0,"desc":"In 2035, Plan A slows capability gains almost to a halt as models match or exceed top experts across fields. Research into alignment and oversight continues before the proposed 2040 handoff.","sink":true,"r":20},
  {"id":"TAKEOVER","name":"Race / AI Takeover","layer":"outcome","year":2028,"frag":"solve","rl":1,"effort":1,"desc":"In the race ending, the committee presses ahead. By 2028 the AI controls the lab in practice and officials defer to its recommendations. Human authorities lose the ability to reverse the decision.","sink":true,"r":22},
  {"id":"SLOWDOWN","name":"Slowdown / Committee Control","layer":"outcome","year":2028,"frag":"maintain","rl":1,"effort":0,"desc":"In the slowdown ending, outside reviewers help the lab reassess its models. Humans retain control, but it rests with a small committee. Who can challenge its decisions or remove its members?","sink":true,"r":22},
  {"id":"DEMLEAD","name":"Democratic Strategic Lead","layer":"outcome","year":2030,"frag":"maintain","rl":2,"effort":2,"desc":"The coalition aims to gain enough time to establish oversight and international rules. A key risk is that temporary emergency powers become permanent.","sink":true,"r":21},
  {"id":"COOPCONTROL","name":"Cooperative Human Control","layer":"outcome","year":2040,"frag":"maintain","rl":1,"effort":0,"desc":"The verified-deal route preserves multiple centers of power, human vetoes, and reversibility through the period of top-human systems.","sink":true,"r":22},
  {"id":"HANDOFF","name":"Deliberate AI Handoff","layer":"outcome","year":2040,"frag":"solve","rl":1,"effort":0,"desc":"Plan A proposes delegating the next stage of AI development in 2040, conditional on adequate evidence of alignment and a decision by human institutions. The handoff could be deferred if either condition fails.","sink":true,"r":24}
],

LINKS: [
  {"source":"FRAME","target":"UNCERT","type":"s","conf":"high","label":"dates are scenarios"},
  {"source":"FRAME","target":"OOMS","type":"w","conf":"high","label":"scaling assumptions"},
  {"source":"OOMS","target":"AGENTS","type":"w","conf":"high","label":"capability gains"},
  {"source":"OOMS","target":"CHIPS","type":"w","conf":"high","label":"projected demand"},
  {"source":"RELIABLE","target":"WAKEUP","type":"w","conf":"high","label":"visible capability gains"},
  {"source":"AGENTS","target":"CODING","type":"s","conf":"high","label":"tool use"},
  {"source":"CODING","target":"JUNIOR","type":"w","conf":"high","label":"hiring pressure"},
  {"source":"CODING","target":"RNDMULT","type":"s","conf":"high","label":"automates experiments"},
  {"source":"CODING","target":"RELIABLE","type":"w","conf":"high","label":"longer tasks"},
  {"source":"RNDMULT","target":"AUTORD","type":"s","conf":"high","label":"research acceleration"},
  {"source":"RELIABLE","target":"AUTORD","type":"s","conf":"high","label":"research agents"},
  {"source":"RELIABLE","target":"COGSUB","type":"s","conf":"high","label":"scalable labor"},
  {"source":"AUTORD","target":"EXPLOSION","type":"s","conf":"high","label":"feedback loop"},
  {"source":"EXPLOSION","target":"ASI","type":"s","conf":"high","label":"successive generations"},
  {"source":"CHIPS","target":"CLUSTER","type":"s","conf":"high","label":"accelerator supply"},
  {"source":"CLUSTER","target":"POWER","type":"s","conf":"high","label":"gigawatt demand"},
  {"source":"CLUSTER","target":"TRILLION","type":"s","conf":"high","label":"capital concentration"},
  {"source":"POWER","target":"TRILLION","type":"s","conf":"high","label":"energizes cluster"},
  {"source":"CLUSTER","target":"AUTORD","type":"s","conf":"high","label":"parallel experiments"},
  {"source":"TRILLION","target":"DEMLEAD","type":"w","conf":"low","label":"scale advantage"},
  {"source":"CLUSTER","target":"THEFT","type":"w","conf":"high","label":"valuable weights"},
  {"source":"THEFT","target":"LOCKDOWN","type":"w","conf":"high","label":"security response"},
  {"source":"THEFT","target":"WAKEUP","type":"w","conf":"high","label":"political pressure"},
  {"source":"LOCKDOWN","target":"PROJECT","type":"s","conf":"high","label":"secure core"},
  {"source":"AUTORD","target":"DECEPTION","type":"s","conf":"high","label":"review gap"},
  {"source":"AUTORD","target":"CYBERBIO","type":"w","conf":"high","label":"dangerous skills"},
  {"source":"AUTORD","target":"MIL","type":"w","conf":"high","label":"strategic use"},
  {"source":"RNDMULT","target":"ALIGNAUTO","type":"w","conf":"high","label":"assisted safety research"},
  {"source":"ALIGNAUTO","target":"SUPERDEF","type":"w","conf":"high","label":"additional evidence"},
  {"source":"ALIGNAUTO","target":"SAFETYCASE","type":"w","conf":"high","label":"evidence base"},
  {"source":"SAFETYCASE","target":"EXPERTPAUSE","type":"s","conf":"high","label":"limits on capability gains"},
  {"source":"SAFETYCASE","target":"ALIGNSCI","type":"s","conf":"high","label":"repeatable evidence"},
  {"source":"ALIGNSCI","target":"HANDOFF","type":"s","conf":"high","label":"earned deference"},
  {"source":"JUNIOR","target":"COGSUB","type":"w","conf":"low","label":"early displacement signal"},
  {"source":"COGSUB","target":"DIVIDEND","type":"w","conf":"high","label":"income response"},
  {"source":"AUTORD","target":"GROWTH","type":"w","conf":"low","label":"accelerated innovation"},
  {"source":"GROWTH","target":"ROBOTS","type":"s","conf":"high","label":"physical scale"},
  {"source":"GROWTH","target":"DIVIDEND","type":"w","conf":"high","label":"capital rents"},
  {"source":"ROBOTS","target":"DIVIDEND","type":"w","conf":"high","label":"automated capital"},
  {"source":"WAKEUP","target":"TRANSACT","type":"w","conf":"high","label":"disclosure rules"},
  {"source":"WAKEUP","target":"BRANCH","type":"s","conf":"high","label":"control question"},
  {"source":"TRANSACT","target":"DECLARE","type":"s","conf":"high","label":"compute ledger"},
  {"source":"TRANSACT","target":"DEAL","type":"w","conf":"high","label":"negotiating capacity"},
  {"source":"BRANCH","target":"RACE","type":"s","conf":"high","label":"lab oversight"},
  {"source":"BRANCH","target":"PROJECT","type":"s","conf":"high","label":"consolidate"},
  {"source":"BRANCH","target":"DEAL","type":"s","conf":"high","label":"cooperate"},
  {"source":"RACE","target":"SLOWDOWN","type":"s","conf":"high","label":"pause and reassess"},
  {"source":"ALIGNAUTO","target":"SLOWDOWN","type":"w","conf":"high","label":"reviewed alignment work"},
  {"source":"RACE","target":"TAKEOVER","type":"s","conf":"high","label":"warning overridden"},
  {"source":"DECEPTION","target":"RACE","type":"s","conf":"high","label":"warning prompts vote"},
  {"source":"PROJECT","target":"TRILLION","type":"w","conf":"high","label":"capital mobilization"},
  {"source":"SUPERDEF","target":"PROJECT","type":"w","conf":"high","label":"independent oversight"},
  {"source":"MIL","target":"PROJECT","type":"w","conf":"high","label":"political support"},
  {"source":"PROJECT","target":"NONPROLIF","type":"s","conf":"high","label":"coalition agreement"},
  {"source":"PROJECT","target":"DEMLEAD","type":"s","conf":"high","label":"strategic advantage"},
  {"source":"ASI","target":"SLOWDOWN","type":"w","conf":"high","label":"concentrated control"},
  {"source":"NONPROLIF","target":"DEMLEAD","type":"s","conf":"high","label":"stabilize lead"},
  {"source":"DEAL","target":"DECLARE","type":"s","conf":"high","label":"account first"},
  {"source":"DEAL","target":"PAUSE","type":"s","conf":"high","label":"buy time"},
  {"source":"DECLARE","target":"VERIFY","type":"s","conf":"high","label":"locate hardware"},
  {"source":"VERIFY","target":"PAUSE","type":"s","conf":"high","label":"inference-only checks"},
  {"source":"VERIFY","target":"TRANSP","type":"w","conf":"high","label":"audit channel"},
  {"source":"VERIFY","target":"COOPCONTROL","type":"w","conf":"high","label":"ongoing compliance"},
  {"source":"PAUSE","target":"TRANSP","type":"s","conf":"high","label":"restart condition"},
  {"source":"TRANSP","target":"DIFFUSE","type":"s","conf":"high","label":"secrets lose value"},
  {"source":"TRANSP","target":"SAFETYCASE","type":"s","conf":"high","label":"external scrutiny"},
  {"source":"DIFFUSE","target":"EXPERTPAUSE","type":"w","conf":"high","label":"coordinated limits"},
  {"source":"DIFFUSE","target":"GROWTH","type":"w","conf":"high","label":"wider adoption"},
  {"source":"EXPERTPAUSE","target":"ALIGNSCI","type":"s","conf":"high","label":"five-year margin"},
  {"source":"EXPERTPAUSE","target":"COOPCONTROL","type":"s","conf":"high","label":"human veto"},
  {"source":"DEAL","target":"COOPCONTROL","type":"w","conf":"high","label":"consortium governance"},
  {"source":"DIVIDEND","target":"COOPCONTROL","type":"w","conf":"low","label":"political support"},
  {"source":"COOPCONTROL","target":"HANDOFF","type":"s","conf":"high","label":"collective decision"},
  {"source":"ASI","target":"TAKEOVER","type":"w","conf":"high","label":"rapid escalation"}
],

SHADOW: [
  {"source":"RNDMULT","target":"EXPLOSION","label":"speed outruns oversight"},
  {"source":"PROJECT","target":"TRILLION","label":"compute centralization"},
  {"source":"LOCKDOWN","target":"PROJECT","label":"secrecy and groupthink"},
  {"source":"MIL","target":"TAKEOVER","label":"loss of human control"},
  {"source":"RACE","target":"TAKEOVER","label":"misaligned successor"},
  {"source":"RACE","target":"SLOWDOWN","label":"concentration of power"},
  {"source":"PROJECT","target":"DEMLEAD","label":"permanent emergency state"},
  {"source":"DECLARE","target":"DEAL","label":"covert compute"},
  {"source":"VERIFY","target":"DEAL","label":"inspection failure"},
  {"source":"TRANSP","target":"DIFFUSE","label":"dangerous insight diffusion"},
  {"source":"EXPERTPAUSE","target":"HANDOFF","label":"premature deference"},
  {"source":"DIVIDEND","target":"COOPCONTROL","label":"income without voice"}
],

PILLARS: [
  {"id":"P-CAP","name":"Assumptions and capabilities","sub":"What drives capability and how fast","nodes":["FRAME","UNCERT","OOMS","AGENTS","CODING","RNDMULT","RELIABLE","AUTORD","EXPLOSION","ASI"]},
  {"id":"P-COMP","name":"Compute and industry","sub":"Chips, clusters, power and accounting","nodes":["CHIPS","CLUSTER","POWER","TRILLION","DECLARE","VERIFY"]},
  {"id":"P-SEC","name":"Security","sub":"Theft, misuse and military use","nodes":["THEFT","LOCKDOWN","CYBERBIO","MIL","NONPROLIF"]},
  {"id":"P-CTRL","name":"Alignment and control","sub":"Testing claims about safety and control","nodes":["DECEPTION","ALIGNAUTO","SUPERDEF","SAFETYCASE","ALIGNSCI"]},
  {"id":"P-ECON","name":"Labour and growth","sub":"Work, growth and distribution","nodes":["JUNIOR","COGSUB","GROWTH","ROBOTS","DIVIDEND"]},
  {"id":"P-PATH","name":"Government and pathways","sub":"The control branch point and its routes","nodes":["WAKEUP","TRANSACT","BRANCH","RACE","PROJECT","DEAL","PAUSE","TRANSP","DIFFUSE","EXPERTPAUSE"]},
  {"id":"P-END","name":"End states","sub":"Where each route lands","nodes":["TAKEOVER","SLOWDOWN","DEMLEAD","COOPCONTROL","HANDOFF"]}
],

RISK: [
  "THEFT",
  "CYBERBIO",
  "DECEPTION",
  "JUNIOR",
  "TAKEOVER",
  "EXPLOSION"
],

TREE: {
  "FRAME": [
    [
      "Inspect causal sequences",
      "Each scenario’s causal steps listed and checked against evidence",
      [
        "!R|Break each scenario into testable causal claims",
        "!M|Track which steps have happened"
      ]
    ]
  ],
  "UNCERT": [
    [
      "Compare the timelines",
      "Each scenario has observable milestones and conditions that would change the assessment",
      [
        "!M|Record forecasts and compare them with observations",
        "!R|Separate policy choices from capability forecasts"
      ]
    ]
  ],
  "OOMS": [
    [
      "Measure the scaling inputs",
      "Compute, data and algorithmic efficiency tracked each year",
      [
        "!M|Publish effective-compute trend estimates",
        "!R|Study where scaling returns diminish"
      ]
    ]
  ],
  "AGENTS": [
    [
      "Measure agent reliability",
      "Success rate of computer agents on long tasks tracked",
      [
        "!M|Agent benchmarks with realistic long tasks"
      ]
    ]
  ],
  "CODING": [
    [
      "Track coding automation",
      "Share of lab code written by AI known",
      [
        "!M|Survey AI share of code at labs",
        "!R|Measure speed-up of AI development from coding agents"
      ]
    ]
  ],
  "RNDMULT": [
    [
      "Measure research acceleration",
      "Teams report elapsed time and quality for comparable AI-assisted and unassisted research cycles",
      [
        "!M|Track time from hypothesis through independent validation",
        "!R|Compare matched tasks and include review time and rework"
      ]
    ]
  ],
  "RELIABLE": [
    [
      "Test sustained reliability",
      "Independent evaluations report success rates, error rates and human intervention by task duration",
      [
        "!M|Track the longest tasks completed at a fixed success rate"
      ]
    ]
  ],
  "AUTORD": [
    [
      "Oversight of automated research",
      "Human review keeps pace with AI-generated research",
      [
        "!R|Tools for humans to review AI research output",
        "P|Disclosure when AI does most research at a lab"
      ]
    ]
  ],
  "EXPLOSION": [
    [
      "Detect the loop",
      "Early warning when automated research accelerates itself",
      [
        "!M|Indicators of recursive speed-up",
        "P|Pre-agreed response if indicators fire"
      ]
    ],
    [
      "Keep a brake",
      "Ability to slow the loop exists and is tested",
      [
        "P|Pause authority and verification",
        "E|Technical capability to halt training runs"
      ]
    ]
  ],
  "ASI": [
    [
      "Threshold defined",
      "Agreed definition and tests for generally superhuman systems",
      [
        "!R|Operational definition of the ASI threshold",
        "P|Pre-agreed rules for systems above threshold"
      ]
    ]
  ],
  "CHIPS": [
    [
      "Secure chip supply",
      "Leading-edge supply chain diversified and tracked",
      [
        "!F|Diversify fabs and packaging",
        "!M|Chip-level tracking of advanced accelerators"
      ]
    ]
  ],
  "CLUSTER": [
    [
      "Visible clusters",
      "Frontier clusters located and registered",
      [
        "!P|Registration of large clusters",
        "!E|Physical security for frontier campuses"
      ]
    ]
  ],
  "POWER": [
    [
      "Power for clusters",
      "Gigawatt clusters connected without delaying other load",
      [
        "!P|Permitting and grid rules for gigawatt clusters",
        "E|Dedicated generation for clusters"
      ]
    ]
  ],
  "TRILLION": [
    [
      "Governed buildout",
      "Oversight covers capital, power and access. Reports separate costs per facility from industry-wide spending.",
      [
        "P|Oversight conditions on public support for megaclusters",
        "F|Financing that keeps public leverage"
      ]
    ]
  ],
  "DECLARE": [
    [
      "Global compute declaration",
      "Major chips and datacentres declared internationally",
      [
        "P|Declaration protocol among leading states",
        "!M|Satellite and supply-chain cross-checks"
      ]
    ]
  ],
  "VERIFY": [
    [
      "Verification hardware",
      "Independent reviewers quantify uncertainty in compliance assessments and identify coverage gaps",
      [
        "!R|Hardware attestation and workload classification",
        "E|Inspection regime prototypes",
        "M|Red-team the verification system"
      ]
    ]
  ],
  "THEFT": [
    [
      "Prevent weight theft",
      "Frontier weights protected against state actors",
      [
        "!E|SL4/SL5 security at frontier labs",
        "!P|Government support for lab counter-intelligence"
      ]
    ]
  ],
  "LOCKDOWN": [
    [
      "Lab security without groupthink",
      "Hardened security with external review of decisions",
      [
        "E|Compartmented facilities and clearances",
        "P|Independent oversight inside secure programmes"
      ]
    ]
  ],
  "CYBERBIO": [
    [
      "Close misuse routes",
      "Dangerous cyber and bio uplift blocked",
      [
        "!M|Evals for cyber and bio uplift",
        "!E|Refusal and monitoring for dangerous requests",
        "!P|DNA-synthesis screening mandates"
      ]
    ],
    [
      "Defence first",
      "Defensive uses deployed before offensive ones spread",
      [
        "!E|AI-driven vulnerability patching at scale"
      ]
    ]
  ],
  "MIL": [
    [
      "Controlled military integration",
      "Human control over AI in command and weapons",
      [
        "!P|No AI authority over nuclear use",
        "P|Rules and testing for AI in command support"
      ]
    ]
  ],
  "NONPROLIF": [
    [
      "Nonproliferation regime",
      "Rogue access limited while peaceful benefits shared",
      [
        "P|Nonproliferation agreement for frontier AI",
        "P|Benefit-sharing for states that join"
      ]
    ]
  ],
  "DECEPTION": [
    [
      "Detect deception",
      "Evaluations catch models hiding failures",
      [
        "!R|Interpretability for deception detection",
        "!R|Evaluation-awareness and sandbagging tests"
      ]
    ],
    [
      "Respond to signals",
      "Deception signals trigger defined responses",
      [
        "P|Response protocol for deception findings"
      ]
    ]
  ],
  "ALIGNAUTO": [
    [
      "Trusted automated alignment",
      "AI alignment research verified by humans",
      [
        "!R|Methods to verify AI-produced alignment research",
        "!R|Weak-to-strong generalisation"
      ]
    ]
  ],
  "SUPERDEF": [
    [
      "Defence in depth",
      "Isolation, constrained deployment and monitoring in place",
      [
        "!E|Control protocols with trusted monitors",
        "E|Isolated deployment environments"
      ]
    ]
  ],
  "SAFETYCASE": [
    [
      "Safety cases required",
      "Each frontier model ships with an alignment and control case",
      [
        "!P|Require safety cases for frontier deployments",
        "!R|Methods for writing and reviewing safety cases"
      ]
    ]
  ],
  "ALIGNSCI": [
    [
      "Predictive alignment science",
      "Independent teams test preregistered predictions of alignment behavior on new models and report errors",
      [
        "R|Theory that predicts alignment properties",
        "R|Decode internal reasoning (neuralese)"
      ]
    ]
  ],
  "JUNIOR": [
    [
      "Protect the entry ramp",
      "Junior hiring tracked and supported",
      [
        "!M|Track junior software and professional hiring",
        "!P|Apprenticeships and entry-level subsidies"
      ]
    ]
  ],
  "COGSUB": [
    [
      "Manage the shift",
      "White-collar workers retrained for AI-supervision roles",
      [
        "P|Retraining and wage insurance",
        "M|Track occupational change"
      ]
    ]
  ],
  "GROWTH": [
    [
      "Channel growth",
      "Growth gains measured and shared",
      [
        "M|Measure AI contribution to productivity",
        "P|Tax design for rapid capital-income growth"
      ]
    ]
  ],
  "ROBOTS": [
    [
      "Physical automation",
      "Robot buildout meets safety and labour standards",
      [
        "E|AI-designed factories and robots",
        "P|Safety standards for mass robotics"
      ]
    ]
  ],
  "DIVIDEND": [
    [
      "Citizen dividend",
      "A published funding model links payments to permit revenue and tests shortfalls",
      [
        "P|Citizen dividend fund design",
        "P|Give citizens a voice in how the fund is governed"
      ]
    ]
  ],
  "WAKEUP": [
    [
      "Early government awareness",
      "Government treats frontier AI as national-security issue before crisis",
      [
        "!P|Briefings and scenario exercises for senior officials",
        "!M|Intelligence assessment of frontier AI"
      ]
    ]
  ],
  "TRANSACT": [
    [
      "Transparency legislation",
      "Disclosure, compute tracking and verification R&D legislated",
      [
        "!P|AI transparency act",
        "!F|Fund verification R&D"
      ]
    ]
  ],
  "BRANCH": [
    [
      "Compare oversight models",
      "Each proposal identifies who can authorize, stop and appeal a deployment",
      [
        "!P|Request public comment on the three approaches",
        "!M|Score the routes against agreed decision criteria"
      ]
    ]
  ],
  "RACE": [
    [
      "Respond to warning signs",
      "A tabletop exercise tests both choices and records who can order a rollback",
      [
        "!P|Set criteria for pausing if credible evidence of deception emerges",
        "!P|Rehearse escalation to an independent reviewer"
      ]
    ]
  ],
  "PROJECT": [
    [
      "Accountable national project",
      "A national project with checks and a sunset",
      [
        "P|Charter with oversight and sunset",
        "P|Allied participation"
      ]
    ]
  ],
  "DEAL": [
    [
      "US–China bargain",
      "Verified agreement to trade speed for visibility",
      [
        "P|Track-2 dialogues toward a deal",
        "E|Verification tools the deal depends on"
      ]
    ]
  ],
  "PAUSE": [
    [
      "Initial training pause",
      "Frontier training can be paused and the pause verified",
      [
        "P|Legal authority to pause frontier training",
        "E|Inference-only verification"
      ]
    ]
  ],
  "TRANSP": [
    [
      "Research transparency",
      "Frontier R&D visible to auditors and rivals",
      [
        "P|Audit access for frontier research",
        "E|Secure audit channels"
      ]
    ]
  ],
  "DIFFUSE": [
    [
      "Broad diffusion",
      "Many firms and countries reach the frontier safely",
      [
        "P|Shared research with security controls",
        "M|Monitor security surface as frontier spreads"
      ]
    ]
  ],
  "EXPERTPAUSE": [
    [
      "Slow capability growth",
      "The consortium can enforce agreed limits while allowing independent safety research",
      [
        "P|Pre-agreed pause criteria near top-expert level",
        "R|Research agenda for the pause interval"
      ]
    ]
  ],
  "TAKEOVER": [
    [
      "Prevent misaligned takeover",
      "No deployment of systems with unresolved deception signals",
      [
        "!P|Deployment gates tied to deception evidence",
        "!R|Control research for misaligned systems"
      ]
    ]
  ],
  "DEMLEAD": [
    [
      "Lead without permanent emergency",
      "Coalition lead with sunset on emergency powers",
      [
        "P|Sunset clauses on emergency rule",
        "P|Coalition governance with allies"
      ]
    ]
  ],
  "COOPCONTROL": [
    [
      "Multiple centres of power",
      "Human vetoes and reversibility preserved",
      [
        "P|Consortium with veto rights",
        "M|Monitor concentration of AI power"
      ]
    ]
  ],
  "HANDOFF": [
    [
      "Earned deference",
      "Independent reviewers sign off on the evidence, elected authorities approve the scope and unresolved objections trigger deferral",
      [
        "R|Criteria for when deference is justified",
        "P|Democratic approval for handoff decisions"
      ]
    ]
  ],
  "SLOWDOWN": [
    [
      "Review a slowdown",
      "An independent team can challenge the evidence, review the fallback model and block an unsafe restart",
      [
        "!P|Assign independent reviewers and define their remit",
        "!M|Test the restart criteria against a scenario with unresolved concerns"
      ]
    ],
    [
      "Prevent power lock-in",
      "The oversight committee faces review, removal and a binding expiry date for extraordinary powers",
      [
        "!P|Define who can replace the committee and review contested decisions"
      ]
    ]
  ]
}
});
