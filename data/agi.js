// Shared across all three views. Years belong to this scenario.
registerPlan({
MAP: {
  "file": "icp_goal_tree_agi_transition.html",
  "title": "AGI Transition Goal Tree",
  "rev": "AGI Transition Policy Map · Rev B · 39 goals",
  "root": "A resilient AGI transition",
  "colGoal": "Policy goal",
  "lede": "Years mark planning checkpoints. Track evidence across four scenarios and prepare responses that can change as conditions evolve.",
  "nowLabel": "Preparation can start in 2026. Adoption depends on local authority and funding.",
  "noteLabel": "Policy map note",
  "sinkLabel": "Policy option, branch or outcome",
  "key": "agi",
  "diagram": "agi_transition_map.html",
  "heading": "AGI Transition Policy Map",
  "yearLabel": "Planning year",
  "columnEnds": [2026, 2027, 2028, 2029, 2032, 2035, 2050],
  "ticks": [
    2026,
    2030,
    2034,
    2038,
    2042,
    2046,
    2050
  ],
  "revision": "B",
  "summary": "Which policies help across scenarios, and what evidence should change the response?"
},

LAYERS: {
  "premise": {
    "name": "Decision frame",
    "color": "#e94560"
  },
  "capability": {
    "name": "Capability signals",
    "color": "#6b8299"
  },
  "compute": {
    "name": "Compute / chokepoints",
    "color": "#3a97a6"
  },
  "safety": {
    "name": "Safety / control",
    "color": "#7a84a0"
  },
  "economy": {
    "name": "Labor / fiscal",
    "color": "#e08b3e"
  },
  "distribution": {
    "name": "Distribution floor",
    "color": "#5bb4b8"
  },
  "institutions": {
    "name": "Institutions / legitimacy",
    "color": "#f0688a"
  },
  "security": {
    "name": "Security / geopolitics",
    "color": "#e0322f"
  },
  "society": {
    "name": "Epistemics / meaning",
    "color": "#7b6bf0"
  },
  "outcome": {
    "name": "Transition regimes",
    "color": "#2a9d8f"
  }
},

NODES: [
  {"id":"FRAME","name":"Who Can Act?","layer":"premise","year":2026,"frag":"maintain","rl":4,"effort":1,"desc":"Identify who can act, who bears the cost and who benefits. Governments, firms, workers, civil society and countries with limited access to compute may prefer different responses.","sink":false,"r":24},
  {"id":"UNCERT","name":"Scenario Uncertainty","layer":"premise","year":2026,"frag":"maintain","rl":4,"effort":1,"desc":"Compare each proposal across four scenarios. Write down what evidence would justify adopting, revising or ending it.","sink":false,"r":21},
  {"id":"SOURCES","name":"Evidence Sources","layer":"premise","year":2026,"frag":"maintain","rl":5,"effort":2,"desc":"Match each claim to suitable evidence. Distinguish official statistics, independent tests and peer-reviewed studies from company statements and news reports. Record methods, dates and limitations.","sink":false,"r":17},
  {"id":"CLAIMS","name":"Claim Ledger","layer":"premise","year":2026,"frag":"maintain","rl":3,"effort":1,"desc":"Separate observations, assumptions and value judgments. Record confidence, contrary evidence and what would change each recommendation.","sink":false,"r":17},
  {"id":"METR","name":"Capability Monitors","layer":"capability","year":2026,"frag":"maintain","rl":4,"effort":1,"desc":"A task horizon gives the time a human expert needs for tasks an agent completes at a stated success rate. Report task mix, reliability and uncertainty separately from how long the agent runs unattended.","sink":false,"r":18},
  {"id":"LABSEP","name":"Capability Tests","layer":"capability","year":2026,"frag":"maintain","rl":4,"effort":2,"desc":"Commission independent capability tests, disclose conflicts and compare repeat runs. A benchmark gain alone says little about reliability in a particular workplace.","sink":false,"r":17},
  {"id":"TRIGGERS","name":"Decision Triggers","layer":"capability","year":2027,"frag":"maintain","rl":2,"effort":1,"desc":"Define the measure, threshold, observation window and reviewer for each branch. Confirm weak signals with independent evidence. Urgent incidents need a separate escalation rule and a date for review.","sink":false,"r":20},
  {"id":"DISPLACE","name":"Labor Dashboards","layer":"economy","year":2027,"frag":"maintain","rl":3,"effort":1,"desc":"Compare AI exposure with adoption, hiring, hours, wages and labor share. Check changes against similar workplaces and the business cycle before attributing job losses to AI.","sink":false,"r":18},
  {"id":"ENTRY","name":"Entry-Level Erosion","layer":"economy","year":2027,"frag":"maintain","rl":5,"effort":1,"desc":"Track first jobs and apprenticeships separately. Stable total employment can mask fewer routes into skilled work. Check whether new training routes lead to sustained employment.","sink":false,"r":16},
  {"id":"COMPUTE","name":"Compute Accounting","layer":"compute","year":2027,"frag":"maintain","rl":3,"effort":1,"desc":"Estimate available compute from cluster inventories, reported workloads and power data. Record coverage gaps and reporting costs. A cluster count alone cannot show what systems can do.","sink":false,"r":21},
  {"id":"ENERGY","name":"Data-Center Power","layer":"compute","year":2028,"frag":"maintain","rl":7,"effort":3,"desc":"Estimate demand for electricity, water and grid upgrades. Assess who pays for capacity as private and public compute expand.","sink":false,"r":17},
  {"id":"VERIFY","name":"Verification R&D","layer":"compute","year":2028,"frag":"maintain","rl":2,"effort":1,"desc":"Test whether independent auditors can verify the scope of reported activity within agreed privacy limits. Measure missed violations and false alarms before relying on verification in a treaty.","sink":false,"r":19},
  {"id":"PROVENANCE","name":"Content Provenance","layer":"society","year":2028,"frag":"maintain","rl":5,"effort":2,"desc":"Content credentials can document origin and edits. They cannot establish whether a claim is accurate. Missing credentials alone do not prove fabrication.","sink":false,"r":18},
  {"id":"DEEPFAKE","name":"Election Integrity","layer":"society","year":2028,"frag":"maintain","rl":4,"effort":2,"desc":"Prepare election officials and media to check disputed material against independent sources, communicate uncertainty and correct mistakes quickly.","sink":false,"r":16},
  {"id":"BENEFITS","name":"Portable Benefits","layer":"distribution","year":2028,"frag":"maintain","rl":4,"effort":1,"desc":"Where benefits depend on an employer, test whether workers keep access to health coverage, pensions and income support when they change jobs.","sink":false,"r":17},
  {"id":"ANTITRUST","name":"Competition Posture","layer":"institutions","year":2028,"frag":"maintain","rl":5,"effort":2,"desc":"Review whether vertical integration across compute, cloud and models restricts entry or makes switching providers difficult. Check prices, interoperability and access.","sink":false,"r":17},
  {"id":"PUBLIC","name":"Public Compute Option","layer":"compute","year":2029,"frag":"maintain","rl":3,"effort":2,"desc":"Shared compute can help independent researchers, smaller firms and civil society test and use AI. Publish allocation rules and audit who receives access.","sink":false,"r":17},
  {"id":"LIABILITY","name":"Frontier Liability","layer":"safety","year":2029,"frag":"maintain","rl":2,"effort":1,"desc":"Compare liability and insurance proposals for serious harms. Assess what can be insured, who pays, how injured parties obtain redress and whether incentives improve testing.","sink":false,"r":17},
  {"id":"SAFETY","name":"Deployment Tests","layer":"safety","year":2029,"frag":"maintain","rl":4,"effort":2,"desc":"Test a specific system in its intended setting. Document failures, operating limits and who decides to restrict, suspend or resume use. Repeat the assessment after material changes.","sink":false,"r":18},
  {"id":"GOVCAP","name":"State Capacity","layer":"institutions","year":2026,"frag":"maintain","rl":3,"effort":1,"desc":"Start building public capacity in 2026. Staff statistical offices, regulators and courts, and check whether they can collect evidence and review decisions as AI use expands.","sink":false,"r":22},
  {"id":"EXPORT","name":"Export Controls","layer":"security","year":2030,"frag":"maintain","rl":6,"effort":3,"desc":"Estimate whether targeted restrictions would delay access to scarce compute. Reassess costs and effects as suppliers and technologies change.","sink":false,"r":17},
  {"id":"CHIPDIP","name":"Chip Diplomacy","layer":"security","year":2030,"frag":"maintain","rl":5,"effort":3,"desc":"Compare partner agreements on supply, access and export rules. Include countries that rely on imported compute when assessing costs and benefits.","sink":false,"r":17},
  {"id":"OPEN","name":"Open-Weight Diffusion","layer":"capability","year":2030,"frag":"maintain","rl":7,"effort":3,"desc":"Track the cost, reach and capabilities of open-weight models. Review benefits for independent users and evidence of additional risk separately.","sink":false,"r":17},
  {"id":"OWNERSHIP","name":"Broad Ownership","layer":"distribution","year":2030,"frag":"maintain","rl":2,"effort":0,"desc":"If a sustained decline in labor share accompanies rising capital income, compare citizen funds and other ways to broaden ownership. Estimate costs, concentration and distributional effects first.","sink":false,"r":18},
  {"id":"UBS","name":"Universal Basic Services","layer":"distribution","year":2031,"frag":"maintain","rl":3,"effort":1,"desc":"Compare investments in health, care, education, housing and connectivity with cash support. Check local supply constraints, delivery time, coverage and household costs.","sink":false,"r":19},
  {"id":"WAGE","name":"Wage Insurance","layer":"distribution","year":2029,"frag":"maintain","rl":3,"effort":1,"desc":"Model wage-loss insurance and targeted tax credits for displaced workers. Track re-employment, earnings recovery and access to first jobs.","sink":false,"r":16},
  {"id":"CARE","name":"Care / Civic Infrastructure","layer":"society","year":2032,"frag":"maintain","rl":3,"effort":1,"desc":"Compare care, civic service and community projects as ways to support participation and social ties. Ask people whether they have more agency and a stronger sense of belonging.","sink":false,"r":16},
  {"id":"MEANING","name":"Post-Work Meaning","layer":"society","year":2035,"frag":"maintain","rl":2,"effort":0,"desc":"Track whether people retain agency, social ties and purpose as paid work changes. Financial security covers only part of this outcome.","sink":true,"r":21},
  {"id":"EMERGENCY","name":"Deployment Controls","layer":"safety","year":2030,"frag":"maintain","rl":2,"effort":1,"desc":"Prepare a limited response to credible evidence of serious harm. Identify who can act, what they may suspend, when the decision expires and what evidence permits safe resumption.","sink":false,"r":18},
  {"id":"INTL","name":"Limited Cooperation","layer":"security","year":2030,"frag":"maintain","rl":3,"effort":1,"desc":"Maintain incident reporting and technical dialogue even where governments compete. Test whether participants can share enough evidence to support a broader agreement.","sink":false,"r":17},
  {"id":"TREATY","name":"Compute Treaty Option","layer":"security","year":2035,"frag":"maintain","rl":1,"effort":0,"desc":"Consider a binding agreement if a coalition can agree on scope, verification, remedies and independent review. Test compliance and privacy safeguards before relying on it.","sink":true,"r":19},
  {"id":"UBI","name":"Large-Scale UBI","layer":"distribution","year":2035,"frag":"maintain","rl":2,"effort":1,"desc":"If losses persist across sectors, compare a basic income with targeted support and services. Test fiscal sustainability and household outcomes under weaker revenue assumptions.","sink":true,"r":17},
  {"id":"SLOW","name":"Slow / Plateau Branch","layer":"outcome","year":2035,"frag":"maintain","rl":2,"effort":1,"desc":"If capability improvements stall across independent tests and workplace productivity remains flat, review retraining, wage insurance and targeted oversight.","sink":true,"r":17},
  {"id":"DIFFUSE","name":"Steady Diffusion Branch","layer":"outcome","year":2035,"frag":"maintain","rl":2,"effort":1,"desc":"If access costs fall and adoption spreads across many firms, review competition, portable benefits, service capacity and access to public compute.","sink":true,"r":18},
  {"id":"FAST","name":"Fast Concentrated Branch","layer":"outcome","year":2035,"frag":"maintain","rl":2,"effort":1,"desc":"If capability rises rapidly while control stays concentrated, review oversight and distribution of gains. Restrict deployments only when the separate incident criteria apply.","sink":true,"r":19},
  {"id":"RACE","name":"Fragmented Race Branch","layer":"outcome","year":2035,"frag":"maintain","rl":2,"effort":1,"desc":"If international cooperation weakens as capabilities spread, prioritize critical services, incident reporting and practical agreements between willing partners.","sink":true,"r":18},
  {"id":"LEGIT","name":"Democratic Legitimacy","layer":"institutions","year":2040,"frag":"maintain","rl":3,"effort":1,"desc":"Track consent, access to appeal and public trust across affected groups. Review both emergency decisions and distribution policies for unequal effects.","sink":true,"r":22},
  {"id":"POSTWORK","name":"Post-Work Social Contract","layer":"outcome","year":2045,"frag":"maintain","rl":1,"effort":0,"desc":"If paid work becomes less central, assess how services, income, capital ownership and civic participation can sustain living standards and agency.","sink":true,"r":20},
  {"id":"RESILIENCE","name":"Resilient Transition","layer":"outcome","year":2050,"frag":"maintain","rl":2,"effort":1,"orGroups":[["SLOW","DIFFUSE","FAST","RACE"]],"desc":"Review welfare, agency, safety and legitimacy under each plausible combination of scenarios. Revise responses when outcomes deteriorate or the evidence changes.","sink":true,"r":24}
],

LINKS: [
  {"source":"FRAME","target":"UNCERT","type":"w","conf":"high","label":"different incentives"},
  {"source":"FRAME","target":"GOVCAP","type":"w","conf":"high","label":"responsibilities"},
  {"source":"SOURCES","target":"CLAIMS","type":"s","conf":"high","label":"traceable evidence"},
  {"source":"SOURCES","target":"LABSEP","type":"w","conf":"high","label":"test quality"},
  {"source":"UNCERT","target":"TRIGGERS","type":"s","conf":"high","label":"scenario criteria"},
  {"source":"CLAIMS","target":"TRIGGERS","type":"w","conf":"high","label":"contrary evidence"},
  {"source":"LABSEP","target":"METR","type":"s","conf":"high","label":"independent checks"},
  {"source":"LABSEP","target":"SAFETY","type":"w","conf":"high","label":"test evidence"},
  {"source":"METR","target":"TRIGGERS","type":"s","conf":"high","label":"reliability trends"},
  {"source":"DISPLACE","target":"TRIGGERS","type":"s","conf":"high","label":"observed labor shifts"},
  {"source":"DISPLACE","target":"ENTRY","type":"w","conf":"high","label":"first-job data"},
  {"source":"DISPLACE","target":"OWNERSHIP","type":"w","conf":"high","label":"labor share"},
  {"source":"DISPLACE","target":"UBS","type":"w","conf":"high","label":"service needs"},
  {"source":"DISPLACE","target":"WAGE","type":"w","conf":"high","label":"earnings losses"},
  {"source":"DISPLACE","target":"UBI","type":"w","conf":"high","label":"persistent losses"},
  {"source":"TRIGGERS","target":"EMERGENCY","type":"s","conf":"high","label":"incident criteria"},
  {"source":"TRIGGERS","target":"SLOW","type":"s","conf":"high","label":"flat productivity"},
  {"source":"TRIGGERS","target":"DIFFUSE","type":"s","conf":"high","label":"broader adoption"},
  {"source":"TRIGGERS","target":"FAST","type":"s","conf":"high","label":"rapid concentration"},
  {"source":"TRIGGERS","target":"RACE","type":"s","conf":"high","label":"weaker cooperation"},
  {"source":"ENTRY","target":"WAGE","type":"w","conf":"high","label":"youth support"},
  {"source":"ENTRY","target":"CARE","type":"w","conf":"high","label":"new roles"},
  {"source":"WAGE","target":"SLOW","type":"w","conf":"high","label":"income bridge"},
  {"source":"WAGE","target":"LEGIT","type":"w","conf":"high","label":"earnings recovery"},
  {"source":"COMPUTE","target":"VERIFY","type":"s","conf":"high","label":"inventory scope"},
  {"source":"COMPUTE","target":"ENERGY","type":"w","conf":"high","label":"demand estimates"},
  {"source":"COMPUTE","target":"EXPORT","type":"w","conf":"high","label":"supply data"},
  {"source":"COMPUTE","target":"ANTITRUST","type":"w","conf":"high","label":"market structure"},
  {"source":"COMPUTE","target":"FAST","type":"w","conf":"high","label":"concentration data"},
  {"source":"ENERGY","target":"PUBLIC","type":"s","conf":"high","label":"grid capacity"},
  {"source":"VERIFY","target":"TREATY","type":"s","conf":"high","label":"audit capability"},
  {"source":"VERIFY","target":"EMERGENCY","type":"w","conf":"low","label":"audit evidence"},
  {"source":"PROVENANCE","target":"DEEPFAKE","type":"w","conf":"high","label":"media history"},
  {"source":"DEEPFAKE","target":"LEGIT","type":"w","conf":"high","label":"election trust"},
  {"source":"BENEFITS","target":"LEGIT","type":"w","conf":"high","label":"continuity"},
  {"source":"BENEFITS","target":"DIFFUSE","type":"w","conf":"high","label":"portability"},
  {"source":"OWNERSHIP","target":"LEGIT","type":"w","conf":"high","label":"share of gains"},
  {"source":"OWNERSHIP","target":"POSTWORK","type":"w","conf":"high","label":"capital income"},
  {"source":"OWNERSHIP","target":"FAST","type":"w","conf":"high","label":"shared gains"},
  {"source":"UBS","target":"LEGIT","type":"w","conf":"high","label":"service access"},
  {"source":"UBS","target":"DIFFUSE","type":"w","conf":"high","label":"service capacity"},
  {"source":"UBS","target":"POSTWORK","type":"w","conf":"high","label":"essential services"},
  {"source":"UBI","target":"POSTWORK","type":"w","conf":"high","label":"cash option"},
  {"source":"CARE","target":"MEANING","type":"w","conf":"high","label":"participation"},
  {"source":"MEANING","target":"POSTWORK","type":"s","conf":"high","label":"agency and purpose"},
  {"source":"ANTITRUST","target":"PUBLIC","type":"w","conf":"high","label":"market access"},
  {"source":"ANTITRUST","target":"LEGIT","type":"w","conf":"high","label":"fair competition"},
  {"source":"ANTITRUST","target":"DIFFUSE","type":"w","conf":"high","label":"contestability"},
  {"source":"PUBLIC","target":"DIFFUSE","type":"w","conf":"high","label":"compute access"},
  {"source":"PUBLIC","target":"LEGIT","type":"w","conf":"high","label":"fair allocation"},
  {"source":"LIABILITY","target":"SAFETY","type":"w","conf":"high","label":"testing incentives"},
  {"source":"SAFETY","target":"EMERGENCY","type":"w","conf":"high","label":"failure evidence"},
  {"source":"SAFETY","target":"LEGIT","type":"w","conf":"high","label":"public oversight"},
  {"source":"GOVCAP","target":"DISPLACE","type":"s","conf":"high","label":"statistics offices"},
  {"source":"GOVCAP","target":"COMPUTE","type":"s","conf":"high","label":"reporting"},
  {"source":"GOVCAP","target":"PROVENANCE","type":"w","conf":"high","label":"standards"},
  {"source":"GOVCAP","target":"BENEFITS","type":"s","conf":"high","label":"administration"},
  {"source":"GOVCAP","target":"ANTITRUST","type":"s","conf":"high","label":"enforcement"},
  {"source":"GOVCAP","target":"LIABILITY","type":"w","conf":"high","label":"redress"},
  {"source":"GOVCAP","target":"EMERGENCY","type":"s","conf":"high","label":"review authority"},
  {"source":"EXPORT","target":"CHIPDIP","type":"w","conf":"high","label":"common rules"},
  {"source":"CHIPDIP","target":"INTL","type":"w","conf":"high","label":"partner talks"},
  {"source":"INTL","target":"TREATY","type":"s","conf":"high","label":"coalition"},
  {"source":"INTL","target":"RACE","type":"w","conf":"high","label":"incident dialogue"},
  {"source":"OPEN","target":"DIFFUSE","type":"w","conf":"high","label":"wider access"},
  {"source":"OPEN","target":"RACE","type":"w","conf":"high","label":"diffusion data"},
  {"source":"EMERGENCY","target":"FAST","type":"w","conf":"high","label":"contingency plans"},
  {"source":"EMERGENCY","target":"RACE","type":"w","conf":"high","label":"incident response"},
  {"source":"TREATY","target":"RESILIENCE","type":"w","conf":"high","label":"verified restraint"},
  {"source":"SLOW","target":"RESILIENCE","type":"w","conf":"high","label":"income stability"},
  {"source":"DIFFUSE","target":"RESILIENCE","type":"w","conf":"high","label":"fair access"},
  {"source":"FAST","target":"RESILIENCE","type":"w","conf":"high","label":"oversight"},
  {"source":"RACE","target":"RESILIENCE","type":"w","conf":"high","label":"continuity"},
  {"source":"LEGIT","target":"RESILIENCE","type":"s","conf":"high","label":"consent"},
  {"source":"POSTWORK","target":"RESILIENCE","type":"w","conf":"high","label":"agency after work"}
],

SHADOW: [
  {"source":"COMPUTE","target":"ANTITRUST","label":"oligopoly capture"},
  {"source":"EXPORT","target":"RACE","label":"self-sufficiency spiral"},
  {"source":"OPEN","target":"RACE","label":"proliferation"},
  {"source":"PROVENANCE","target":"LEGIT","label":"liar’s dividend"},
  {"source":"PUBLIC","target":"LEGIT","label":"state narrative machine"},
  {"source":"UBS","target":"LEGIT","label":"rent capture"},
  {"source":"EMERGENCY","target":"LEGIT","label":"authoritarian overreach"},
  {"source":"FAST","target":"LEGIT","label":"panic law"},
  {"source":"VERIFY","target":"TREATY","label":"surveillance treaty"}
],

PILLARS: [
  {"id":"P-FRAME","name":"Decision frame and signals","sub":"Knowing what is happening before deciding","nodes":["FRAME","UNCERT","SOURCES","CLAIMS","METR","LABSEP","TRIGGERS"]},
  {"id":"P-SAFE","name":"Compute and safety","sub":"Chokepoints, evaluation and emergency controls","nodes":["COMPUTE","ENERGY","VERIFY","PUBLIC","LIABILITY","SAFETY","EMERGENCY"]},
  {"id":"P-DIST","name":"Labour and distribution","sub":"Income and services as work changes","nodes":["DISPLACE","ENTRY","BENEFITS","WAGE","OWNERSHIP","UBS","UBI"]},
  {"id":"P-INST","name":"Institutions and society","sub":"Capacity, trust, meaning and legitimacy","nodes":["GOVCAP","ANTITRUST","PROVENANCE","DEEPFAKE","CARE","MEANING","LEGIT"]},
  {"id":"P-SEC","name":"Security and geopolitics","sub":"Controls, diplomacy and treaties","nodes":["EXPORT","CHIPDIP","INTL","TREATY","OPEN"]},
  {"id":"P-REG","name":"Transition regimes","sub":"The branches and the end state","nodes":["SLOW","DIFFUSE","FAST","RACE","POSTWORK","RESILIENCE"]}
],

RISK: [
  "ENTRY"
],

TREE: {
  "FRAME": [
    [
      "Map the actors",
      "Each proposal names a decision maker and identifies affected groups, costs and benefits",
      [
        "!R|Map governments, firms, workers and civil society across regions",
        "!P|Assign responsibilities in each proposal"
      ]
    ]
  ],
  "UNCERT": [
    [
      "Compare scenarios",
      "Each proposal has a score and uncertainty range for each scenario",
      [
        "!R|Define four scenarios and the assumptions they share",
        "!M|Compare outcomes across scenarios and combinations"
      ]
    ],
    [
      "Pre-committed branches",
      "Branch policies drafted and keyed to triggers",
      [
        "!P|Draft branch legislation before it is needed"
      ]
    ]
  ],
  "SOURCES": [
    [
      "Source discipline",
      "Each major claim links to dated evidence with limitations",
      [
        "!M|Check official statistics, independent tests, research and vendor claims",
        "!E|Tag claims with sources, methods and limitations"
      ]
    ]
  ],
  "CLAIMS": [
    [
      "Claim ledger",
      "Every recommendation has confidence, a contrary case and a falsifier",
      [
        "!E|Public claim ledger for AI policy",
        "!M|Revisit claims on a schedule and record misses"
      ]
    ]
  ],
  "METR": [
    [
      "Track capability trends",
      "Quarterly reports show task mix, human completion times, success rates and uncertainty",
      [
        "!M|Select a stable task sample and record benchmark saturation",
        "!M|Report 50% and 80% task horizons alongside actual agent runtime"
      ]
    ]
  ],
  "LABSEP": [
    [
      "Independent evaluation",
      "Release reviews identify the evaluator, access limits, conflicts and reproducibility of results",
      [
        "!P|Propose independent funding and early access for evaluators",
        "!R|Repeat long-horizon tasks with different agent configurations"
      ]
    ]
  ],
  "TRIGGERS": [
    [
      "Define triggers",
      "Each branch has a threshold, observation window, reviewer and exit rule tested against a false alarm",
      [
        "!P|Specify activation and exit criteria, including a separate urgent incident rule",
        "!M|Test each rule against historical data or a simulated case"
      ]
    ]
  ],
  "COMPUTE": [
    [
      "Estimate compute capacity",
      "Inventory coverage, error bounds and gaps are documented",
      [
        "!P|Draft reporting criteria for large training runs",
        "!M|Estimate cluster capacity and audit coverage"
      ]
    ],
    [
      "Test reporting costs",
      "A pilot quantifies reporting burden, missing data and privacy risks",
      [
        "!P|Compare reporting options for cloud providers"
      ]
    ]
  ],
  "ENERGY": [
    [
      "Physical ledger",
      "Data-centre power use measured and public",
      [
        "!M|Publish data-centre energy and water use",
        "!P|Grid planning for data-centre load"
      ]
    ],
    [
      "Fair cost allocation",
      "Data centres pay their grid costs",
      [
        "P|Tariffs that stop data-centre load shifting costs to households"
      ]
    ]
  ],
  "VERIFY": [
    [
      "Hardware governance tools",
      "On-chip attestation and proof-of-training working in prototypes",
      [
        "!R|On-chip attestation and location verification",
        "!R|Proof-of-training and workload classification"
      ]
    ],
    [
      "Independent verification",
      "Tests report missed violations, false alarms and privacy effects against agreed limits",
      [
        "E|Run independent verification trials",
        "P|Set acceptance criteria for verification hardware"
      ]
    ]
  ],
  "PUBLIC": [
    [
      "Access floor",
      "Researchers, SMEs and civil society have public compute",
      [
        "!F|Fund public research compute",
        "P|Governance that prevents state capture of public compute"
      ]
    ]
  ],
  "LIABILITY": [
    [
      "Liability options",
      "An assessment identifies who would compensate a victim in a serious incident and where gaps remain",
      [
        "!P|Draft alternatives for allocating liability",
        "F|Test coverage limits and exclusions with insurers"
      ]
    ]
  ],
  "SAFETY": [
    [
      "External testing",
      "An independent pre-deployment review documents failures, operating limits and approval criteria",
      [
        "!P|Draft rules for independent review and retesting after changes",
        "!R|Evaluate long tasks and the reliability of human supervision"
      ]
    ]
  ],
  "EMERGENCY": [
    [
      "Pre-drafted controls",
      "Emergency deployment controls written and reviewed in advance",
      [
        "!P|Draft emergency powers with sunset and judicial review",
        "E|Technical means to pause or roll back deployments"
      ]
    ],
    [
      "Activation and recovery",
      "A rehearsal documents who can pause, review and resume a deployment",
      [
        "P|Rehearse escalation, appeal, expiry and recovery with named officials"
      ]
    ]
  ],
  "DISPLACE": [
    [
      "Labour dashboards",
      "Reports distinguish exposure, adoption and observed trends by occupation, with data lags stated",
      [
        "!M|Compare hiring, pay, hours and labour share across similar workplaces",
        "!M|Survey firms and workers about actual AI use"
      ]
    ]
  ],
  "ENTRY": [
    [
      "First-job access",
      "Hiring trends and apprentice progression are published by occupation",
      [
        "!M|Track entry-level recruitment and apprenticeship completion",
        "!P|Pilot first-job support and check retention after subsidies end"
      ]
    ],
    [
      "New entry routes",
      "Training pilots report placement, retention and wages against a comparison group",
      [
        "P|Pilot credentials and training for AI-supervised roles"
      ]
    ]
  ],
  "BENEFITS": [
    [
      "Portable benefits",
      "A job-change trial confirms coverage and contributions continue without interruption",
      [
        "!P|Draft portability proposals where employment determines eligibility",
        "!E|Prototype independent benefit records"
      ]
    ]
  ],
  "WAGE": [
    [
      "Bridge income",
      "A pilot tracks eligibility, take-up, re-employment and wage recovery",
      [
        "!P|Compare wage insurance with earned-income tax credits",
        "P|Evaluate first-job support for younger workers"
      ]
    ]
  ],
  "OWNERSHIP": [
    [
      "Broad capital stakes",
      "Models show ownership, costs and net gains across income groups",
      [
        "P|Compare citizen and sovereign wealth funds",
        "!R|Design options for universal basic capital"
      ]
    ],
    [
      "Review rule",
      "A sustained labour-share fall prompts review of causes, funding and alternatives",
      [
        "P|Specify a review threshold and test alternative explanations"
      ]
    ]
  ],
  "UBS": [
    [
      "Universal services",
      "A staged expansion reports waiting times, coverage and household costs by region",
      [
        "P|Set targets for health, care, education, housing and connectivity",
        "E|Build accessible service enrolment and delivery systems"
      ]
    ]
  ],
  "UBI": [
    [
      "Viable tax base",
      "Projected net costs and income effects are compared with targeted support in downside scenarios",
      [
        "!R|Model tax revenue, benefit interactions and household outcomes",
        "P|Set funding and review criteria for a conditional income programme"
      ]
    ]
  ],
  "GOVCAP": [
    [
      "Technical talent in government",
      "Regulators and institutes staffed to evaluate frontier AI",
      [
        "!P|Hire technical staff into regulators and safety institutes",
        "!P|Procurement expertise for AI"
      ]
    ],
    [
      "Statistics and courts",
      "Statistical offices and courts equipped for AI questions",
      [
        "!M|Modernise statistical capacity",
        "P|Judicial training on AI evidence"
      ]
    ]
  ],
  "ANTITRUST": [
    [
      "Competition posture",
      "Vertical integration of compute, cloud and models reviewed",
      [
        "!P|Antitrust review of compute-cloud-model integration",
        "P|Interoperability and portability requirements"
      ]
    ]
  ],
  "PROVENANCE": [
    [
      "Content provenance",
      "Reviewers distinguish verified edits, unknown origins and factual disputes in a trial",
      [
        "!E|Pilot C2PA signing and test what happens when credentials are missing",
        "!P|Draft disclosure and correction procedures for synthetic media"
      ]
    ]
  ],
  "DEEPFAKE": [
    [
      "Election response",
      "An exercise measures response time and false identifications before an election",
      [
        "!P|Draft responsibilities for election authorities and platforms",
        "!E|Test independent verification and corrections with media teams"
      ]
    ]
  ],
  "CARE": [
    [
      "Care and civic life",
      "Local participants report access, participation and influence over decisions",
      [
        "P|Pilot funding for care and civic organisations",
        "P|Compare participatory budgets across communities"
      ]
    ]
  ],
  "MEANING": [
    [
      "Agency and status",
      "A survey measures purpose, participation and social ties by employment status over time",
      [
        "!R|Define comparable measures of meaning and belonging",
        "!M|Establish a baseline for wellbeing, participation and agency"
      ]
    ]
  ],
  "LEGIT": [
    [
      "Consent",
      "A public record shows who participated, what changed and how to challenge a decision",
      [
        "!P|Consult affected groups through citizens’ assemblies",
        "P|Review emergency powers through parliament"
      ]
    ],
    [
      "Trust",
      "Reviewers compare trust across groups and document corrective action after a decline",
      [
        "!M|Track institutional trust and access to appeal"
      ]
    ]
  ],
  "EXPORT": [
    [
      "Targeted controls",
      "Reviews compare estimated delays and costs against a baseline without restrictions",
      [
        "!P|Define why a restriction might help and when to review it",
        "M|Estimate effects under alternative supply assumptions"
      ]
    ]
  ],
  "CHIPDIP": [
    [
      "Allied supply agreements",
      "Allies coordinate controls and supply",
      [
        "!P|Allied chip agreements",
        "P|Access rules for Global South partners"
      ]
    ]
  ],
  "INTL": [
    [
      "Limited cooperation",
      "Partners have tested an incident notification process and assigned points of contact",
      [
        "!P|Propose regular safety dialogues and a notification exercise",
        "P|Compare standards for evaluating AI systems"
      ]
    ]
  ],
  "TREATY": [
    [
      "Treaty preconditions",
      "Partners agree on scope, verification, appeals and remedies after a compliance trial",
      [
        "R|Draft alternative treaty terms on compute and safety",
        "P|Test whether a coalition would accept the terms"
      ]
    ]
  ],
  "OPEN": [
    [
      "Manage open-weight release",
      "Release decisions based on assessed misuse risk",
      [
        "!P|Release thresholds for open-weight models",
        "!R|Evals for misuse uplift of open models"
      ]
    ]
  ],
  "SLOW": [
    [
      "Plateau response",
      "A simulation tests stalled capability and productivity against the chosen review window",
      [
        "P|Test retraining, wage insurance and targeted oversight if gains stall"
      ]
    ]
  ],
  "DIFFUSE": [
    [
      "Diffusion response",
      "A review confirms broader adoption across firm sizes and lower access costs",
      [
        "P|Test competition, benefits, services and compute access as adoption spreads"
      ]
    ]
  ],
  "FAST": [
    [
      "Concentration response",
      "A drill separates the response to rapid concentration from action on a verified incident",
      [
        "P|Review concentrated gains, oversight and incident safeguards separately"
      ]
    ]
  ],
  "RACE": [
    [
      "Competition response",
      "An exercise tests continued service and incident notification when cooperation weakens",
      [
        "P|Exercise agreements with willing partners",
        "E|Test continuity arrangements for critical services"
      ]
    ]
  ],
  "POSTWORK": [
    [
      "New social contract",
      "A representative review compares living standards, agency and access to services across scenarios",
      [
        "P|Convene a review of income, services and civic participation",
        "!R|Study sources of recognition outside paid employment"
      ]
    ]
  ],
  "RESILIENCE": [
    [
      "Keep options open",
      "Each annual review reports welfare, agency, safety and legitimacy by group and assigns follow-up actions",
      [
        "!M|Define baseline indicators and schedule annual reviews",
        "P|Revise policies when indicators breach agreed thresholds"
      ]
    ]
  ]
}
});
