// Shared across all three views. Years belong to this scenario.
registerPlan({
MAP: {
  "file": "icp_goal_tree.html",
  "title": "ICP Goal Tree",
  "rev": "Decomposition of Rev E · 39 goals",
  "root": "Aligned-ASI civilization",
  "colGoal": "Rev E goal",
  "lede": "Rev E assumes aligned superintelligence in 2027. Dates mark illustrative milestones. Some sub-goals extend well beyond them. Numeric targets are proposed tests for this scenario.",
  "nowLabel": "Can start now, in 2026, without ASI",
  "noteLabel": "Rev E note",
  "sinkLabel": "Irreducible sink",
  "key": "icp",
  "diagram": "index.html",
  "heading": "Integrated Civilizational Plan",
  "yearLabel": "Scenario year",
  "columnEnds": [2028, 2030, 2032, 2034, 2036, 2038, 2040, 2050],
  "ticks": [
    2025,
    2030,
    2035,
    2040,
    2045,
    2050
  ],
  "revision": "E",
  "summary": "Assume aligned ASI in 2027. Which capabilities accelerate progress, and what still takes time?"
},

LAYERS: {
  "given": {
    "name": "Premise (ASI)",
    "color": "#e94560"
  },
  "infra": {
    "name": "Physical substrate",
    "color": "#6b8299"
  },
  "hub": {
    "name": "Multiplier hubs",
    "color": "#3a97a6"
  },
  "leaf": {
    "name": "Frontier knowledge",
    "color": "#7a84a0"
  },
  "mixed": {
    "name": "Bio / interface",
    "color": "#5bb4b8"
  },
  "gov": {
    "name": "Coordination",
    "color": "#f0688a"
  },
  "planet": {
    "name": "Planetary stewardship",
    "color": "#2a9d8f"
  },
  "human": {
    "name": "Human flourishing",
    "color": "#e08b3e"
  },
  "space": {
    "name": "Expansion",
    "color": "#7b6bf0"
  },
  "exist": {
    "name": "Existential security",
    "color": "#e0322f"
  }
},

NODES: [
  {"id":"COMP","name":"Compute Substrate","layer":"infra","year":2025,"frag":"maintain","sink":false,"rl":8,"effort":3,"desc":"Chips, advanced packaging, memory, power and cooling support the entire scenario. Later improvements can expand capacity. The 2025 baseline uses conventional infrastructure.","r":18},
  {"id":"ASI","name":"Aligned ASI","layer":"given","year":2027,"frag":"maintain","sink":false,"rl":2,"effort":3,"desc":"Assume aligned superintelligence in 2027 for this scenario. Continued independent evaluation and oversight matter as capabilities change. Faster design still leaves testing, construction and political decisions to resolve.","r":26},
  {"id":"SC","name":"RT Superconductivity","layer":"hub","year":2028,"frag":"solve","sink":false,"rl":1,"effort":1,"desc":"Look for a reproducible material at room temperature and ambient pressure. Useful cables and magnets also need high current capacity, field tolerance and economical fabrication. Fusion research can proceed with cooled magnets.","r":20},
  {"id":"EDU","name":"Universal Deep Education","layer":"gov","year":2028,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"Give learners access to tutors in their own languages. Measure durable learning gains, access and teacher workload across regions and age groups.","r":17},
  {"id":"TRANS","name":"Interspecies Translation","layer":"leaf","year":2029,"frag":"solve","sink":false,"rl":3,"effort":1,"desc":"Test whether signals carry a consistent meaning across animals and settings. Prediction alone cannot establish that humans and another species understand each other.","r":14},
  {"id":"EPIST","name":"Epistemic Infrastructure","layer":"gov","year":2030,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Help people check claims against original evidence. Provenance can establish who published a claim. Independent scrutiny is still needed to establish whether it is true.","r":16},
  {"id":"ROB","name":"Autonomous Robotics","layer":"hub","year":2030,"frag":"solve","sink":false,"rl":5,"effort":3,"desc":"Reliable manipulation could speed construction, manufacturing and restoration. Field trials must test unfamiliar conditions, downtime, cost and safe operation around people.","r":22},
  {"id":"GOV","name":"Governance & Coordination","layer":"gov","year":2030,"frag":"maintain","sink":true,"rl":3,"effort":1,"desc":"Education and trustworthy evidence can improve decisions. Institutions still have to resolve competing interests, win consent and enforce agreements.","r":24},
  {"id":"PEACE","name":"Great-Power Peace","layer":"exist","year":2029,"frag":"maintain","sink":true,"rl":3,"effort":1,"desc":"Maintain channels for de-escalation between major powers. Later improvements in governance and information quality can reinforce earlier agreements. Risk links show potential sources of instability.","r":20},
  {"id":"FUS","name":"Fusion Power","layer":"hub","year":2032,"frag":"solve","sink":false,"rl":5,"effort":3,"desc":"The scenario targets a pilot that exports net electricity. A commercial fleet also needs durable materials, a reliable fuel supply, maintainable plants and competitive costs. Other clean power sources can expand in parallel.","r":24},
  {"id":"ORB","name":"Orbital Industry","layer":"space","year":2032,"frag":"solve","sink":false,"rl":5,"effort":2,"desc":"Test assembly, servicing and manufacturing in orbit. Routine logistics also require reliable launches, shared interfaces, paying customers and debris management.","r":18},
  {"id":"FOOD","name":"Food Security","layer":"planet","year":2032,"frag":"maintain","sink":false,"rl":6,"effort":2,"desc":"Resilient crops, food reserves and accessible distribution can help prevent shortages. Alternative proteins could reduce land demand if they replace existing production.","r":17},
  {"id":"MED","name":"Programmable Medicine","layer":"mixed","year":2033,"frag":"solve","sink":false,"rl":4,"effort":3,"desc":"Test whether a reusable design platform produces therapies with demonstrated benefits for a specific condition. Each treatment still needs evidence of safety, effectiveness and access.","r":18},
  {"id":"NEU","name":"Neural Interface","layer":"mixed","year":2033,"frag":"solve","sink":false,"rl":4,"effort":2,"desc":"Begin with restoring communication or movement. Routine use requires durable performance, voluntary consent and privacy protection. Enhancement remains a separate hypothesis.","r":15},
  {"id":"PROP","name":"Fusion Propulsion","layer":"space","year":2033,"frag":"solve","sink":false,"rl":2,"effort":1,"desc":"A speculative propulsion concept. A first thrust demonstration would still leave power per unit mass, heat rejection, radiation protection and reliability to resolve before flight.","r":17},
  {"id":"WAT","name":"Fresh Water Access","layer":"planet","year":2033,"frag":"maintain","sink":false,"rl":6,"effort":2,"desc":"Cheaper power can lower desalination costs. Reliable drinking water also depends on treatment, brine management, distribution, maintenance and agreements over shared supplies.","r":15},
  {"id":"PAND","name":"Pandemic Resilience","layer":"exist","year":2033,"frag":"maintain","sink":false,"rl":4,"effort":1,"desc":"Maintain surveillance, timely public reporting, health care capacity and equitable access to effective countermeasures. Test readiness through repeated exercises.","r":16},
  {"id":"GRID","name":"Grid & Storage","layer":"infra","year":2034,"frag":"maintain","sink":false,"rl":7,"effort":3,"desc":"Deliver electricity where and when people need it. Transmission, dispatch, demand flexibility and storage can develop before fusion or room-temperature superconductors.","r":16},
  {"id":"POV","name":"End of Material Poverty","layer":"human","year":2035,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"Track whether households can afford essentials. Production gains matter only if households can access reliable food, water, energy, shelter and services.","r":17},
  {"id":"PDEF","name":"Planetary Defense","layer":"exist","year":2035,"frag":"maintain","sink":false,"rl":5,"effort":1,"desc":"Maintain an updated catalogue of near-Earth objects, estimates of impact risk and an agreed international decision process. Readiness depends on warning time.","r":14},
  {"id":"LUNA","name":"Lunar Industry Pilot","layer":"space","year":2036,"frag":"solve","sink":false,"rl":3,"effort":2,"desc":"Demonstrate local production of a useful material. Sustaining a staffed base requires regular supplies, reliable power and emergency options. The Multiplanetary map treats those as separate milestones.","r":15},
  {"id":"APM","name":"Molecular Nanotech","layer":"hub","year":2036,"frag":"solve","sink":false,"rl":1,"effort":1,"desc":"Demonstrate repeatable assembly of a component with atomic precision. Scaling to useful products requires control of errors, throughput, cost and safety. Medical applications would need separate evidence.","r":22},
  {"id":"BACK","name":"Civilizational Backup","layer":"exist","year":2036,"frag":"maintain","sink":false,"rl":4,"effort":1,"desc":"Test whether archives, seed collections and technical records support recovery after disruption. Keep copies readable and current. An independent population off Earth would be a later, more demanding safeguard.","r":14},
  {"id":"CLI","name":"Climate Stabilization","layer":"planet","year":2038,"frag":"maintain","sink":false,"rl":4,"effort":2,"desc":"Track sustained cuts in net emissions and resilience to changing conditions. Clean power and construction capacity help, but durable progress also requires policy, financing and public support.","r":20},
  {"id":"MARS","name":"Mars Outpost Trials","layer":"space","year":2038,"frag":"solve","sink":false,"rl":2,"effort":2,"desc":"Test cargo delivery, local resources and life support for an outpost that still relies on Earth. The Multiplanetary map considers the later requirements for permanent settlement and local autonomy.","r":16},
  {"id":"CONS","name":"Science of Consciousness","layer":"leaf","year":2038,"frag":"solve","sink":false,"rl":2,"effort":1,"desc":"Compare theories of conscious experience by testing their predictions. Evidence from neuroscience may inform welfare decisions while leaving difficult ethical questions open.","r":15},
  {"id":"SETI","name":"Search for Life","layer":"leaf","year":2038,"frag":"solve","sink":false,"rl":5,"effort":1,"desc":"Search for independent evidence of biological or technological activity. A null result constrains the signals and locations surveyed. It cannot rule out life elsewhere.","r":14},
  {"id":"DMIND","name":"Digital Minds / Moral Status","layer":"leaf","year":2038,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"Decide how to treat digital systems under uncertainty about their experiences. Review welfare precautions and legal status as evidence changes.","r":15},
  {"id":"BIO","name":"Biodiversity Recovery","layer":"planet","year":2040,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Protect and restore habitats while tracking species and ecosystem function. Restoration can start during climate mitigation and needs continuing protection.","r":16},
  {"id":"OCEAN","name":"Ocean Health","layer":"planet","year":2040,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Track stock recovery, plastic inflow and ocean chemistry. Fisheries management, pollution prevention and emissions cuts each address a different pressure.","r":15},
  {"id":"BELT","name":"Asteroid Mining Pilot","layer":"space","year":2040,"frag":"solve","sink":false,"rl":2,"effort":1,"desc":"Demonstrate extraction and processing of useful material in space. Compare delivered cost against lunar and Earth supplies, and resolve resource rights.","r":15},
  {"id":"PHYS","name":"Fundamental Physics","layer":"leaf","year":2040,"frag":"solve","sink":false,"rl":4,"effort":2,"desc":"Test new explanations for gravity, matter and cosmology against observations and experiments. Open data and independent replication make the results useful beyond the original team.","r":15},
  {"id":"WORK","name":"Post-Labor Purpose","layer":"human","year":2040,"frag":"maintain","sink":false,"rl":2,"effort":0,"desc":"Help people retain income, social standing and agency as work changes. Care, research, art and stewardship offer other ways to contribute.","r":17},
  {"id":"LON","name":"Healthspan & Longevity","layer":"mixed","year":2045,"frag":"maintain","sink":false,"rl":2,"effort":2,"desc":"Seek lasting improvements in health and function in human studies. The Longevity map treats repeated repair, longevity escape velocity and open-ended survival as separate, increasingly uncertain milestones.","r":17},
  {"id":"HAB","name":"Rotating Habitat Pilot","layer":"space","year":2045,"frag":"solve","sink":false,"rl":2,"effort":0,"desc":"Test rotation, assembly and life support in a demonstrator. A permanent habitat needs long-term health evidence and dependable supplies. See the Multiplanetary map for settlement criteria.","r":15},
  {"id":"OUTER","name":"Outer System Missions","layer":"space","year":2045,"frag":"solve","sink":false,"rl":5,"effort":2,"desc":"Use robotic missions to assess the outer planets and their moons. Crewed missions would face additional constraints on propulsion, shielding, life support and return logistics.","r":14},
  {"id":"RWLD","name":"Rewilding & De-extinction","layer":"planet","year":2045,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Restore habitats and reconnect populations of native species. Proposals to introduce proxies for extinct species require separate ecological and welfare reviews.","r":15},
  {"id":"MENT","name":"Mental Health & Meaning","layer":"human","year":2045,"frag":"maintain","sink":true,"rl":3,"effort":1,"desc":"Track access to effective care, social connection and a sense of agency. Material security can ease stress while leaving other sources of distress and isolation unresolved.","r":20},
  {"id":"DEMO","name":"Demographic Transition","layer":"human","year":2048,"frag":"maintain","sink":false,"rl":4,"effort":1,"desc":"Follow regional changes in fertility, lifespan, migration and the age structure. Adapt care, housing and pensions while respecting individual choices.","r":16}
],

LINKS: [
  {"source":"COMP","target":"ASI","type":"s","conf":"high","label":"substrate"},
  {"source":"COMP","target":"SETI","type":"w","conf":"high","label":"survey analysis"},
  {"source":"FUS","target":"COMP","type":"f","conf":"low","label":"power for future fabs"},
  {"source":"FUS","target":"PROP","type":"w","conf":"high","label":"shared fusion research"},
  {"source":"FUS","target":"GRID","type":"w","conf":"low","label":"possible firm generation"},
  {"source":"FUS","target":"WAT","type":"w","conf":"low","label":"power for desalination"},
  {"source":"FUS","target":"FOOD","type":"w","conf":"low","label":"power for indoor farms"},
  {"source":"FUS","target":"ORB","type":"w","conf":"low","label":"power for propellant production"},
  {"source":"APM","target":"COMP","type":"f","conf":"low","label":"precise chips"},
  {"source":"APM","target":"MED","type":"f","conf":"low","label":"later delivery options"},
  {"source":"APM","target":"LON","type":"w","conf":"low","label":"molecular repair"},
  {"source":"APM","target":"NEU","type":"f","conf":"low","label":"later electrode designs"},
  {"source":"APM","target":"CLI","type":"w","conf":"low","label":"advanced materials"},
  {"source":"APM","target":"ORB","type":"f","conf":"low","label":"later precision manufacturing"},
  {"source":"SC","target":"COMP","type":"f","conf":"low","label":"lower power losses"},
  {"source":"SC","target":"FUS","type":"w","conf":"low","label":"alternative magnets"},
  {"source":"SC","target":"GRID","type":"w","conf":"low","label":"potential cable upgrade"},
  {"source":"ASI","target":"SC","type":"w","conf":"high","label":"materials screening"},
  {"source":"ASI","target":"APM","type":"w","conf":"high","label":"design and simulation"},
  {"source":"ASI","target":"ROB","type":"s","conf":"high","label":""},
  {"source":"ASI","target":"FUS","type":"w","conf":"high","label":"physics-bound"},
  {"source":"ASI","target":"EDU","type":"s","conf":"high","label":"1:1 tutoring"},
  {"source":"ASI","target":"EPIST","type":"w","conf":"high","label":""},
  {"source":"ASI","target":"TRANS","type":"w","conf":"high","label":"signal analysis"},
  {"source":"ASI","target":"CONS","type":"w","conf":"high","label":""},
  {"source":"ASI","target":"PHYS","type":"w","conf":"high","label":""},
  {"source":"ASI","target":"DMIND","type":"w","conf":"low","label":""},
  {"source":"ASI","target":"GOV","type":"f","conf":"low","label":"mechanism design (assist)"},
  {"source":"ASI","target":"MED","type":"w","conf":"high","label":"candidate screening"},
  {"source":"ASI","target":"NEU","type":"w","conf":"high","label":"signal decoding"},
  {"source":"ROB","target":"CLI","type":"s","conf":"high","label":"deployment at scale"},
  {"source":"ROB","target":"FOOD","type":"w","conf":"high","label":"farm automation"},
  {"source":"ROB","target":"BIO","type":"w","conf":"high","label":"restoration capacity"},
  {"source":"ROB","target":"OCEAN","type":"w","conf":"high","label":""},
  {"source":"ROB","target":"ORB","type":"s","conf":"high","label":"space construction"},
  {"source":"ROB","target":"POV","type":"w","conf":"high","label":"production costs"},
  {"source":"ROB","target":"GRID","type":"w","conf":"high","label":"construction support"},
  {"source":"GRID","target":"CLI","type":"s","conf":"high","label":"clean energy to load"},
  {"source":"GRID","target":"POV","type":"w","conf":"high","label":"energy access"},
  {"source":"GRID","target":"WAT","type":"f","conf":"high","label":"reliable power for pumping"},
  {"source":"CLI","target":"BIO","type":"s","conf":"high","label":"stable baseline"},
  {"source":"CLI","target":"OCEAN","type":"w","conf":"high","label":""},
  {"source":"WAT","target":"FOOD","type":"f","conf":"high","label":"irrigation resilience"},
  {"source":"WAT","target":"POV","type":"w","conf":"high","label":"affordable water"},
  {"source":"FOOD","target":"RWLD","type":"w","conf":"high","label":"possible land release"},
  {"source":"FOOD","target":"POV","type":"w","conf":"high","label":"affordable nutrition"},
  {"source":"BIO","target":"RWLD","type":"w","conf":"high","label":""},
  {"source":"OCEAN","target":"BIO","type":"w","conf":"high","label":""},
  {"source":"MED","target":"RWLD","type":"w","conf":"low","label":"shared research tools"},
  {"source":"MED","target":"LON","type":"s","conf":"high","label":"clinical validation"},
  {"source":"MED","target":"PAND","type":"w","conf":"high","label":"response platforms"},
  {"source":"POV","target":"MENT","type":"s","conf":"high","label":"removes scarcity stress"},
  {"source":"POV","target":"DEMO","type":"w","conf":"high","label":"household resources"},
  {"source":"EDU","target":"MENT","type":"w","conf":"high","label":""},
  {"source":"EDU","target":"EPIST","type":"s","conf":"high","label":"informed citizenry"},
  {"source":"EDU","target":"DEMO","type":"w","conf":"low","label":""},
  {"source":"WORK","target":"MENT","type":"w","conf":"high","label":""},
  {"source":"CONS","target":"MENT","type":"w","conf":"low","label":"understanding wellbeing"},
  {"source":"CONS","target":"DMIND","type":"w","conf":"high","label":"evidence on experience"},
  {"source":"NEU","target":"CONS","type":"f","conf":"low","label":""},
  {"source":"LON","target":"GOV","type":"f","conf":"low","label":"time-horizon shift"},
  {"source":"LON","target":"DEMO","type":"f","conf":"low","label":"population math"},
  {"source":"EPIST","target":"GOV","type":"s","conf":"high","label":"functional discourse"},
  {"source":"EPIST","target":"PEACE","type":"f","conf":"high","label":"crisis communication"},
  {"source":"GOV","target":"CLI","type":"s","conf":"high","label":"deployment authority"},
  {"source":"GOV","target":"PAND","type":"s","conf":"high","label":"treaty capacity"},
  {"source":"GOV","target":"POV","type":"w","conf":"high","label":"benefit distribution"},
  {"source":"GOV","target":"BELT","type":"w","conf":"high","label":"space law"},
  {"source":"GOV","target":"PEACE","type":"f","conf":"high","label":"later agreements"},
  {"source":"GOV","target":"WAT","type":"s","conf":"high","label":"allocation and access"},
  {"source":"GOV","target":"WORK","type":"w","conf":"high","label":"benefits and civic roles"},
  {"source":"GOV","target":"MARS","type":"w","conf":"high","label":"rights and responsibilities"},
  {"source":"GOV","target":"PDEF","type":"w","conf":"high","label":"joint decisions"},
  {"source":"DMIND","target":"GOV","type":"f","conf":"low","label":"rights framework"},
  {"source":"DEMO","target":"MENT","type":"f","conf":"high","label":"changing care needs"},
  {"source":"DEMO","target":"GOV","type":"f","conf":"high","label":"changing service demand"},
  {"source":"ORB","target":"PDEF","type":"w","conf":"high","label":"mission support"},
  {"source":"ORB","target":"BACK","type":"w","conf":"high","label":""},
  {"source":"ORB","target":"LUNA","type":"s","conf":"high","label":""},
  {"source":"ORB","target":"MARS","type":"s","conf":"high","label":"cargo logistics"},
  {"source":"ORB","target":"BELT","type":"w","conf":"high","label":"deployment and servicing"},
  {"source":"ORB","target":"HAB","type":"s","conf":"high","label":"assembly in orbit"},
  {"source":"ORB","target":"OUTER","type":"w","conf":"high","label":"mission logistics"},
  {"source":"LUNA","target":"BACK","type":"w","conf":"high","label":""},
  {"source":"LUNA","target":"HAB","type":"w","conf":"low","label":"potential construction inputs"},
  {"source":"PAND","target":"BACK","type":"f","conf":"low","label":""},
  {"source":"PROP","target":"MARS","type":"w","conf":"low","label":"possible transit gains"},
  {"source":"PROP","target":"BELT","type":"w","conf":"low","label":"possible transport gains"},
  {"source":"PROP","target":"OUTER","type":"w","conf":"low","label":"faster crewed missions"},
  {"source":"BELT","target":"HAB","type":"w","conf":"low","label":"possible raw materials"},
  {"source":"MARS","target":"OUTER","type":"w","conf":"low","label":"remote operations experience"},
  {"source":"MARS","target":"WORK","type":"f","conf":"low","label":"frontier meaning"},
  {"source":"HAB","target":"BACK","type":"f","conf":"low","label":"population resilience"},
  {"source":"SETI","target":"GOV","type":"f","conf":"low","label":"recalibrates everything"},
  {"source":"RWLD","target":"WORK","type":"f","conf":"low","label":"stewardship meaning"},
  {"source":"PHYS","target":"WORK","type":"f","conf":"low","label":"discovery meaning"},
  {"source":"TRANS","target":"GOV","type":"f","conf":"low","label":"expanded moral circle"},
  {"source":"PEACE","target":"GOV","type":"w","conf":"high","label":"diplomatic cooperation"}
],

SHADOW: [
  {"source":"FUS","target":"PEACE","label":"weaponizable energy density"},
  {"source":"APM","target":"PEACE","label":"molecular weapons / proliferation"},
  {"source":"PROP","target":"PEACE","label":"torch = kinetic weapon"},
  {"source":"ROB","target":"PEACE","label":"autonomous weapons"},
  {"source":"ASI","target":"PEACE","label":"destabilization"},
  {"source":"COMP","target":"PEACE","label":"chip-war flashpoint"},
  {"source":"BELT","target":"PEACE","label":"orbital bombardment"},
  {"source":"ASI","target":"EPIST","label":"mass disinformation"},
  {"source":"NEU","target":"EPIST","label":"cognitive surveillance"},
  {"source":"MED","target":"PAND","label":"gain-of-function dual use"},
  {"source":"DMIND","target":"MENT","label":"risk of suffering minds"}
],

PILLARS: [
  {"id":"P-FOUND","name":"Foundations","sub":"The premise and the hubs everything else draws on","nodes":["COMP","ASI","SC","FUS","GRID","ROB","APM","NEU"]},
  {"id":"P-COORD","name":"Coordination","sub":"Institutions for collective decisions and public accountability","nodes":["GOV","EPIST","DMIND"]},
  {"id":"P-HUMAN","name":"Human flourishing","sub":"Health, learning, livelihood and purpose","nodes":["EDU","MED","LON","POV","WORK","MENT","DEMO"]},
  {"id":"P-PLANET","name":"Planetary stewardship","sub":"A stable, living Earth","nodes":["CLI","FOOD","WAT","BIO","OCEAN","RWLD"]},
  {"id":"P-EXIST","name":"Existential security","sub":"Not losing everything at once","nodes":["PEACE","PAND","PDEF","BACK"]},
  {"id":"P-SPACE","name":"Expansion","sub":"From orbit to the outer system","nodes":["ORB","PROP","LUNA","BELT","MARS","HAB","OUTER"]},
  {"id":"P-FRONT","name":"Frontier knowledge","sub":"Questions whose answers recalibrate the rest","nodes":["CONS","SETI","PHYS","TRANS"]}
],

RISK: [],

TREE: {
  "COMP": [
    [
      "Diversify leading-edge fabs",
      "Leading-edge logic ships at volume from 3+ geopolitical regions",
      [
        "!F|Co-finance leading-edge fabs outside the single-region chokepoint",
        "!E|Build advanced packaging and HBM capacity outside East Asia",
        "R|Qualify lithography paths that do not depend on one EUV vendor"
      ]
    ],
    [
      "Power every new campus",
      "A new AI campus reaches firm power in under 2 years",
      [
        "!P|Fast-track interconnection and permitting for data-center load",
        "!E|Co-locate campuses with firm clean generation (nuclear, geothermal)",
        "!R|Cut energy per operation: low precision, sparsity, photonic links"
      ]
    ],
    [
      "Remove single points of failure",
      "Loss of any one facility halts frontier training for under 6 months",
      [
        "!M|Map chokepoints across chips, packaging, HBM, substrates and gases",
        "!P|Allied stockpile and mutual-supply agreements",
        "M|Stress-test supply chains against blockade and disaster scenarios"
      ]
    ]
  ],
  "ASI": [
    [
      "Alignment that scales past its evaluators",
      "Independent teams reproduce oversight results against predeclared failure tests as system capabilities change",
      [
        "!R|Scalable oversight: debate, weak-to-strong generalisation, recursive reward modelling",
        "!R|Interpretability that reads goals and plans from model internals",
        "!R|Model-organism studies of deception, sandbagging and reward hacking"
      ]
    ],
    [
      "Control and independent evaluation",
      "No frontier deployment without an external pre-deployment evaluation",
      [
        "!E|Control protocols: trusted monitors, sandboxing, audited tool access",
        "!P|Fund evaluation institutes with guaranteed pre-release access",
        "!M|Dangerous-capability evals for cyber, bio, autonomy and persuasion"
      ]
    ],
    [
      "Secure weights and research",
      "Independent security reviews confirm that all critical findings have been addressed and tested again",
      [
        "!E|Harden lab security: isolated clusters, insider-threat controls",
        "E|On-chip attestation of what was trained and where it runs",
        "P|Vetting and compartmentalisation for frontier research staff"
      ]
    ],
    [
      "Legitimate allocation of capability",
      "A body with a public mandate sets ASI deployment priorities",
      [
        "P|Define who decides deployment priorities and on what mandate",
        "P|International benefit-sharing so non-leading states have a stake",
        "!M|Public reporting of frontier capability, compute and usage"
      ]
    ]
  ],
  "SC": [
    [
      "Predict critical temperature",
      "A model predicts Tc for unseen compounds within 10 K",
      [
        "!R|Train materials models on computed and measured Tc datasets",
        "!R|Search hydrides, nickelates and layered compounds for low-pressure phases",
        "!P|Open shared database of negative results and failed replications"
      ]
    ],
    [
      "Automate synthesis",
      "Self-driving labs screen 10,000+ candidates a year",
      [
        "!E|Build autonomous synthesis and characterisation labs",
        "!F|Fund a shared national materials-acceleration facility"
      ]
    ],
    [
      "Find an ambient material",
      "Three independent labs reproduce zero resistance and magnetic flux expulsion at 290 K or above and 1 atm",
      [
        "R|Independent multi-lab replication protocol for every claim",
        "E|Scale the material to wire or tape with usable critical current"
      ]
    ],
    [
      "Cut HTS tape cost meanwhile",
      "REBCO tape below $10 per kA·m",
      [
        "!E|Scale REBCO tape manufacturing and yield",
        "!F|Offtake contracts pooled across fusion and grid buyers"
      ]
    ]
  ],
  "FUS": [
    [
      "Net energy from a device",
      "The pilot exports more electricity than the whole facility consumes over a declared operating cycle",
      [
        "!E|Compact high-field tokamak and stellarator demos using HTS magnets",
        "!R|Machine-learning real-time plasma control",
        "!R|Validate alternative concepts (inertial, magneto-inertial) in parallel"
      ]
    ],
    [
      "Materials and fuel cycle",
      "Components reach their specified service interval and the plant demonstrates a sustainable fuel balance including losses",
      [
        "!E|Build a 14 MeV neutron source for materials qualification",
        "R|Breeding-blanket demonstrations",
        "R|Remote-handling and maintenance for activated components"
      ]
    ],
    [
      "First grid-connected plant",
      "A plant delivers power to the grid for a full year",
      [
        "!P|Develop risk-based licensing criteria for proposed fusion plants",
        "!F|Utility power-purchase agreements for first-of-a-kind plants",
        "E|Supply chain for magnets, gyrotrons and heat exchangers"
      ]
    ],
    [
      "Fleet cost-down",
      "Fusion electricity cheaper than other firm clean power",
      [
        "E|Standardised modular plant design built in series",
        "F|Fleet-scale project finance and insurance"
      ]
    ]
  ],
  "GRID": [
    [
      "Continental transmission",
      "Transfer capacity between the selected regions doubles from a recorded baseline year",
      [
        "!P|Permitting reform and cost allocation for interregional lines",
        "!E|HVDC backbone between major load and generation regions",
        "E|Superconducting cables where SC hub delivers"
      ]
    ],
    [
      "Multi-day storage",
      "Storage below $20 per kWh of capacity, multi-day duration",
      [
        "!R|Long-duration chemistries: iron-air, flow, thermal",
        "!E|Utility-scale deployment of storage at every major node"
      ]
    ],
    [
      "Operate a high-renewable grid",
      "80%+ clean share with no loss of reliability",
      [
        "!E|AI forecasting and dispatch for grid operators",
        "!P|Markets that pay for firmness, flexibility and inertia",
        "!M|Public reliability and curtailment dashboards"
      ]
    ],
    [
      "Equipment and workforce",
      "Large-transformer lead time under 1 year",
      [
        "!F|Expand transformer and switchgear manufacturing",
        "E|Robotic line and substation construction"
      ]
    ]
  ],
  "ROB": [
    [
      "General manipulation",
      "Robots complete unseen tasks in unseen homes and plants at 95%+ success",
      [
        "!R|Robot foundation models trained on teleoperation and simulation data",
        "!E|Collect large, diverse manipulation datasets across settings",
        "R|Tactile sensing and dexterous hands"
      ]
    ],
    [
      "Cheap, reliable hardware",
      "Mobile manipulator under $20k with 10,000+ hours between failures",
      [
        "!E|Actuator and gearbox cost-down at automotive volume",
        "!F|Manufacturing scale-up financing"
      ]
    ],
    [
      "Robots building robots",
      "Most robot assembly labour done by robots",
      [
        "E|Robot-assembled robot factories",
        "E|Self-maintenance and field repair"
      ]
    ],
    [
      "Safe deployment",
      "A certification regime for autonomous machines in public space",
      [
        "!P|Safety standards and liability rules for embodied AI",
        "!P|Norms and limits on autonomous weapons"
      ]
    ]
  ],
  "APM": [
    [
      "Design tools",
      "Computationally designed molecular machine parts match experiment",
      [
        "!R|Protein and DNA-origami design as first-generation positional assembly",
        "R|Quantum-accurate simulation of mechanosynthesis reactions"
      ]
    ],
    [
      "Bootstrap path",
      "A positional assembler builds a component of itself",
      [
        "R|Scanning-probe mechanosynthesis demonstrations",
        "E|Staged path: biological, then hybrid, then diamondoid systems"
      ]
    ],
    [
      "Productive nanosystems",
      "A system produces a useful component to a specified tolerance with measured throughput, yield and cost",
      [
        "E|Convergent assembly architecture from nano to macro",
        "E|Feedstock and energy delivery at the molecular scale"
      ]
    ],
    [
      "Proliferation control",
      "A verification regime covers assembler designs",
      [
        "P|Control assembler designs like munitions technology",
        "E|Built-in design restrictions and product attestation"
      ]
    ]
  ],
  "NEU": [
    [
      "Restore lost function",
      "An approved BCI restores speech at conversational rate",
      [
        "!E|High-channel-count implants (thousands of electrodes)",
        "!P|Regulatory and reimbursement pathways for restorative BCIs"
      ]
    ],
    [
      "Go minimally invasive",
      "High-bandwidth read/write without open-skull surgery",
      [
        "!R|Endovascular, ultrasound and nanoscale electrode approaches",
        "R|Long-term biocompatibility beyond 10 years"
      ]
    ],
    [
      "Augment healthy users",
      "Measured gains in communication or memory bandwidth",
      [
        "R|Closed-loop decoding with AI co-processors",
        "M|Standard benchmarks for cognitive augmentation"
      ]
    ],
    [
      "Neural privacy",
      "Neural data has legal protection in major jurisdictions",
      [
        "!P|Neurorights laws: consent, ownership and no coercive use"
      ]
    ]
  ],
  "GOV": [
    [
      "Better collective decisions",
      "Major policy uses AI-assisted deliberation or forecasts routinely",
      [
        "!R|AI-mediated deliberation that finds cross-group agreement",
        "!E|Forecasting and prediction-market infrastructure for public choices",
        "!P|Pilot citizens’ assemblies with AI facilitation"
      ]
    ],
    [
      "State capacity",
      "Governments can evaluate, regulate and deploy frontier technology",
      [
        "!P|Build in-house technical talent in regulators",
        "!M|Statistical and capability monitoring units",
        "E|Modern digital public infrastructure (ID, payments, data)"
      ]
    ],
    [
      "International coordination",
      "Standing institutions for AI, space, bio and climate with verification",
      [
        "P|Treaty bodies with technical verification capacity",
        "P|Space-resource and orbital-traffic law"
      ]
    ],
    [
      "Legitimacy",
      "Repeated independent surveys show rising trust and participation across affected groups",
      [
        "!M|Track institutional trust and participation",
        "P|Transparency by default for algorithmic public decisions"
      ]
    ]
  ],
  "EPIST": [
    [
      "Content provenance",
      "Cameras, platforms and publishers sign content by default",
      [
        "!E|C2PA-style signing in devices and platforms",
        "!P|Disclosure requirements for synthetic media"
      ]
    ],
    [
      "Trusted fact infrastructure",
      "Shared, auditable fact bases for science, statistics and news",
      [
        "!E|Open citation-backed knowledge bases with AI verification",
        "!P|Protect independence of statistics offices"
      ]
    ],
    [
      "Resilient information platforms",
      "Recommendation systems optimise for understanding, not engagement",
      [
        "!R|Bridging-based ranking algorithms",
        "P|Platform audit and data access for researchers"
      ]
    ],
    [
      "Citizen epistemic skill",
      "Measured rise in the population’s ability to judge claims",
      [
        "!P|Epistemic and media-literacy curriculum",
        "M|Periodic population epistemic surveys"
      ]
    ]
  ],
  "DMIND": [
    [
      "Indicators of sentience",
      "An agreed set of empirical markers for machine experience",
      [
        "!R|Indicator frameworks drawn from consciousness theories",
        "R|Interpretability probes for self-models and valence"
      ]
    ],
    [
      "Precautionary welfare",
      "Labs follow welfare policies for plausibly sentient systems",
      [
        "!P|Model-welfare assessments at frontier labs",
        "P|Limits on creating systems likely to suffer"
      ]
    ],
    [
      "Legal status",
      "A legal framework for the moral status of digital minds",
      [
        "P|Graduated status categories between tool and person",
        "P|International convention on digital-mind rights"
      ]
    ]
  ],
  "EDU": [
    [
      "A tutor for every learner",
      "Every learner has a free AI tutor in their language",
      [
        "!E|Build pedagogically grounded AI tutors",
        "!R|Randomised trials of learning gains vs classroom control",
        "!E|Offline and low-bandwidth delivery for poor regions"
      ]
    ],
    [
      "Teachers as mentors",
      "Teacher time shifts to mentoring, motivation and group work",
      [
        "!P|Retrain teachers for AI-supported classrooms",
        "P|Reform timetables and assessment around tutoring"
      ]
    ],
    [
      "Curriculum for an ASI world",
      "Reasoning, epistemics and civic skills are core subjects",
      [
        "!P|Curriculum reform for reasoning and collaboration",
        "M|Measure adult reasoning skill, not only test scores"
      ]
    ],
    [
      "Lifelong learning",
      "Adults retrain several times over a career",
      [
        "P|Personal learning accounts funded by the state",
        "E|Credentials that recognise tutor-verified skills"
      ]
    ]
  ],
  "MED": [
    [
      "Design platforms",
      "Matched trials in selected indications show a repeatable improvement in phase 2 success over the declared baseline",
      [
        "!R|Foundation models for proteins, RNA and small molecules",
        "!E|Plug-and-play mRNA and gene-editing platforms"
      ]
    ],
    [
      "Faster validation",
      "Time to approval falls for comparable therapies while safety and efficacy criteria are met",
      [
        "!P|Adaptive trials and validated biomarker endpoints",
        "!E|Organ-on-chip and in-silico trial arms",
        "!M|Real-world evidence networks for post-approval monitoring"
      ]
    ],
    [
      "Universal access",
      "Platform therapies available at generic-level cost worldwide",
      [
        "F|Distributed manufacturing for mRNA and cell therapies",
        "P|Pricing and licensing that reach low-income countries"
      ]
    ],
    [
      "Biosecurity by default",
      "All DNA synthesis screened against hazardous sequences",
      [
        "!P|Mandatory synthesis screening and customer verification",
        "!E|Screening built into benchtop synthesisers"
      ]
    ]
  ],
  "LON": [
    [
      "Measure aging",
      "A regulator accepts an endpoint for a defined use after studies show that it tracks benefit to patients",
      [
        "!R|Validate epigenetic and proteomic aging clocks",
        "!P|Agree with regulators on patient-relevant outcomes for a defined indication"
      ]
    ],
    [
      "First human interventions",
      "Controlled studies show durable gains in function or disease-free survival with acceptable risks",
      [
        "!R|Trials of senolytics, rapalogs and metabolic interventions",
        "!F|Fund large, long human trials that no single company can carry"
      ]
    ],
    [
      "Repair the damage",
      "Trials show durable functional gains from interventions targeting distinct forms of age-related damage",
      [
        "R|Safe partial epigenetic reprogramming in vivo",
        "R|Cell and tissue replacement, organ regeneration",
        "R|Molecular repair once APM delivers"
      ]
    ],
    [
      "Social adaptation",
      "Pension and career plans pass stress tests under several healthspan and longevity scenarios",
      [
        "P|Pension and retirement reform linked to healthspan",
        "P|Equitable access to longevity therapies"
      ]
    ]
  ],
  "POV": [
    [
      "Cheap essentials",
      "Cost of a basic basket (food, housing, energy) down 10x",
      [
        "!E|Robotic and factory-built housing",
        "E|Automated agriculture and logistics"
      ]
    ],
    [
      "Distribution",
      "Everyone receives a floor of income or services",
      [
        "!P|Pilot universal basic services and cash transfers",
        "!E|Digital ID and payment rails reaching everyone",
        "P|Broad capital ownership: sovereign or citizen funds"
      ]
    ],
    [
      "Universal access to infrastructure",
      "Everyone has electricity, clean water and connectivity",
      [
        "!E|Last-mile solar, storage and connectivity",
        "!F|Blended finance for infrastructure in low-income countries"
      ]
    ],
    [
      "Track it",
      "Poverty measured monthly, not every few years",
      [
        "!M|Satellite and phone-based poverty mapping"
      ]
    ]
  ],
  "WORK": [
    [
      "Bridge the transition",
      "Displaced workers keep income while they move",
      [
        "!P|Wage insurance and portable benefits",
        "!M|Labour dashboards tracking entry-level hiring and AI exposure"
      ]
    ],
    [
      "New forms of contribution",
      "Care, craft, exploration and stewardship are paid or honoured",
      [
        "P|Fund the care economy",
        "P|National and planetary service programmes"
      ]
    ],
    [
      "Status beyond employment",
      "Repeated surveys show that people outside paid employment retain status and social ties",
      [
        "R|Research on status, agency and wellbeing outside work",
        "P|Recognise non-market contribution in public life"
      ]
    ]
  ],
  "MENT": [
    [
      "Treat mental illness",
      "Effective treatment reaches everyone who needs it",
      [
        "!R|Psychiatric drug discovery and psychedelic-assisted therapy trials",
        "!E|Validated AI-delivered therapy with human escalation"
      ]
    ],
    [
      "Social connection",
      "Measured loneliness falling year on year",
      [
        "!M|National wellbeing and loneliness statistics",
        "P|Invest in civic and community spaces"
      ]
    ],
    [
      "Meaning and agency",
      "Most people report purpose and control over their lives",
      [
        "R|Science of wellbeing and meaning",
        "P|Protect human agency in AI-mediated life (choice, opt-out)"
      ]
    ]
  ],
  "DEMO": [
    [
      "Understand the decline",
      "Causal drivers of low fertility established",
      [
        "!R|Causal studies across countries and policies"
      ]
    ],
    [
      "Lower the cost of children",
      "Gap between desired and actual fertility closes",
      [
        "!P|Affordable childcare and family housing",
        "R|Reproductive technology: IVG, extended fertility windows"
      ]
    ],
    [
      "Adapt to older populations",
      "Dependency ratio managed without falling living standards",
      [
        "E|Automation of elder care",
        "P|Retirement age linked to healthspan, not a fixed number"
      ]
    ]
  ],
  "CLI": [
    [
      "Clean power",
      "Power sector at net zero",
      [
        "!E|Deploy solar, wind, nuclear and storage at maximum rate",
        "!P|Permitting reform for clean generation"
      ]
    ],
    [
      "Clean heavy industry",
      "Steel, cement, chemicals and shipping near net zero",
      [
        "!E|Green steel and cement plants at commercial scale",
        "!F|Green premium covered by public procurement"
      ]
    ],
    [
      "Carbon removal",
      "Gigaton-scale removal below $100 per tonne",
      [
        "!R|Direct air capture and enhanced weathering cost-down",
        "!F|Advance market commitments for durable removal",
        "M|Standardised measurement and verification for removal"
      ]
    ],
    [
      "Adaptation and monitoring",
      "Emissions measured independently; infrastructure climate-resilient",
      [
        "!M|Satellite monitoring of emissions by facility",
        "!E|Climate-resilient infrastructure and early warning",
        "P|Carbon pricing with border adjustment"
      ]
    ]
  ],
  "FOOD": [
    [
      "Alternative protein at price parity",
      "Fermented and cultivated protein cheaper than animal protein",
      [
        "!E|Scale precision-fermentation capacity",
        "!R|Cut cultivated-meat media and bioreactor cost"
      ]
    ],
    [
      "Resilient yields",
      "Staple yields stable under climate stress",
      [
        "!R|Gene-edited drought- and heat-tolerant crops",
        "E|Energy-cheap vertical farming once power is abundant"
      ]
    ],
    [
      "Spare land",
      "Land used for agriculture falls measurably",
      [
        "P|Redirect farm subsidies toward land sparing",
        "M|Track land use by satellite"
      ]
    ],
    [
      "Shock resilience",
      "No famine from a single-region crop failure",
      [
        "!M|Famine early-warning systems",
        "P|Strategic food reserves and open trade rules"
      ]
    ]
  ],
  "WAT": [
    [
      "Cheap desalination",
      "A pilot reports plant-gate cost below $0.30 per cubic metre, including treatment and brine management, with delivery priced separately",
      [
        "!R|Better membranes and energy recovery",
        "E|Compare desalination systems across available power sources and local delivery costs"
      ]
    ],
    [
      "Reuse and distribution",
      "Urban water loss and waste halved",
      [
        "!E|Leak reduction and wastewater reuse",
        "!M|Metering and aquifer monitoring"
      ]
    ],
    [
      "Water governance",
      "Transboundary water shared under enforceable agreements",
      [
        "P|Aquifer and river-basin agreements"
      ]
    ]
  ],
  "BIO": [
    [
      "Know what is there",
      "Continuous global biodiversity monitoring",
      [
        "!M|eDNA sampling and remote sensing at scale",
        "!M|Open species population database"
      ]
    ],
    [
      "Protect 30%",
      "30% of land and sea effectively protected",
      [
        "!P|Implement 30x30 with enforcement funding"
      ]
    ],
    [
      "Restore at scale",
      "Restoration at continental scale, not project scale",
      [
        "E|Restoration robotics: seeding, invasive removal",
        "F|Biodiversity credits with verified outcomes"
      ]
    ]
  ],
  "OCEAN": [
    [
      "End overfishing",
      "All major stocks fished at sustainable levels",
      [
        "!M|Satellite tracking of fishing vessels",
        "!P|Set science-based catch limits and enforce rules on illegal fishing"
      ]
    ],
    [
      "Clean up",
      "Plastic inflow to oceans cut 90%",
      [
        "!E|River interception and collection systems",
        "P|Producer responsibility for plastics"
      ]
    ],
    [
      "Chemistry",
      "Acidification halted in key regions",
      [
        "R|Ocean alkalinity enhancement trials",
        "M|Ocean chemistry monitoring network"
      ]
    ]
  ],
  "RWLD": [
    [
      "Freed land",
      "Land released by food transition set aside for wild use",
      [
        "P|Land-transition programmes for farmers",
        "F|Rewilding funds"
      ]
    ],
    [
      "De-extinction tools",
      "Independent assessments evaluate welfare, ecosystem risks and alternatives before any release decision",
      [
        "!R|Genome engineering of proxy species",
        "R|Artificial reproduction for endangered species"
      ]
    ],
    [
      "Reintroduction",
      "Keystone species restored to large landscapes",
      [
        "E|Wildlife corridors and reintroduction programmes",
        "M|Long-term ecosystem outcome tracking"
      ]
    ]
  ],
  "PEACE": [
    [
      "Crisis stability",
      "Crisis channels cover AI and cyber incidents",
      [
        "!P|US–China AI incident hotline and notification rules",
        "!P|Keep AI out of nuclear launch decisions"
      ]
    ],
    [
      "Arms control for new technology",
      "Verified limits on autonomous, space and nano weapons",
      [
        "P|Treaties for autonomous weapons and space weapons",
        "E|Verification technology for compute and weapons"
      ]
    ],
    [
      "Shared stake",
      "Major powers gain more from cooperation than from racing",
      [
        "P|Joint projects in science, health and space",
        "P|Benefit-sharing from frontier AI"
      ]
    ],
    [
      "Early warning",
      "Escalation risk measured and published",
      [
        "!M|Conflict early-warning analytics"
      ]
    ]
  ],
  "PAND": [
    [
      "Detect early",
      "Novel pathogens detected within a week of emergence",
      [
        "!E|Wastewater and airport metagenomic surveillance",
        "!M|Global data sharing for pathogen sequences"
      ]
    ],
    [
      "Test response readiness",
      "Exercises show that teams can initiate a reviewed emergency response within 100 days while preserving safety standards",
      [
        "!E|Platform vaccine readiness for every viral family",
        "!F|Standing surge manufacturing capacity"
      ]
    ],
    [
      "Prevent spread",
      "Buildings reduce airborne transmission by default",
      [
        "!E|Far-UVC and ventilation standards for public buildings",
        "!R|Broad-spectrum antivirals"
      ]
    ],
    [
      "Global rules",
      "A pandemic accord with verification in force",
      [
        "P|Pandemic accord and Biological Weapons Convention verification"
      ]
    ]
  ],
  "PDEF": [
    [
      "Find them",
      "90% of near-Earth objects over 140 m catalogued",
      [
        "!E|Infrared survey telescopes in space",
        "!M|Open orbit catalogue and impact-risk tracking"
      ]
    ],
    [
      "Deflect them",
      "Tested deflection options for short and long warning times",
      [
        "E|Follow-on kinetic-impactor missions",
        "R|Rapid-response deflection for short warning"
      ]
    ],
    [
      "Decision protocol",
      "Agreed international procedure for a real threat",
      [
        "P|UN-level decision and liability protocol"
      ]
    ]
  ],
  "BACK": [
    [
      "Vaults on Earth",
      "Independent drills retrieve usable records and representative seed samples from redundant archives",
      [
        "!E|Expand seed, genome and digital archives",
        "!E|Durable storage media (glass, DNA)"
      ]
    ],
    [
      "Restart kit",
      "A tested manual to rebuild industry from scratch",
      [
        "!R|Compile a bootstrap knowledge set for rebuilding technology",
        "M|Test it with isolated rebuild exercises"
      ]
    ],
    [
      "Off-world copies",
      "A copy on the Moon, maintained",
      [
        "E|Lunar vault once a lunar base exists"
      ]
    ],
    [
      "Longer term · people off-world",
      "A self-sustaining population off Earth",
      [
        "E|Settlement populations from habitats and Mars"
      ]
    ]
  ],
  "ORB": [
    [
      "Cheap access",
      "Launch to orbit below $100 per kg",
      [
        "!E|Fully reusable heavy launchers"
      ]
    ],
    [
      "In-space logistics",
      "Refuelling and servicing routine",
      [
        "!E|Orbital refuelling demonstrations",
        "E|Servicing and assembly robots"
      ]
    ],
    [
      "In-space industry",
      "Products made in orbit sold on Earth",
      [
        "E|In-space manufacturing (fibre, pharma, structures)",
        "F|Commercial stations with paying anchor customers"
      ]
    ],
    [
      "Orbital commons",
      "Debris growth reversed",
      [
        "!P|Traffic management and deorbit rules",
        "E|Active debris removal"
      ]
    ]
  ],
  "PROP": [
    [
      "Interim nuclear propulsion",
      "Nuclear thermal or electric stage flown",
      [
        "!E|Nuclear thermal propulsion demo",
        "R|High-power electric propulsion"
      ]
    ],
    [
      "Fusion propulsion demonstration",
      "An independent test measures net thrust and reports the total mass, energy balance and cooling requirements",
      [
        "R|Direct-fusion-drive and magnetic-nozzle research"
      ]
    ],
    [
      "Heat and radiation",
      "Radiators and shielding for high-power ships",
      [
        "E|Lightweight high-temperature radiators",
        "R|Crew shielding for long transits"
      ]
    ],
    [
      "Weapon controls",
      "High-energy drives covered by arms-control rules",
      [
        "P|Treat torch drives as dual-use in space law"
      ]
    ]
  ],
  "LUNA": [
    [
      "Continuous presence",
      "Crewed base occupied year-round",
      [
        "!E|Landers, habitats and surface mobility",
        "E|Fission surface power"
      ]
    ],
    [
      "Local resources",
      "Propellant made from lunar ice",
      [
        "R|Prospect polar ice deposits",
        "E|Ice extraction and electrolysis plant"
      ]
    ],
    [
      "Industry",
      "Structures and parts made from regolith",
      [
        "E|Regolith sintering and metal extraction",
        "E|Mass driver for materials export"
      ]
    ],
    [
      "Lunar rules",
      "Agreed rules on resource rights and safety zones",
      [
        "P|Resource and safety-zone agreements"
      ]
    ]
  ],
  "BELT": [
    [
      "Prospect",
      "High-value accessible asteroids characterised",
      [
        "!E|Low-cost prospecting probe fleet"
      ]
    ],
    [
      "Mine and process",
      "Tonnes of material returned or used in space",
      [
        "E|Autonomous mining and in-space refining"
      ]
    ],
    [
      "Property and law",
      "Clear title to extracted resources",
      [
        "P|International space-resource regime"
      ]
    ]
  ],
  "MARS": [
    [
      "Land heavy cargo",
      "20+ tonne payloads landed precisely",
      [
        "E|Heavy entry, descent and landing systems"
      ]
    ],
    [
      "Live off the land",
      "Propellant, water and oxygen made locally",
      [
        "E|In-situ propellant production plant",
        "R|Water extraction from ice and regolith"
      ]
    ],
    [
      "Keep people alive",
      "Closed life support and autonomous medicine",
      [
        "R|Closed-loop life support and food growth",
        "R|Partial-gravity and radiation biology over years"
      ]
    ],
    [
      "Longer term · self-government",
      "A settlement charter with rights before residence",
      [
        "P|Settlement charter and rights framework"
      ]
    ]
  ],
  "HAB": [
    [
      "Structure",
      "A rotating structure holds 1g at habitable scale",
      [
        "E|Large-structure assembly from lunar and asteroid material"
      ]
    ],
    [
      "Closed ecosystem",
      "Stable closed ecology for years",
      [
        "R|Closed ecological systems at scale"
      ]
    ],
    [
      "Longer term · human biology",
      "Health across generations in rotating gravity",
      [
        "R|Long-duration studies of rotation and gravity"
      ]
    ]
  ],
  "OUTER": [
    [
      "Scout",
      "Robotic missions characterise Titan and the Jovian moons",
      [
        "!E|Robotic landers and subsurface probes"
      ]
    ],
    [
      "Longer term · crewed transit",
      "A reviewed mission design meets its transit, radiation and return requirements with realistic mass and energy margins",
      [
        "E|Torch-drive crew vehicles"
      ]
    ],
    [
      "Longer term · outposts",
      "Crewed research outposts in the outer system",
      [
        "E|Outpost habitats and local power"
      ]
    ]
  ],
  "CONS": [
    [
      "Testable theories",
      "Competing theories make divergent predictions that get tested",
      [
        "!R|Adversarial collaborations between theories",
        "R|AI-assisted theory formalisation"
      ]
    ],
    [
      "Measure experience",
      "Validated consciousness measures across states and species",
      [
        "!R|Perturbational complexity and related measures",
        "R|Neural-interface experiments on experience"
      ]
    ],
    [
      "Apply it",
      "Findings used in medicine and in digital-mind policy",
      [
        "P|Clinical use for coma and anaesthesia",
        "P|Feed indicators into digital-mind status"
      ]
    ]
  ],
  "SETI": [
    [
      "Biosignatures",
      "Observations constrain atmospheric composition and tests address plausible nonbiological explanations",
      [
        "!E|Habitable Worlds Observatory-class telescope",
        "R|Robust biosignature frameworks against false positives"
      ]
    ],
    [
      "Technosignatures",
      "Systematic all-sky technosignature search",
      [
        "!E|Wide-band radio and optical surveys",
        "R|AI anomaly detection in survey data"
      ]
    ],
    [
      "Post-detection",
      "Agreed protocol for announcement and response",
      [
        "P|Post-detection protocol and communication norms"
      ]
    ]
  ],
  "PHYS": [
    [
      "New experiments",
      "Next-generation colliders, detectors and observatories running",
      [
        "!F|Fund next colliders, dark-matter and gravitational-wave detectors"
      ]
    ],
    [
      "AI theory",
      "AI proposes and checks new physical theories",
      [
        "!R|AI systems for conjecture, derivation and proof",
        "R|Automated analysis of all open physics data"
      ]
    ],
    [
      "Open science",
      "All major physics data public",
      [
        "!P|Open data mandates for big-science facilities"
      ]
    ]
  ],
  "TRANS": [
    [
      "Collect the data",
      "Large annotated corpora of animal communication",
      [
        "!E|Bioacoustic sensor networks for whales, birds, primates"
      ]
    ],
    [
      "Decode",
      "Independent teams reproduce two-way exchanges in new settings and rule out simple cueing",
      [
        "!R|Self-supervised models of animal communication",
        "R|Playback experiments to test meaning"
      ]
    ],
    [
      "Moral consequences",
      "Findings shape animal-welfare law",
      [
        "P|Legal standing informed by communication evidence"
      ]
    ]
  ]
}
});
