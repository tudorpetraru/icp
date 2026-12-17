// Shared across all three views. Years belong to this scenario.
registerPlan({
MAP: {
  "file": "icp_goal_tree_multiplanetary.html",
  "title": "Multiplanetary Goal Tree",
  "rev": "Decomposition of the Closure Map · 35 goals",
  "root": "Self-sustaining off-Earth civilization",
  "colGoal": "Closure goal",
  "lede": "Each site is judged by its weakest required capability. The Moon, Mars and free space offer alternative paths. One settlement can reach industrial self-sufficiency without waiting for the others.",
  "nowLabel": "Can start now, in 2026, with current programmes",
  "noteLabel": "Closure Map note",
  "sinkLabel": "Settlement tier",
  "key": "space",
  "diagram": "multiplanetary_society_diagram.html",
  "heading": "Multiplanetary Society Closure Map",
  "yearLabel": "Scenario year",
  "columnEnds": [2040, 2045, 2050, 2060, 2065, 2070, 2085, 2105, 2185],
  "ticks": [
    2025,
    2050,
    2075,
    2100,
    2125,
    2150,
    2185
  ],
  "revision": "B",
  "summary": "What must a base sustain to become an independent settlement?"
},

LAYERS: {
  "premise": {
    "name": "Closure premise",
    "color": "#e94560"
  },
  "transport": {
    "name": "Transport corridor",
    "color": "#6b8299"
  },
  "industry": {
    "name": "Machine ecology",
    "color": "#3a97a6"
  },
  "life": {
    "name": "Life-support ecology",
    "color": "#5bb4b8"
  },
  "medicine": {
    "name": "Medicine / biology",
    "color": "#7a84a0"
  },
  "economy": {
    "name": "Fiscal economy",
    "color": "#e08b3e"
  },
  "governance": {
    "name": "Legitimacy / law",
    "color": "#f0688a"
  },
  "destination": {
    "name": "Destination systems",
    "color": "#7b6bf0"
  },
  "outcome": {
    "name": "Settlement tiers",
    "color": "#2a9d8f"
  }
},

NODES: [
  {"id":"LOGIC","name":"Minimum-Gate Logic","layer":"premise","year":2026,"frag":"maintain","sink":false,"rl":4,"effort":1,"desc":"Score each site against the requirements of its claimed tier. A failed requirement caps the tier, however much cargo arrives. The Moon, Mars and free space are alternative routes.","r":24},
  {"id":"LAUNCH","name":"Routine Orbital Logistics","layer":"transport","year":2035,"frag":"maintain","sink":false,"rl":8,"effort":3,"desc":"Delivered tonnage, recovery from fleet stand-downs and common cargo interfaces matter more than headline dollars per kilogram.","r":18},
  {"id":"STAND","name":"Common Interfaces","layer":"transport","year":2032,"frag":"maintain","sink":false,"rl":4,"effort":1,"desc":"Docking, cargo, fluids, data and rescue standards are institutional technology. Proprietary stacks turn every emergency into a bespoke negotiation.","r":15},
  {"id":"DEPOT","name":"Cryogenic Depot","layer":"transport","year":2038,"frag":"maintain","sink":false,"rl":4,"effort":3,"desc":"The depot must repeatedly receive, store, measure and transfer cryogenic propellant while keeping losses within the mission budget. This scenario uses a depot for lunar logistics.","r":17},
  {"id":"LUNARPORT","name":"Lunar Cargo Port","layer":"transport","year":2040,"frag":"maintain","sink":false,"rl":5,"effort":3,"desc":"The gate is a port: precision landing, dust control, unloading, roads, cranes, storage and inspection under repeated traffic.","r":17},
  {"id":"MARSEDL","name":"Mars Heavy EDL","layer":"transport","year":2050,"frag":"solve","sink":false,"rl":4,"effort":2,"desc":"Mars entry, descent and landing must deliver cargo reliably to the intended site before crew commit. This scenario uses a 20-tonne reference payload. The required mass depends on the mission design.","r":18},
  {"id":"POWER","name":"Firm Power / Heat","layer":"industry","year":2045,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"Settlement closure needs reserve power, black-start, process heat and local repair. Nameplate watts are not an industrial grid.","r":19},
  {"id":"ISRU","name":"Resource Processing","layer":"industry","year":2050,"frag":"maintain","sink":false,"rl":4,"effort":2,"desc":"Water detected is not a reserve. The closure test is grade, extraction energy, contamination, availability, certification and environmental accounting.","r":18},
  {"id":"ROBOT","name":"Autonomous Operations","layer":"industry","year":2050,"frag":"maintain","sink":false,"rl":5,"effort":3,"desc":"AI reduces labor per machine only when actuators, spares, process chemistry and audit trails exist. Uptime and recovery records are the evidence.","r":17},
  {"id":"BUILD","name":"Bulk Construction","layer":"industry","year":2060,"frag":"solve","sink":false,"rl":3,"effort":1,"desc":"Local mass first displaces shielding, pads, roads and simple structure. Pressure boundaries still need codes, inspection and traceability.","r":17},
  {"id":"MACHINE","name":"Machine Ecology","layer":"industry","year":2070,"frag":"maintain","sink":false,"rl":2,"effort":0,"desc":"The neglected layer: machine tools, metrology, heat treatment, NDE and quality records. Additive manufacturing alone does not close capital replacement.","r":22},
  {"id":"WEAR","name":"Wear-Part Chemistry","layer":"industry","year":2070,"frag":"maintain","sink":false,"rl":2,"effort":0,"desc":"Seals, bearings, lubricants, membranes and sterilants are low mass but high criticality. A missing compound can idle a city-scale system.","r":16},
  {"id":"ELECT","name":"Electronics Ladder","layer":"industry","year":2100,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"Advanced-node parity is unnecessary early. Ordinary controls, sensors, power devices, packaging and test equipment are not optional.","r":16},
  {"id":"ECLSS","name":"Water / Air Closure","layer":"life","year":2050,"frag":"maintain","sink":false,"rl":7,"effort":2,"desc":"Track water recovery and oxygen recovery separately. Count losses, local production, filters and stored spares over the full resupply gap. Later, local seals and filters reduce dependence on imports.","r":18},
  {"id":"FOOD","name":"Food / Nutrients","layer":"life","year":2065,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Food closure requires calories, complete nutrition, N/P/K/S cycling, crop disease recovery and cultural acceptability over years.","r":20},
  {"id":"MICROBE","name":"Microbial Stability","layer":"life","year":2065,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"The ecosystem is capital equipment. Biofilms, trace toxins and nutrient imbalances can fail slowly while headline closure percentages look good.","r":16},
  {"id":"RAD","name":"Lifetime Radiation","layer":"medicine","year":2060,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Assess both short solar events and cumulative exposure over a lifetime. Each settlement must show how its shielding, monitoring and shelter capacity protect the full resident population.","r":16},
  {"id":"GRAV","name":"Partial-Gravity Biology","layer":"medicine","year":2060,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"The long-term effects of lunar and Martian gravity remain uncertain. Each site needs evidence for the proposed duration of residence. Animal studies alone cannot establish safety for human development.","r":22},
  {"id":"AGHAB","name":"Rotating Habitat","layer":"destination","year":2090,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"A rotating habitat can vary the apparent gravity at its rim. Structural integrity, shielding, long-term tolerability and repair under rotation all require demonstration.","r":17},
  {"id":"MED","name":"Autonomous Medicine","layer":"medicine","year":2065,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"No evacuation, delayed advice and rare high-consequence events require local surgery, pharmacy, public health and ethical triage rules.","r":19},
  {"id":"PHARMA","name":"Essential Formulary","layer":"medicine","year":2085,"frag":"maintain","sink":false,"rl":2,"effort":0,"desc":"A clinic with imported medicines is not medically closed. Quality control, sterile supply and cold chain matter as much as synthesis.","r":16},
  {"id":"MARKET","name":"Anchor Utilities","layer":"economy","year":2045,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"The credible early economy sells services in space: power, comms, transport, propellant, oxygen, water, shielding and logistics.","r":16},
  {"id":"FISCAL","name":"Fiscal Closure","layer":"economy","year":2070,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"A T3 budget must pay for public services, insurance and replacement depreciation without discretionary Earth subsidy.","r":20},
  {"id":"CAPITAL","name":"Local Capital Formation","layer":"economy","year":2110,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"T4 needs retained earnings, credit and investment that replace productive assets. Export hype is not depreciation accounting.","r":17},
  {"id":"RIGHTS","name":"Rights Before Residence","layer":"governance","year":2045,"frag":"maintain","sink":false,"rl":2,"effort":0,"desc":"Protect essential services, communications, due process and exit rights independently of employment. Fund return travel at the next safe opportunity and guarantee support while residents wait.","r":17},
  {"id":"ADMIN","name":"Base Administration","layer":"governance","year":2045,"frag":"maintain","sink":false,"rl":2,"effort":0,"desc":"Persistent bases need representation, utility regulation, inspections, transparent rationing and emergency powers with review.","r":17},
  {"id":"CHARTER","name":"Civil Charter","layer":"governance","year":2078,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"Residents adopt a civil charter covering courts, public services, taxation and labor rights. Wider recognition can follow as other settlements and governments negotiate agreements.","r":20},
  {"id":"CORRIDOR","name":"Corridor Governance","layer":"governance","year":2110,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Control concentrates at ports, depots, navigation, relays, power beams, ice deposits and rescue coverage. Empty volume is not governable territory.","r":16},
  {"id":"MOONT2","name":"Continuous Lunar Base","layer":"destination","year":2045,"frag":"maintain","sink":true,"rl":4,"effort":3,"desc":"T2 means continuous occupation with safe havens, firm power and reserves for a supply interruption. The base can test local water and oxygen production while still depending on imports.","r":17},
  {"id":"MARST2","name":"Persistent Mars Base","layer":"destination","year":2070,"frag":"maintain","sink":true,"rl":2,"effort":2,"desc":"A T2 Mars base must survive the gap between cargo arrivals without medical evacuation. Demonstrate local water, oxygen and propellant production, repairs and a plan for a missed shipment.","r":17},
  {"id":"LUNART3","name":"Lunar T3 Settlement","layer":"outcome","year":2078,"frag":"maintain","sink":true,"rl":1,"effort":1,"desc":"A T3 lunar settlement must sustain nutrition, repairs, care, public services and resident governance through supply interruptions. Check radiation and partial-gravity evidence before expanding residence.","r":20},
  {"id":"MARST3","name":"Mars T3 Settlement","layer":"outcome","year":2105,"frag":"maintain","sink":true,"rl":1,"effort":1,"desc":"T3 on Mars requires local repair, food, essential medicines and accountable government through long supply gaps. Check lifetime radiation and partial-gravity evidence separately.","r":20},
  {"id":"FREET3","name":"Free-Space T3 Habitat","layer":"outcome","year":2090,"frag":"maintain","sink":true,"rl":1,"effort":0,"desc":"A rotating habitat must meet the same food, repair, care, radiation, budget and civil rights tests as a surface settlement. Validate the gravity environment for residents before declaring T3.","r":19},
  {"id":"T4","name":"T4 Industrial Base","layer":"outcome","year":2135,"frag":"maintain","sink":true,"rl":1,"effort":0,"orGroups":[["LUNART3","MARST3","FREET3"]],"desc":"At least one T3 settlement must replace core industrial assets from local feedstocks over decades. Verify its power systems, tools, precision controls and critical consumables through actual replacement cycles.","r":22},
  {"id":"T5","name":"T5 Civilization","layer":"outcome","year":2180,"frag":"maintain","sink":true,"rl":1,"effort":0,"desc":"Audit the remaining dependencies on Earth across medicine, life support, industry, knowledge and population. This scenario requires three generations of evidence, which may begin before T4. The date alone cannot establish independence.","r":24}
],

LINKS: [
  {"source":"LOGIC","target":"LAUNCH","type":"s","conf":"high","label":"tonnage gate"},
  {"source":"LOGIC","target":"RIGHTS","type":"s","conf":"high","label":"rights first"},
  {"source":"LOGIC","target":"FISCAL","type":"s","conf":"high","label":"closure accounts"},
  {"source":"STAND","target":"LAUNCH","type":"w","conf":"high","label":"cargo interfaces"},
  {"source":"STAND","target":"DEPOT","type":"s","conf":"high","label":"fluid standards"},
  {"source":"LAUNCH","target":"DEPOT","type":"s","conf":"high","label":"delivery cadence"},
  {"source":"DEPOT","target":"LUNARPORT","type":"s","conf":"high","label":"cislunar logistics"},
  {"source":"DEPOT","target":"MARSEDL","type":"w","conf":"high","label":"campaign mass"},
  {"source":"LUNARPORT","target":"MOONT2","type":"s","conf":"high","label":"continuous base"},
  {"source":"LAUNCH","target":"POWER","type":"w","conf":"high","label":"grid cargo"},
  {"source":"POWER","target":"MOONT2","type":"s","conf":"high","label":"continuous power"},
  {"source":"POWER","target":"ISRU","type":"s","conf":"high","label":"process energy"},
  {"source":"ISRU","target":"BUILD","type":"s","conf":"high","label":"local mass"},
  {"source":"ROBOT","target":"ISRU","type":"s","conf":"high","label":"autonomous uptime"},
  {"source":"ROBOT","target":"BUILD","type":"w","conf":"high","label":"construction labor"},
  {"source":"BUILD","target":"MACHINE","type":"s","conf":"high","label":"plant hardware"},
  {"source":"MACHINE","target":"WEAR","type":"s","conf":"high","label":"critical spares"},
  {"source":"MACHINE","target":"ELECT","type":"s","conf":"high","label":"test equipment"},
  {"source":"WEAR","target":"ECLSS","type":"f","conf":"high","label":"later local spares"},
  {"source":"ISRU","target":"ECLSS","type":"s","conf":"high","label":"replace losses"},
  {"source":"POWER","target":"ECLSS","type":"s","conf":"high","label":"firm load"},
  {"source":"ECLSS","target":"FOOD","type":"s","conf":"high","label":"water/air"},
  {"source":"FOOD","target":"MICROBE","type":"s","conf":"high","label":"ecosystem control"},
  {"source":"MICROBE","target":"LUNART3","type":"s","conf":"high","label":"ecological gate"},
  {"source":"MICROBE","target":"MARST3","type":"s","conf":"high","label":"ecological gate"},
  {"source":"MICROBE","target":"FREET3","type":"s","conf":"high","label":"ecological gate"},
  {"source":"ECLSS","target":"MARST2","type":"s","conf":"high","label":"resupply gap"},
  {"source":"RAD","target":"LUNART3","type":"s","conf":"high","label":"lifetime dose"},
  {"source":"RAD","target":"MARST3","type":"s","conf":"high","label":"lifetime dose"},
  {"source":"RAD","target":"FREET3","type":"s","conf":"high","label":"lifetime dose"},
  {"source":"GRAV","target":"LUNART3","type":"s","conf":"high","label":"0.16 g evidence"},
  {"source":"GRAV","target":"MARST3","type":"s","conf":"high","label":"0.38g evidence"},
  {"source":"GRAV","target":"AGHAB","type":"f","conf":"high","label":"rotation hedge"},
  {"source":"AGHAB","target":"FREET3","type":"s","conf":"high","label":"~1g option"},
  {"source":"MED","target":"PHARMA","type":"s","conf":"high","label":"sterile supply"},
  {"source":"MED","target":"MARST2","type":"s","conf":"high","label":"no evacuation"},
  {"source":"PHARMA","target":"MARST3","type":"s","conf":"high","label":"medical closure"},
  {"source":"MED","target":"LUNART3","type":"s","conf":"high","label":"local care"},
  {"source":"MED","target":"FREET3","type":"s","conf":"high","label":"local care"},
  {"source":"PHARMA","target":"T5","type":"s","conf":"high","label":"local medicines"},
  {"source":"MARKET","target":"FISCAL","type":"s","conf":"high","label":"public budget"},
  {"source":"FISCAL","target":"LUNART3","type":"s","conf":"high","label":"funded services"},
  {"source":"FISCAL","target":"MARST3","type":"s","conf":"high","label":"funded services"},
  {"source":"FISCAL","target":"FREET3","type":"s","conf":"high","label":"funded services"},
  {"source":"FISCAL","target":"CAPITAL","type":"s","conf":"high","label":"replacement capex"},
  {"source":"CAPITAL","target":"T4","type":"s","conf":"high","label":"endogenous finance"},
  {"source":"RIGHTS","target":"ADMIN","type":"s","conf":"high","label":"civil base"},
  {"source":"ADMIN","target":"MOONT2","type":"s","conf":"high","label":"base law"},
  {"source":"ADMIN","target":"MARST2","type":"s","conf":"high","label":"emergency powers"},
  {"source":"ADMIN","target":"CHARTER","type":"s","conf":"high","label":"representation"},
  {"source":"CHARTER","target":"LUNART3","type":"s","conf":"high","label":"legitimacy"},
  {"source":"CHARTER","target":"MARST3","type":"s","conf":"high","label":"local authority"},
  {"source":"CHARTER","target":"FREET3","type":"s","conf":"high","label":"resident rights"},
  {"source":"CHARTER","target":"CORRIDOR","type":"w","conf":"high","label":"node control"},
  {"source":"CORRIDOR","target":"T5","type":"s","conf":"high","label":"inter-polity rules"},
  {"source":"MARSEDL","target":"MARST2","type":"s","conf":"high","label":"cargo before crew"},
  {"source":"MARST2","target":"MARST3","type":"s","conf":"high","label":"persistent base"},
  {"source":"MOONT2","target":"LUNART3","type":"s","conf":"high","label":"T2 to T3"},
  {"source":"LUNART3","target":"T4","type":"w","conf":"high","label":"lunar route"},
  {"source":"MARST3","target":"T4","type":"w","conf":"high","label":"Mars route"},
  {"source":"FREET3","target":"T4","type":"w","conf":"high","label":"orbital route"},
  {"source":"T4","target":"T5","type":"s","conf":"high","label":"industrial autonomy"},
  {"source":"ELECT","target":"T4","type":"s","conf":"high","label":"controls closure"},
  {"source":"POWER","target":"AGHAB","type":"w","conf":"low","label":"structure energy"},
  {"source":"BUILD","target":"AGHAB","type":"s","conf":"high","label":"pressure structures"},
  {"source":"WEAR","target":"T4","type":"s","conf":"high","label":"critical supplies"},
  {"source":"MACHINE","target":"LUNART3","type":"s","conf":"high","label":"local repairs"},
  {"source":"MACHINE","target":"MARST3","type":"s","conf":"high","label":"local repairs"},
  {"source":"MACHINE","target":"FREET3","type":"s","conf":"high","label":"local repairs"},
  {"source":"MARST3","target":"CORRIDOR","type":"f","conf":"low","label":"trade rules"}
],

SHADOW: [
  {"source":"LAUNCH","target":"MOONT2","label":"transport theater"},
  {"source":"MARKET","target":"FISCAL","label":"single customer"},
  {"source":"ADMIN","target":"CHARTER","label":"company town"},
  {"source":"GRAV","target":"T5","label":"premature births"},
  {"source":"MACHINE","target":"T4","label":"3D-printing myth"},
  {"source":"CORRIDOR","target":"T5","label":"chokepoint monopoly"},
  {"source":"ELECT","target":"T4","label":"Earth-only controls"}
],

PILLARS: [
  {"id":"P-TRANS","name":"Transport corridor","sub":"Getting tonnage there reliably","nodes":["LAUNCH","STAND","DEPOT","LUNARPORT","MARSEDL"]},
  {"id":"P-IND","name":"Industry and machine ecology","sub":"Making, fixing and replacing things locally","nodes":["POWER","ISRU","ROBOT","BUILD","MACHINE","WEAR","ELECT"]},
  {"id":"P-LIFE","name":"Life support and medicine","sub":"Keeping people and ecosystems alive without resupply","nodes":["ECLSS","FOOD","MICROBE","RAD","GRAV","MED","PHARMA"]},
  {"id":"P-ECON","name":"Economy and law","sub":"Paying for it and governing it","nodes":["MARKET","FISCAL","CAPITAL","RIGHTS","ADMIN","CHARTER","CORRIDOR"]},
  {"id":"P-TIER","name":"Settlement tiers","sub":"The closure test and the tiers it gates","nodes":["LOGIC","MOONT2","MARST2","AGHAB","LUNART3","MARST3","FREET3","T4","T5"]}
],

RISK: [],

TREE: {
  "LAUNCH": [
    [
      "Routine delivered tonnage",
      "Hundreds of tonnes a year delivered beyond LEO on schedule",
      [
        "!E|Test turnaround and cargo handling on reusable launch vehicles",
        "!M|Measure delivered tonnage, schedule slips and cost per delivered kilogram"
      ]
    ],
    [
      "Fleet resilience",
      "A fleet stand-down delays cargo by weeks, not years",
      [
        "!P|Require two independent launch providers for critical cargo",
        "E|Common payload adapters so cargo can switch vehicles"
      ]
    ],
    [
      "Crew transport",
      "Crew rotation and rescue flights routine",
      [
        "E|Human-rated vehicles with abort to Earth or safe haven"
      ]
    ]
  ],
  "STAND": [
    [
      "Open interface standards",
      "Docking, fluid, power and data interfaces published and shared",
      [
        "!P|Agree open docking, fluid-transfer and data standards across agencies and firms",
        "!E|Reference hardware for standard connectors"
      ]
    ],
    [
      "Rescue interoperability",
      "Each crew route has a compatible safe haven and a tested rescue procedure",
      [
        "P|Mutual rescue agreements with common rescue interfaces"
      ]
    ]
  ],
  "DEPOT": [
    [
      "Transfer at scale",
      "Hundreds of tonnes of cryogen transferred in orbit",
      [
        "!E|Orbital propellant-transfer demonstrations",
        "E|Zero-boil-off tanks and active cooling"
      ]
    ],
    [
      "Operate as a service",
      "Depot runs with metering, maintenance and paying customers",
      [
        "F|Anchor-customer contracts for propellant delivery",
        "M|Metering and custody-transfer standards"
      ]
    ]
  ],
  "LUNARPORT": [
    [
      "Repeatable landing",
      "Precision landing at a prepared pad, repeated safely",
      [
        "!E|Precision-landing guidance and hazard avoidance",
        "E|Sintered landing pads to control ejecta"
      ]
    ],
    [
      "Port operations",
      "Cargo unloaded, stored and moved by standard equipment",
      [
        "E|Cranes, roads and storage for surface logistics",
        "R|Dust mitigation for seals, optics and suits"
      ]
    ],
    [
      "Inspection",
      "Every landing and cargo transfer inspected and logged",
      [
        "P|Port inspection and safety regulation"
      ]
    ]
  ],
  "MARSEDL": [
    [
      "Heavy landing technology",
      "A 20-tonne reference payload reaches the designated landing zone on Mars",
      [
        "!R|Supersonic retropropulsion and large aeroshells",
        "E|Full-scale entry tests at Earth and Mars"
      ]
    ],
    [
      "Cargo before crew",
      "Several cargo landings succeed before crew commits",
      [
        "P|Require repeated successful cargo landings before committing crew"
      ]
    ]
  ],
  "POWER": [
    [
      "Firm surface power",
      "Continuous power with reserve through night and dust storms",
      [
        "!E|Fission surface power demonstration",
        "E|Storage for lunar night (regenerative fuel cells, thermal)"
      ]
    ],
    [
      "Grid, not a generator",
      "Black-start, redundancy and local repair of the grid",
      [
        "E|Microgrid with redundancy and black-start",
        "R|Process-heat supply for industry"
      ]
    ]
  ],
  "ISRU": [
    [
      "Prove the reserve",
      "Ore grade, extractable quantity and contamination measured",
      [
        "!E|Prospecting rovers and drills at lunar poles",
        "!R|Characterise ice form and distribution from orbit"
      ]
    ],
    [
      "Extract and process",
      "Water and oxygen produced continuously at useful scale",
      [
        "E|Ice extraction and electrolysis pilot plant",
        "E|Oxygen from regolith"
      ]
    ],
    [
      "Certify output",
      "Locally made propellant and water certified for use",
      [
        "P|Quality standards for in-situ products"
      ]
    ]
  ],
  "ROBOT": [
    [
      "Uptime in harsh environments",
      "Autonomous machines run months with remote-only support",
      [
        "!R|Robots that tolerate dust, radiation and thermal cycling",
        "E|Field repair and spares management by robots"
      ]
    ],
    [
      "Evidence of reliability",
      "Public uptime and recovery records",
      [
        "M|Standard logs for autonomous operations"
      ]
    ]
  ],
  "BUILD": [
    [
      "Local bulk material",
      "Shielding, pads and roads made from local material",
      [
        "!R|Regolith sintering and additive construction",
        "E|Construction robots for bulk earthworks"
      ]
    ],
    [
      "Pressure structures",
      "Pressure vessels built locally to a certified code",
      [
        "P|Construction codes and inspection for off-world structures",
        "E|Non-destructive inspection of local structures"
      ]
    ]
  ],
  "MACHINE": [
    [
      "Machine tools and metrology",
      "Local machine shop maintains precision and calibration",
      [
        "R|Machine tools that build machine tools from local stock",
        "E|Metrology and calibration chain off-Earth"
      ]
    ],
    [
      "Quality system",
      "Heat treatment, NDE and traceable quality records",
      [
        "P|Quality management for off-world manufacturing"
      ]
    ]
  ],
  "WEAR": [
    [
      "Critical consumables list",
      "Every seal, lubricant, membrane and sterilant catalogued with a local source plan",
      [
        "!M|Build the bill of critical consumables for a base",
        "R|Local synthesis of lubricants, polymers and membranes"
      ]
    ],
    [
      "Spares strategy",
      "No single missing part can idle a system",
      [
        "E|Spares inventory and substitution rules"
      ]
    ]
  ],
  "ELECT": [
    [
      "Ordinary electronics locally",
      "Controls, sensors and power devices made locally",
      [
        "R|Simple semiconductor and PCB production at small scale",
        "E|Test and packaging equipment"
      ]
    ],
    [
      "Design for local manufacture",
      "Controls designed around parts that can be made locally",
      [
        "E|Mature-node reference designs for settlement equipment"
      ]
    ]
  ],
  "ECLSS": [
    [
      "Close water and air",
      "Separate water and oxygen budgets balance through a simulated resupply gap, including leakage, consumables and equipment outages",
      [
        "!E|Test water and oxygen recycling systems together through extended outages",
        "R|Brine processing and trace-contaminant control"
      ]
    ],
    [
      "Local make-up",
      "Losses replaced from local resources",
      [
        "E|Link life support to in-situ water and oxygen"
      ]
    ]
  ],
  "FOOD": [
    [
      "Grow complete nutrition",
      "A crew fed for a year from local production",
      [
        "!R|Controlled-environment crops for partial gravity",
        "R|Microbial and fermentation food systems"
      ]
    ],
    [
      "Nutrient cycling",
      "N, P, K and S recycled from waste",
      [
        "R|Closed nutrient recovery from waste streams"
      ]
    ],
    [
      "Crop resilience",
      "Recovery from crop disease without Earth help",
      [
        "E|Seed banks and redundant growing modules"
      ]
    ]
  ],
  "MICROBE": [
    [
      "Monitor the ecosystem",
      "Microbial drift detected before failure",
      [
        "!M|Continuous microbiome and toxin monitoring in habitats"
      ]
    ],
    [
      "Control it",
      "Biofilms and imbalances corrected routinely",
      [
        "R|Microbial ecology management protocols"
      ]
    ]
  ],
  "RAD": [
    [
      "Shelter from solar events",
      "Storm shelters protect everyone in time",
      [
        "!E|Solar-event forecasting and shelter design"
      ]
    ],
    [
      "Population dose limits",
      "Lifetime radiation standards for residents, children included",
      [
        "R|Galactic cosmic ray biology in long-term studies",
        "P|Population radiation standards (not astronaut limits)",
        "E|Regolith and water shielding for habitats"
      ]
    ]
  ],
  "GRAV": [
    [
      "Mammal evidence",
      "Multigenerational mammal studies at 0.16 g and 0.38 g",
      [
        "!R|Rodent breeding studies in partial gravity (orbital centrifuge)",
        "R|Lunar surface animal studies"
      ]
    ],
    [
      "Human evidence",
      "Long-duration human health data at partial gravity",
      [
        "R|Crew health studies on the Moon"
      ]
    ],
    [
      "Reproductive health policy",
      "An independent review identifies evidence gaps and safeguards for reproductive health",
      [
        "P|Review evidence with residents, clinicians and ethics specialists"
      ]
    ]
  ],
  "MED": [
    [
      "Autonomous clinical care",
      "Surgery and critical care possible without evacuation",
      [
        "!R|Telemedicine and AI-assisted diagnosis for delayed communication",
        "E|Compact surgical and imaging equipment"
      ]
    ],
    [
      "Public health",
      "Local epidemiology, quarantine and triage rules",
      [
        "P|Ethical triage and public-health rules for isolated settlements"
      ]
    ]
  ],
  "PHARMA": [
    [
      "Essential formulary locally",
      "Essential medicines made locally with quality control",
      [
        "R|On-demand small-batch drug synthesis",
        "E|Sterile supply and quality-control lab"
      ]
    ],
    [
      "Shelf life",
      "Medicines survive radiation and time in storage",
      [
        "!R|Drug stability studies in space conditions"
      ]
    ]
  ],
  "MARKET": [
    [
      "Sell services in space",
      "Power, propellant, comms and logistics sold to multiple customers",
      [
        "!F|Commercial service contracts in cislunar space",
        "P|Government as anchor customer, not sole customer"
      ]
    ],
    [
      "Diverse customers",
      "No single customer above half of revenue",
      [
        "M|Track customer concentration"
      ]
    ]
  ],
  "FISCAL": [
    [
      "Public budget",
      "Local services and insurance funded without discretionary Earth subsidy",
      [
        "P|Local taxation and fee system",
        "F|Insurance for settlement operations"
      ]
    ],
    [
      "Depreciation accounting",
      "Asset replacement funded from income",
      [
        "M|Settlement accounts with depreciation"
      ]
    ]
  ],
  "CAPITAL": [
    [
      "Local credit",
      "Local investment replaces productive assets",
      [
        "F|Local banking and credit institutions"
      ]
    ],
    [
      "Retained earnings",
      "Enterprises reinvest profits locally",
      [
        "P|Rules that let local firms own and reinvest"
      ]
    ]
  ],
  "RIGHTS": [
    [
      "Guaranteed essentials",
      "Air, water, shelter and care guaranteed regardless of employer",
      [
        "!P|Draft a residents’ rights charter before residence",
        "P|Separate life support from employment contracts"
      ]
    ],
    [
      "Exit rights",
      "Residents can leave at a safe travel window and receive support while waiting",
      [
        "P|Fund return passage and interim support independently of employers"
      ]
    ]
  ],
  "ADMIN": [
    [
      "Base governance",
      "Representation, inspections and transparent rationing",
      [
        "P|Base administration with resident representation",
        "P|Emergency powers with review and sunset"
      ]
    ]
  ],
  "CHARTER": [
    [
      "Local polity",
      "Residents approve a charter and can use local courts, taxation and public services",
      [
        "P|Civil charter with courts and public services"
      ]
    ],
    [
      "External relations",
      "The charter specifies authority to negotiate and enforce external agreements",
      [
        "P|Define representation and a process for recognising other jurisdictions"
      ]
    ]
  ],
  "CORRIDOR": [
    [
      "Govern the chokepoints",
      "Ports, depots, relays and rescue under shared rules",
      [
        "P|Corridor governance for ports, depots and navigation",
        "P|Anti-monopoly rules for critical infrastructure"
      ]
    ]
  ],
  "LOGIC": [
    [
      "Score by the weakest gate",
      "Every plan scored on all closure dimensions",
      [
        "!M|Closure scorecard for each settlement plan",
        "!P|Programme reviews that reject tonnage-only metrics"
      ]
    ]
  ],
  "MOONT2": [
    [
      "Continuous occupancy",
      "A lunar base occupied year-round",
      [
        "E|Habitats, safe havens and surface power",
        "E|Test local water and oxygen production alongside imported reserves"
      ]
    ],
    [
      "Survive interruptions",
      "Base survives months without resupply",
      [
        "M|Interruption drills and consumables margins"
      ]
    ]
  ],
  "MARST2": [
    [
      "No-evacuation operations",
      "The base operates without resupply or evacuation between planned cargo arrivals",
      [
        "E|Local water, oxygen and propellant",
        "E|Autonomous medicine and repair"
      ]
    ],
    [
      "Supply resilience",
      "The base can account for critical supplies and repairs if a cargo shipment fails",
      [
        "E|Rehearse a missed delivery using reserve stock and local production"
      ]
    ]
  ],
  "AGHAB": [
    [
      "Large rotating structure",
      "A rotating pressure habitat maintains its target gravity during routine operations and a simulated repair",
      [
        "R|Structural design and spin dynamics",
        "E|Assembly from lunar or asteroid material"
      ]
    ],
    [
      "Test at small scale",
      "Tether or small spin experiment with animals",
      [
        "!R|Artificial gravity experiments in orbit"
      ]
    ]
  ],
  "LUNART3": [
    [
      "All gates pass",
      "The site passes food, water, repair, medical, radiation, gravity, fiscal and civil rights checks",
      [
        "M|Audit lunar settlement against every closure gate",
        "P|Resident legitimacy through the civil charter"
      ]
    ]
  ],
  "MARST3": [
    [
      "Autonomy through light-time delay",
      "Local food, repair, clinical care, finances and government withstand a supply gap, with radiation and gravity risks independently reviewed",
      [
        "M|Audit Mars settlement against every closure gate",
        "P|Demographic plan for a growing population"
      ]
    ]
  ],
  "FREET3": [
    [
      "Habitat settlement",
      "A rotating settlement passes local food, repair, clinical, radiation, gravity, budget and governance checks",
      [
        "E|Pressure-volume construction at scale",
        "P|Habitat charter and rights"
      ]
    ]
  ],
  "T4": [
    [
      "Replace the industrial core",
      "A T3 site documents decades of local replacement of power systems, tools, electronics and critical consumables",
      [
        "M|Track share of capital replaced from local feedstocks",
        "E|Close the remaining imports list item by item"
      ]
    ]
  ],
  "T5": [
    [
      "No Earth-only dependency",
      "Three generations of records show that the community can sustain essential functions without relying on Earth",
      [
        "M|Audit life, medicine, industry, knowledge and demographic dependencies",
        "P|Three-generation evidence gate before declaring independence"
      ]
    ]
  ]
}
});
