// Shared across all three views. Years belong to this scenario.
registerPlan({
MAP: {
  "file": "icp_goal_tree_longevity.html",
  "title": "Longevity Goal Tree",
  "rev": "Decomposition of the Longevity Blueprint (Rev C) · 60 goals",
  "root": "Open-ended healthy human life",
  "colGoal": "Blueprint goal",
  "lede": "Each goal distinguishes present evidence from a future milestone. “Start now” includes research, policy and engineering work. Experimental interventions still need clinical validation.",
  "nowLabel": "Work that can begin in 2026",
  "noteLabel": "Blueprint note",
  "sinkLabel": "Irreducible sink or end state",
  "key": "longevity",
  "diagram": "longevity_immortality_blueprint.html",
  "heading": "Longevity Escape Velocity / Human Immortality",
  "yearLabel": "Scenario year",
  "columnEnds": [2026, 2032, 2038, 2042, 2045, 2048, 2050, 2055, 2075, 2110, 2200],
  "ticks": [
    2025,
    2035,
    2050,
    2075,
    2100,
    2150,
    2200
  ],
  "revision": "C",
  "summary": "What would it take to extend healthy life indefinitely? The time axis expands the early decades."
},

LAYERS: {
  "premise": {
    "name": "Premise / continuity target",
    "color": "#e94560"
  },
  "measure": {
    "name": "Measure / predict",
    "color": "#6b8299"
  },
  "bio": {
    "name": "Repair aging biology",
    "color": "#3a97a6"
  },
  "defense": {
    "name": "Suppress lethal disease",
    "color": "#5bb4b8"
  },
  "replace": {
    "name": "Replace body modules",
    "color": "#2a9d8f"
  },
  "hybrid": {
    "name": "Hybrid embodiment",
    "color": "#7a84a0"
  },
  "neural": {
    "name": "Protect the original brain",
    "color": "#e08b3e"
  },
  "digital": {
    "name": "Digital substrate options",
    "color": "#7b6bf0"
  },
  "governance": {
    "name": "Safety / institutions",
    "color": "#f0688a"
  },
  "outcome": {
    "name": "Survival states",
    "color": "#e0322f"
  }
},

NODES: [
  {"id":"TARGET","name":"Open-Ended Survival Target","layer":"premise","year":2026,"frag":"solve","sink":false,"rl":5,"effort":2,"desc":"Can people keep their health and independence as they age? Track expected years in good health, functional ability and all-cause mortality in a defined population. Survival alone misses disability and treatment burden.","evidence":"definition","r":24},
  {"id":"IDENTITY","name":"Personal Continuity Contract","layer":"premise","year":2026,"frag":"maintain","sink":true,"rl":2,"effort":0,"desc":"Specify what must survive: the original living brain, a gradual hybrid transition, or an informational successor. A clone and a software copy are not silently counted as the same person.","evidence":"definition","r":19},
  {"id":"BASE","name":"Longitudinal Personal Baseline","layer":"measure","year":2026,"frag":"maintain","sink":false,"rl":7,"effort":3,"desc":"Start with clinical history, function and established risk measures. Research cohorts can test whether repeat imaging or molecular profiles add enough predictive value to justify their cost and harms.","evidence":"deployed-partial","r":16,"source":["Aging biomarker validation","https://pubmed.ncbi.nlm.nih.gov/38355974/"]},
  {"id":"ENDPOINT","name":"Validated Aging Endpoints","layer":"measure","year":2032,"frag":"maintain","sink":false,"rl":4,"effort":2,"desc":"Use outcomes that matter to people, such as independent daily function and survival. A biological clock can stand in for an outcome only if treatment-induced changes reliably predict clinical benefit in that setting.","evidence":"human-experimental","r":18,"source":["Geroscience trial endpoints","https://pubmed.ncbi.nlm.nih.gov/36260264/"]},
  {"id":"DETECT","name":"Pre-Symptomatic Detection","layer":"measure","year":2032,"frag":"maintain","sink":false,"rl":5,"effort":3,"desc":"Earlier diagnosis can make survival after diagnosis look longer without changing the date of death. Compare illness and deaths in screened and unscreened groups, counting false alarms, overdiagnosis and treatment harms.","evidence":"emerging","r":17,"source":["NCI screening evidence","https://www.cancer.gov/about-cancer/screening/hp-screening-overview-pdq"]},
  {"id":"TWIN","name":"Causal Physiological Twin","layer":"measure","year":2042,"frag":"maintain","sink":false,"rl":2,"effort":2,"desc":"Test whether a model predicts interactions among therapies and organs in new patients. Compare its predictions with simpler models and record when uncertainty is too high to guide a decision.","evidence":"speculative-bridge","r":17},
  {"id":"CONTROL","name":"Closed-Loop Rejuvenation Control","layer":"measure","year":2050,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"A future controller would need reliable signals, evidence of net benefit and safe stopping rules. Some interventions cannot be reversed, so monitoring alone cannot make them safe.","evidence":"speculative-bridge","r":20},
  {"id":"PREV","name":"Conventional Risk Suppression","layer":"bio","year":2026,"frag":"maintain","sink":false,"rl":8,"effort":3,"desc":"Vaccination, exercise, nutrition, sleep, blood-pressure control and evidence-based prevention buy runway. The bridge starts with medicine that already works.","evidence":"deployed","r":15},
  {"id":"SENO","name":"Senescent-Cell Control","layer":"bio","year":2038,"frag":"maintain","sink":false,"rl":4,"effort":2,"desc":"The aim is to remove harmful senescent cells while preserving tissue repair. In a phase 2 study of 60 postmenopausal women, the primary bone-resorption outcome did not differ significantly between groups. Effects on healthy lifespan remain uncertain.","evidence":"human-experimental","r":16,"source":["Phase 2 bone study","https://pubmed.ncbi.nlm.nih.gov/38956196/"]},
  {"id":"PROT","name":"Proteostasis / Waste Clearance","layer":"bio","year":2040,"frag":"maintain","sink":false,"rl":3,"effort":2,"desc":"Restore autophagy, lysosomal function and extracellular waste clearance. A long-lived cell needs garbage collection that does not decay.","evidence":"preclinical","r":16},
  {"id":"MITO","name":"Mitochondrial Renewal","layer":"bio","year":2042,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Replace dysfunctional mitochondria, repair mitochondrial genomes and stabilize energy signaling across tissues.","evidence":"preclinical","r":16},
  {"id":"ECM","name":"Matrix / Crosslink Repair","layer":"bio","year":2045,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Repair stiffened extracellular matrix, fibrosis and long-lived molecular damage. Rejuvenated cells cannot rescue a mechanically old scaffold alone.","evidence":"speculative-bridge","r":15},
  {"id":"STEM","name":"Stem-Cell Reservoir Reset","layer":"bio","year":2045,"frag":"maintain","sink":false,"rl":3,"effort":2,"desc":"The goal is to restore depleted cell populations without disrupting how tissues regulate growth. Tumour risk and long-term function would both need follow-up.","evidence":"preclinical","r":17},
  {"id":"EPIGEN","name":"Partial Epigenetic Reprogramming","layer":"bio","year":2048,"frag":"maintain","sink":false,"rl":3,"effort":2,"desc":"A phase 1 study of ER-100 in optic nerve disease focuses on safety and tolerability. It cannot establish whole-body rejuvenation or longer life. Preserving cell identity and checking for long-term harm remain essential.","evidence":"human-experimental","r":20,"source":["ER-100 trial registry","https://clinicaltrials.gov/study/NCT07290244"]},
  {"id":"NANO","name":"Molecular Repair Systems","layer":"bio","year":2075,"frag":"maintain","sink":false,"rl":1,"effort":1,"desc":"This hypothetical system would inspect and repair damaged molecules inside living cells. Whether it could distinguish damage from normal variation across many tissues remains open.","evidence":"conjectural","r":17},
  {"id":"STACK","name":"Multi-Damage Rejuvenation Stack","layer":"bio","year":2055,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Multiple forms of damage may interact. Test whether a combination improves function beyond its best single component, accounting for interactions, repeated exposure and cumulative harm.","evidence":"speculative-bridge","r":23},
  {"id":"IMMUNE","name":"Programmable Immune Renewal","layer":"defense","year":2042,"frag":"maintain","sink":false,"rl":3,"effort":2,"desc":"Restoring immune function would require durable protection against disease while preserving tolerance to the body’s own tissues.","evidence":"speculative-bridge","r":18},
  {"id":"CANCER","name":"Adaptive Cancer Suppression","layer":"defense","year":2050,"frag":"maintain","sink":true,"rl":3,"effort":3,"desc":"Earlier detection and treatment would need to reduce deaths while limiting harm to healthy tissue. Evolving resistance could erode benefits over time.","evidence":"speculative-bridge","r":22},
  {"id":"VASC","name":"Vascular Event Control","layer":"defense","year":2040,"frag":"maintain","sink":false,"rl":5,"effort":3,"desc":"Track whether prevention reduces strokes, heart attacks and vascular disability. Improvements in imaging or laboratory markers alone may miss harms or fail to translate into better outcomes.","evidence":"emerging","r":17},
  {"id":"NEUROD","name":"Neurodegeneration Control","layer":"defense","year":2055,"frag":"maintain","sink":true,"rl":2,"effort":2,"desc":"Prevent or reverse proteinopathy, synapse loss, vascular injury and maladaptive inflammation before memories are destroyed.","evidence":"speculative-bridge","r":20},
  {"id":"PATH","name":"Programmable Pathogen Defense","layer":"defense","year":2042,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"Rapid vaccines, broad antivirals, engineered antibodies and surveillance suppress evolving infections. Long life multiplies exposure time.","evidence":"emerging","r":18},
  {"id":"CELLBANK","name":"Autologous Cell Bank","layer":"replace","year":2032,"frag":"maintain","sink":false,"rl":6,"effort":2,"desc":"Some cell types can be stored for specific clinical purposes. Whether banking cells early improves later access to safe, functional replacement tissue is a separate research question.","evidence":"deployed-partial","r":16},
  {"id":"XENO","name":"Gene-Edited Xenograft Organs","layer":"replace","year":2038,"frag":"maintain","sink":false,"rl":4,"effort":2,"desc":"A pig kidney has been transplanted into a living human. To establish durable benefit, researchers must track organ function, rejection, infection and recipient survival over years.","evidence":"human-experimental","r":18,"source":["Kidney transplant case report","https://pubmed.ncbi.nlm.nih.gov/39927618/"]},
  {"id":"ARTORG","name":"Durable Artificial Organs","layer":"replace","year":2045,"frag":"maintain","sink":false,"rl":6,"effort":2,"desc":"Mechanical or biohybrid modules replace bounded functions. Reliability, infection, clotting, power and maintenance dominate the lifetime bill.","evidence":"deployed-partial","r":18},
  {"id":"REGEN","name":"In-Situ Tissue Regeneration","layer":"replace","year":2048,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Repair tissues without whole-organ replacement by activating local cells, delivering engineered cells or rebuilding niches.","evidence":"preclinical","r":18},
  {"id":"BIOPRINT","name":"Vascularized Printed Organs","layer":"replace","year":2055,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Build perfused, innervated, immune-compatible organs at human scale. Printing shape is easier than printing maturation and decades of function.","evidence":"speculative-bridge","r":19},
  {"id":"CLONET","name":"Clone-Derived Tissues","layer":"replace","year":2050,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Nuclear transfer or equivalent developmental programs could produce matched tissues. Genomic age, epigenetic state and tumor risk still require correction.","evidence":"speculative-bridge","r":15},
  {"id":"REPROCLONE","name":"Reproductive Clone","layer":"replace","year":2050,"frag":"maintain","sink":true,"rl":2,"effort":0,"desc":"A cloned human would be a new person with a shared genome, not a replacement vessel or continuation of the donor.","evidence":"conjectural","r":14},
  {"id":"MODBODY","name":"Serviceable Body Platform","layer":"replace","year":2065,"frag":"maintain","sink":false,"rl":2,"effort":1,"orGroups":[["ARTORG","XENO","REGEN","BIOPRINT"]],"desc":"Organs, tissues and devices become scheduled modules with compatible interfaces. A body stops being a sealed appliance.","evidence":"conjectural","r":23},
  {"id":"SENSOR","name":"Implant Sensor Mesh","layer":"hybrid","year":2038,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"Continuous biochemical, electrical and mechanical sensing closes gaps between clinic visits. False alarms and security become medical risks.","evidence":"emerging","r":16},
  {"id":"DELIVERY","name":"Closed-Loop Drug Delivery","layer":"hybrid","year":2038,"frag":"maintain","sink":false,"rl":7,"effort":3,"desc":"Implants or engineered cells dose therapies from live measurements. Control software becomes part of the pharmacology.","evidence":"deployed-partial","r":17},
  {"id":"BCI","name":"Bidirectional Neural Interface","layer":"hybrid","year":2045,"frag":"maintain","sink":false,"rl":4,"effort":3,"desc":"A human study showed that tactile feedback could improve control of a robotic arm. Reliable two-way communication over decades would also require stable signals and long-term safety.","evidence":"human-experimental","r":20,"source":["Robotic arm study","https://pubmed.ncbi.nlm.nih.gov/34016775/"]},
  {"id":"ROBOT","name":"Robotic Body Support","layer":"hybrid","year":2042,"frag":"maintain","sink":false,"rl":6,"effort":3,"desc":"Exoskeletons, prostheses and autonomous care systems preserve agency while biology is repaired.","evidence":"deployed-partial","r":17},
  {"id":"TELE","name":"Remote Robotic Embodiment","layer":"hybrid","year":2055,"frag":"maintain","sink":false,"rl":3,"effort":2,"desc":"A living brain controls remote bodies and environments. Telepresence reduces exposure but does not make the brain replaceable.","evidence":"speculative-bridge","r":17},
  {"id":"HYBRID","name":"Hybrid Biological Embodiment","layer":"hybrid","year":2075,"frag":"maintain","sink":false,"rl":1,"effort":1,"desc":"Biology, implants and robotic modules form one serviceable organism. Every interface adds an attack surface and a maintenance contract.","evidence":"conjectural","r":21},
  {"id":"BRAINBASE","name":"Brain Integrity Baseline","layer":"neural","year":2032,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"Track structure, function, vasculature and cognition before loss is obvious. Personal continuity needs a protected reference trajectory.","evidence":"emerging","r":17},
  {"id":"NEUROREPAIR","name":"Neurovascular / Glial Repair","layer":"neural","year":2050,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Repair blood-brain barrier, glia, myelin, vessels and local immune ecology while preserving learned circuitry.","evidence":"speculative-bridge","r":19},
  {"id":"MEMPROS","name":"Memory Repair Prosthesis","layer":"neural","year":2055,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Researchers have studied whether stimulation helps people remember specific material during a task. This leaves open whether everyday memory can be restored or personal memories preserved.","evidence":"human-experimental","r":18,"source":["Human memory study","https://pubmed.ncbi.nlm.nih.gov/29589592/"]},
  {"id":"CONNSAMP","name":"Personal Connectome Sampling","layer":"neural","year":2065,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Repeatedly infer wiring, cell states and dynamics in the living brain at finer resolution. A static wiring map omits much of the computation.","evidence":"conjectural","r":18},
  {"id":"PRESERVE","name":"Reversible Whole-Brain Preservation","layer":"neural","year":2090,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"Pause metabolism while retaining the physical basis of memory, then restore function. Today, structural preservation and biological revival are separate achievements.","evidence":"conjectural","r":20},
  {"id":"ORIGBRAIN","name":"Original-Brain Indefinite Maintenance","layer":"neural","year":2100,"frag":"maintain","sink":true,"rl":1,"effort":0,"desc":"Continuously repair the same living brain without destructive scanning or discontinuity. This is the strictest route to survival of the original person.","evidence":"conjectural","r":23},
  {"id":"LIFEREC","name":"Lifelong Cognitive Record","layer":"digital","year":2026,"frag":"maintain","sink":false,"rl":6,"effort":2,"desc":"Record language, decisions, memories and preferences. The archive can train a successor model but does not capture the living causal process.","evidence":"deployed-partial","r":15},
  {"id":"BEHTWIN","name":"Behavioral Digital Twin","layer":"digital","year":2038,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"A model predicts the person's responses from accumulated data. Resemblance is not evidence of subjective continuity.","evidence":"emerging","r":17},
  {"id":"BRAINMODEL","name":"Multiscale Brain Model","layer":"digital","year":2075,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Link molecules, cells, circuits, body signals and learning across scales. A connectome without dynamics is a street map without traffic.","evidence":"conjectural","r":19},
  {"id":"MOLSCAN","name":"Molecular Whole-Brain Scan","layer":"digital","year":2100,"frag":"solve","sink":false,"rl":1,"effort":0,"desc":"Acquire the state required for emulation at sufficient resolution and speed. Destructive scanning creates a copy branch unless continuity is solved separately.","evidence":"conjectural","r":20},
  {"id":"EMU","name":"Validated Whole-Brain Emulation","layer":"digital","year":2130,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"An emulation reproduces memories, learning, personality and open-ended behavior under adversarial tests. Validation cannot directly prove subjective identity.","evidence":"conjectural","r":23},
  {"id":"GRADUAL","name":"Gradual Neural Replacement","layer":"digital","year":2130,"frag":"maintain","sink":false,"rl":1,"effort":0,"desc":"Replace neural function incrementally while the system remains active. It offers a continuity argument, not a settled proof.","evidence":"conjectural","r":21},
  {"id":"COPY","name":"Digital Successor / Copy","layer":"digital","year":2140,"frag":"maintain","sink":true,"rl":1,"effort":0,"desc":"The copy may preserve information and social function. Whether the original survives is a philosophical and empirical question, not a file-format choice.","evidence":"identity-conditional","r":20},
  {"id":"REG","name":"Aging Indication / Regulation","layer":"governance","year":2032,"frag":"maintain","sink":false,"rl":3,"effort":1,"desc":"Define the population, clinical benefit and follow-up for each proposed claim. Disease-specific studies can proceed while regulators and researchers assess broader claims about aging.","evidence":"institutional","r":16,"source":["FDA guidance on endpoints","https://www.fda.gov/media/183631/download#page=38"]},
  {"id":"TRIALS","name":"Combinatorial Trial System","layer":"governance","year":2038,"frag":"maintain","sink":false,"rl":2,"effort":1,"desc":"Adaptive platform trials test sequences and combinations across long horizons. The one-drug, one-disease template is too slow for a coupled failure.","evidence":"speculative-bridge","r":19},
  {"id":"BIOSEC","name":"Biosecurity / Containment","layer":"governance","year":2032,"frag":"maintain","sink":true,"rl":3,"effort":1,"desc":"Powerful delivery, editing and immune technologies are dual-use. A longevity stack that raises extinction risk defeats its own objective.","evidence":"institutional","r":18},
  {"id":"ACCESS","name":"Scalable Access","layer":"governance","year":2045,"frag":"maintain","sink":true,"rl":2,"effort":1,"desc":"Manufacturing, workforce and financing must scale beyond a protected elite. Scarcity can convert medicine into political instability.","evidence":"institutional","r":18},
  {"id":"NEURORIGHTS","name":"Neurorights / Copy Law","layer":"governance","year":2045,"frag":"maintain","sink":true,"rl":2,"effort":0,"desc":"Protect mental privacy, consent, cognitive liberty and the legal status of emulations, forks and restored persons.","evidence":"institutional","r":18},
  {"id":"INSTIT","name":"Century-Scale Institutions","layer":"governance","year":2050,"frag":"maintain","sink":true,"rl":1,"effort":0,"desc":"Maintenance, identity records, safety audits and rights must survive firms, states and technical generations. Immortality is partly an uptime problem.","evidence":"institutional","r":21},
  {"id":"BRIDGE","name":"Bridge Survival","layer":"outcome","year":2038,"frag":"maintain","sink":false,"rl":5,"effort":2,"desc":"Prevention may help more people stay healthy long enough to benefit from later treatments. Count demonstrated improvements separately from benefits that depend on future discoveries.","evidence":"scenario","r":18},
  {"id":"LEV","name":"Candidate Longevity Escape Velocity","layer":"outcome","year":2060,"frag":"maintain","sink":false,"rl":1,"effort":1,"desc":"This map uses a healthspan threshold. Each year, new care must add more than one expected healthy year relative to unchanged care. Subtract harms and account for access. For example, 1.2 years gained against one year spent leaves 0.2 years ahead. A one-off gain cannot establish a sustained trend.","evidence":"scenario","r":24,"source":["Original hypothesis","https://journals.plos.org/plosbiology/article?id=10.1371%2Fjournal.pbio.0020187"]},
  {"id":"NEGSEN","name":"Engineered Negligible Senescence","layer":"outcome","year":2080,"frag":"maintain","sink":false,"rl":1,"effort":1,"desc":"Test whether mortality risk and loss of function change very little with age across a prespecified age range. Even a flat death rate can be high. A temporary gain in life expectancy would not establish this state.","evidence":"scenario","r":21,"source":["Definition in animal studies","https://pubmed.ncbi.nlm.nih.gov/11295516/"]},
  {"id":"OPENBIO","name":"Open-Ended Biological Life","layer":"outcome","year":2110,"frag":"maintain","sink":true,"rl":1,"effort":0,"desc":"The same living person would retain function through recurring repair. Track all-cause risk over a stated horizon, including failures of care. Finite follow-up cannot establish indefinite survival.","evidence":"scenario","r":23},
  {"id":"SUBCONT","name":"Substrate-Independent Continuity","layer":"outcome","year":2160,"frag":"maintain","sink":true,"rl":1,"effort":0,"desc":"This scenario requires a defensible criterion for continued personal identity after a change of substrate. Passing behavioural tests alone leaves that question unresolved.","evidence":"identity-conditional","r":22},
  {"id":"IMMORT","name":"Operational Immortality","layer":"outcome","year":2200,"frag":"maintain","sink":true,"rl":1,"effort":0,"orGroups":[["OPENBIO","SUBCONT"]],"desc":"This limit case combines continuity and a very small residual risk. If the annual probability of death stays at 0.1%, the chance of surviving 1,000 years is about 37% (0.999 raised to 1,000). Even that small risk compounds.","evidence":"limit-state","r":27}
],

LINKS: [
  {"source":"TARGET","target":"BASE","type":"s","conf":"high","label":"defines what to measure"},
  {"source":"TARGET","target":"PREV","type":"s","conf":"high","label":"buys runway"},
  {"source":"TARGET","target":"REG","type":"w","conf":"high","label":"frames proposed claims"},
  {"source":"IDENTITY","target":"BRAINBASE","type":"s","conf":"high","label":"protect the original"},
  {"source":"IDENTITY","target":"NEURORIGHTS","type":"s","conf":"high","label":"sets rights"},
  {"source":"IDENTITY","target":"GRADUAL","type":"w","conf":"low","label":"continuity criterion"},
  {"source":"BASE","target":"ENDPOINT","type":"s","conf":"high","label":"longitudinal validation"},
  {"source":"BASE","target":"DETECT","type":"s","conf":"high","label":"personal drift"},
  {"source":"BASE","target":"TWIN","type":"w","conf":"high","label":"calibration data"},
  {"source":"ENDPOINT","target":"TRIALS","type":"s","conf":"high","label":"measures benefit and harm"},
  {"source":"DETECT","target":"CONTROL","type":"s","conf":"high","label":"error signal"},
  {"source":"TWIN","target":"CONTROL","type":"w","conf":"low","label":"predicts interaction"},
  {"source":"CONTROL","target":"STACK","type":"s","conf":"low","label":"coordinates dose"},
  {"source":"SENSOR","target":"DETECT","type":"f","conf":"high","label":"adds later monitoring"},
  {"source":"DELIVERY","target":"CONTROL","type":"s","conf":"high","label":"actuator"},
  {"source":"PREV","target":"BRIDGE","type":"s","conf":"high","label":"reduces near-term hazard"},
  {"source":"SENO","target":"STACK","type":"w","conf":"low","label":"candidate cell clearance"},
  {"source":"PROT","target":"STACK","type":"w","conf":"low","label":"candidate waste clearance"},
  {"source":"MITO","target":"STACK","type":"w","conf":"low","label":"possible energy support"},
  {"source":"ECM","target":"STACK","type":"w","conf":"low","label":"repairs scaffold"},
  {"source":"STEM","target":"STACK","type":"w","conf":"low","label":"candidate cell renewal"},
  {"source":"EPIGEN","target":"STACK","type":"w","conf":"low","label":"possible regulatory reset"},
  {"source":"NANO","target":"STACK","type":"f","conf":"low","label":"possible later repair"},
  {"source":"STACK","target":"LEV","type":"s","conf":"low","label":"repeated rejuvenation"},
  {"source":"STACK","target":"IMMUNE","type":"f","conf":"low","label":"later immune support"},
  {"source":"STEM","target":"REGEN","type":"s","conf":"high","label":"replacement cells"},
  {"source":"EPIGEN","target":"REGEN","type":"w","conf":"low","label":"restores competence"},
  {"source":"SENSOR","target":"NANO","type":"w","conf":"low","label":"targets repair"},
  {"source":"DETECT","target":"CANCER","type":"s","conf":"high","label":"finds clones early"},
  {"source":"DETECT","target":"VASC","type":"s","conf":"high","label":"finds instability"},
  {"source":"DETECT","target":"NEUROD","type":"s","conf":"high","label":"pre-loss warning"},
  {"source":"IMMUNE","target":"CANCER","type":"s","conf":"high","label":"immune surveillance"},
  {"source":"IMMUNE","target":"PATH","type":"s","conf":"high","label":"adaptive defense"},
  {"source":"PATH","target":"LEV","type":"w","conf":"low","label":"may reduce infection losses"},
  {"source":"CANCER","target":"LEV","type":"w","conf":"low","label":"may reduce cancer losses"},
  {"source":"VASC","target":"LEV","type":"w","conf":"low","label":"may reduce vascular losses"},
  {"source":"NEUROD","target":"LEV","type":"w","conf":"low","label":"may protect cognition"},
  {"source":"NEUROREPAIR","target":"NEUROD","type":"w","conf":"low","label":"may limit neural injury"},
  {"source":"CELLBANK","target":"REGEN","type":"s","conf":"high","label":"autologous supply"},
  {"source":"CELLBANK","target":"BIOPRINT","type":"w","conf":"high","label":"seed cells"},
  {"source":"CELLBANK","target":"CLONET","type":"w","conf":"low","label":"matched genome"},
  {"source":"CLONET","target":"REPROCLONE","type":"w","conf":"low","label":"shared developmental tools"},
  {"source":"XENO","target":"MODBODY","type":"s","conf":"low","label":"on-demand organs"},
  {"source":"ARTORG","target":"MODBODY","type":"s","conf":"high","label":"bounded functions"},
  {"source":"REGEN","target":"MODBODY","type":"s","conf":"low","label":"repairs in place"},
  {"source":"BIOPRINT","target":"MODBODY","type":"s","conf":"low","label":"custom organs"},
  {"source":"CLONET","target":"MODBODY","type":"w","conf":"low","label":"matched tissues"},
  {"source":"MODBODY","target":"LEV","type":"f","conf":"low","label":"sustains later gains"},
  {"source":"MODBODY","target":"NEGSEN","type":"s","conf":"low","label":"removes organ ceiling"},
  {"source":"ROBOT","target":"TELE","type":"s","conf":"high","label":"external body"},
  {"source":"BCI","target":"TELE","type":"s","conf":"low","label":"control channel"},
  {"source":"BCI","target":"MEMPROS","type":"s","conf":"high","label":"read / write"},
  {"source":"TELE","target":"HYBRID","type":"s","conf":"low","label":"decouples agency"},
  {"source":"MODBODY","target":"HYBRID","type":"s","conf":"low","label":"standard interfaces"},
  {"source":"HYBRID","target":"OPENBIO","type":"w","conf":"low","label":"reduces body hazard"},
  {"source":"BRAINBASE","target":"NEUROREPAIR","type":"s","conf":"high","label":"reference trajectory"},
  {"source":"BRAINBASE","target":"MEMPROS","type":"w","conf":"high","label":"functional baseline"},
  {"source":"BRAINBASE","target":"CONNSAMP","type":"w","conf":"low","label":"personal map"},
  {"source":"NEUROREPAIR","target":"ORIGBRAIN","type":"s","conf":"low","label":"repairs substrate"},
  {"source":"MEMPROS","target":"ORIGBRAIN","type":"w","conf":"low","label":"restores function"},
  {"source":"CONNSAMP","target":"PRESERVE","type":"w","conf":"low","label":"verifies structure"},
  {"source":"PRESERVE","target":"ORIGBRAIN","type":"w","conf":"low","label":"buys time for revival"},
  {"source":"ORIGBRAIN","target":"OPENBIO","type":"s","conf":"low","label":"same living person"},
  {"source":"LIFEREC","target":"BEHTWIN","type":"s","conf":"high","label":"training record"},
  {"source":"BEHTWIN","target":"BRAINMODEL","type":"w","conf":"low","label":"behavioral constraints"},
  {"source":"CONNSAMP","target":"BRAINMODEL","type":"s","conf":"low","label":"wiring + state"},
  {"source":"CONNSAMP","target":"MOLSCAN","type":"w","conf":"low","label":"resolution ladder"},
  {"source":"PRESERVE","target":"MOLSCAN","type":"s","conf":"low","label":"stabilizes specimen"},
  {"source":"BRAINMODEL","target":"EMU","type":"s","conf":"low","label":"simulation substrate"},
  {"source":"MOLSCAN","target":"EMU","type":"s","conf":"low","label":"personal state"},
  {"source":"EMU","target":"COPY","type":"s","conf":"low","label":"instantiates successor"},
  {"source":"BCI","target":"GRADUAL","type":"w","conf":"low","label":"incremental interface"},
  {"source":"MEMPROS","target":"GRADUAL","type":"s","conf":"low","label":"functional substitution"},
  {"source":"EMU","target":"GRADUAL","type":"w","conf":"low","label":"replacement modules"},
  {"source":"GRADUAL","target":"SUBCONT","type":"s","conf":"low","label":"continuity argument"},
  {"source":"COPY","target":"SUBCONT","type":"w","conf":"low","label":"only if identity holds"},
  {"source":"REG","target":"ENDPOINT","type":"f","conf":"high","label":"defines evidence standard"},
  {"source":"REG","target":"TRIALS","type":"w","conf":"high","label":"clarifies acceptable claims"},
  {"source":"TRIALS","target":"STACK","type":"s","conf":"high","label":"tests combinations"},
  {"source":"BIOSEC","target":"EPIGEN","type":"s","conf":"high","label":"requires safety review"},
  {"source":"BIOSEC","target":"IMMUNE","type":"s","conf":"high","label":"bounds dual use"},
  {"source":"BIOSEC","target":"NANO","type":"s","conf":"low","label":"contains repair agents"},
  {"source":"ACCESS","target":"LEV","type":"s","conf":"high","label":"makes state real"},
  {"source":"ACCESS","target":"OPENBIO","type":"s","conf":"low","label":"scales maintenance"},
  {"source":"NEURORIGHTS","target":"BCI","type":"s","conf":"high","label":"protects neural data"},
  {"source":"NEURORIGHTS","target":"EMU","type":"s","conf":"low","label":"status + consent"},
  {"source":"INSTIT","target":"LEV","type":"s","conf":"high","label":"keeps system online"},
  {"source":"INSTIT","target":"OPENBIO","type":"s","conf":"low","label":"century uptime"},
  {"source":"INSTIT","target":"SUBCONT","type":"s","conf":"low","label":"identity records"},
  {"source":"BRIDGE","target":"LEV","type":"s","conf":"low","label":"reaches next therapy"},
  {"source":"LEV","target":"NEGSEN","type":"w","conf":"low","label":"may extend repair window"},
  {"source":"NEGSEN","target":"OPENBIO","type":"s","conf":"low","label":"intrinsic hazard suppressed"},
  {"source":"OPENBIO","target":"IMMORT","type":"s","conf":"low","label":"same-person survival"},
  {"source":"ORIGBRAIN","target":"IMMORT","type":"s","conf":"low","label":"strict continuity"},
  {"source":"SUBCONT","target":"IMMORT","type":"s","conf":"low","label":"substrate resilience"},
  {"source":"LEV","target":"TRIALS","type":"f","conf":"low","label":"buys iteration time"},
  {"source":"NEGSEN","target":"DETECT","type":"f","conf":"low","label":"reveals new failure modes"},
  {"source":"EMU","target":"BRAINMODEL","type":"f","conf":"low","label":"simulation error"},
  {"source":"ENDPOINT","target":"LEV","type":"s","conf":"high","label":"defines healthy years"},
  {"source":"TRIALS","target":"LEV","type":"s","conf":"high","label":"tests net benefit"},
  {"source":"NEUROD","target":"ORIGBRAIN","type":"s","conf":"low","label":"protects learned function"}
],

SHADOW: [
  {"source":"EPIGEN","target":"CANCER","label":"loss of cell identity / tumor risk"},
  {"source":"IMMUNE","target":"PATH","label":"autoimmunity / immune escape"},
  {"source":"CONTROL","target":"CANCER","label":"selection pressure from repeated therapy"},
  {"source":"NANO","target":"BIOSEC","label":"programmable molecular dual use"},
  {"source":"BCI","target":"NEURORIGHTS","label":"mental privacy / coercion"},
  {"source":"EMU","target":"NEURORIGHTS","label":"copy exploitation / forced replication"},
  {"source":"PRESERVE","target":"NEURORIGHTS","label":"consent after incapacity"},
  {"source":"REPROCLONE","target":"ACCESS","label":"a person is not spare-parts inventory"},
  {"source":"SENSOR","target":"BIOSEC","label":"medical attack surface"},
  {"source":"MODBODY","target":"INSTIT","label":"vendor lock-in / abandonment"}
],

PILLARS: [
  {"id":"P-MEAS","name":"Measure and predict","sub":"Knowing what is failing and whether repair works","nodes":["TARGET","IDENTITY","BASE","ENDPOINT","DETECT","TWIN","CONTROL"]},
  {"id":"P-BIO","name":"Repair aging biology","sub":"Damage clearance, renewal and reprogramming","nodes":["PREV","SENO","PROT","MITO","ECM","STEM","EPIGEN","NANO","STACK"]},
  {"id":"P-DEF","name":"Suppress lethal disease","sub":"The killers that rise with age","nodes":["IMMUNE","CANCER","VASC","NEUROD","PATH"]},
  {"id":"P-BODY","name":"Replace and augment the body","sub":"Organs, modules and hybrid embodiment","nodes":["CELLBANK","XENO","ARTORG","REGEN","BIOPRINT","CLONET","REPROCLONE","MODBODY","SENSOR","DELIVERY","BCI","ROBOT","TELE","HYBRID"]},
  {"id":"P-MIND","name":"Brain and digital continuity","sub":"Protecting the original brain, and the digital branches","nodes":["BRAINBASE","NEUROREPAIR","MEMPROS","CONNSAMP","PRESERVE","ORIGBRAIN","LIFEREC","BEHTWIN","BRAINMODEL","MOLSCAN","EMU","GRADUAL","COPY"]},
  {"id":"P-INST","name":"Institutions","sub":"Regulation, trials, safety, access and rights","nodes":["REG","TRIALS","BIOSEC","ACCESS","NEURORIGHTS","INSTIT"]},
  {"id":"P-OUT","name":"Survival states","sub":"From bridge survival to operational immortality","nodes":["BRIDGE","LEV","NEGSEN","OPENBIO","SUBCONT","IMMORT"]}
],

RISK: [
  "REPROCLONE"
],

TREE: {
  "TARGET": [
    [
      "Define the target quantitatively",
      "Population, comparator and time horizon defined for health and survival",
      [
        "!R|Model changes in expected healthy years relative to unchanged care",
        "!M|Publish age-specific mortality, function and uncertainty by cohort"
      ]
    ]
  ],
  "IDENTITY": [
    [
      "Continuity criteria",
      "Explicit criteria for what counts as the same person across routes",
      [
        "!R|Philosophy and neuroscience working group on continuity criteria",
        "P|Legal definitions distinguishing original, successor and copy"
      ]
    ]
  ],
  "BASE": [
    [
      "Personal baseline",
      "Clinical and functional baselines established with consent",
      [
        "!E|Build research cohorts to assess added value of molecular tests and imaging",
        "!F|Assess costs per clinically useful finding"
      ]
    ],
    [
      "Data infrastructure",
      "Personal data held securely and usable for research",
      [
        "!E|Consent-based longitudinal data platforms"
      ]
    ]
  ],
  "ENDPOINT": [
    [
      "Validated aging endpoints",
      "Treatment effects on a marker reliably predict clinical benefit for the proposed use",
      [
        "!R|Test candidate aging clocks against function, disease and survival",
        "!R|Compare treatment effects on markers and outcomes across trials"
      ]
    ],
    [
      "Regulatory acceptance",
      "Regulators accept a specific measure for a defined use and population",
      [
        "P|Qualification process for aging biomarkers"
      ]
    ]
  ],
  "DETECT": [
    [
      "Early detection",
      "Screening reduces illness or deaths enough to outweigh downstream harms",
      [
        "!R|Evaluate multi-cancer screening against usual care in trials",
        "!R|Assess blood tests for neurological and vascular risk in defined cohorts"
      ]
    ],
    [
      "Act on findings",
      "Clinical pathways for pre-symptomatic findings",
      [
        "P|Set follow-up criteria and monitor overdiagnosis and unnecessary procedures"
      ]
    ]
  ],
  "TWIN": [
    [
      "Physiological twin",
      "Patient model forecasts therapy interactions, prospectively calibrated",
      [
        "R|Mechanistic plus ML multi-organ models",
        "M|Prospective calibration against outcomes"
      ]
    ]
  ],
  "CONTROL": [
    [
      "Closed-loop rejuvenation",
      "Measure, intervene, verify and back off as a routine cycle",
      [
        "R|Control policies for dosing rejuvenation therapies",
        "E|Integration of sensing, twin and delivery"
      ]
    ]
  ],
  "PREV": [
    [
      "Use what works now",
      "Population adherence to proven prevention rises",
      [
        "!E|Scale blood-pressure, lipid and glucose control",
        "!P|Vaccination, exercise, sleep and nutrition programmes",
        "!M|Track healthy life expectancy by cohort"
      ]
    ]
  ],
  "SENO": [
    [
      "Targeted senolytics",
      "Trials show lasting functional benefit with acceptable repair and safety outcomes",
      [
        "!R|Human trials of senolytics by tissue",
        "R|Cell-type-specific senolytic delivery"
      ]
    ]
  ],
  "PROT": [
    [
      "Restore clearance",
      "Autophagy and lysosomal function restored in humans",
      [
        "!R|Autophagy enhancers in trials",
        "R|Extracellular aggregate clearance"
      ]
    ]
  ],
  "MITO": [
    [
      "Mitochondrial renewal",
      "Dysfunctional mitochondria replaced or repaired in tissue",
      [
        "!R|Mitochondrial transplantation and mitophagy induction",
        "R|Mitochondrial genome editing"
      ]
    ]
  ],
  "ECM": [
    [
      "Scaffold repair",
      "Crosslinks and fibrosis reversed",
      [
        "R|Enzymes that break glucosepane crosslinks",
        "R|Anti-fibrotic matrix remodelling"
      ]
    ]
  ],
  "STEM": [
    [
      "Progenitor reset",
      "Stem-cell reservoirs replenished without cancer",
      [
        "!R|Hematopoietic and muscle stem-cell rejuvenation",
        "R|Niche restoration"
      ]
    ]
  ],
  "EPIGEN": [
    [
      "Safe partial reprogramming",
      "Youthful regulation restored without losing cell identity",
      [
        "!M|Track the ER-100 safety study in optic nerve disease",
        "R|Assess tissue-specific benefit and preservation of cell identity",
        "M|Track long-term adverse outcomes, including tumours"
      ]
    ]
  ],
  "NANO": [
    [
      "Molecular repair",
      "Molecular machines repair cells in situ",
      [
        "R|Precursor tools: targeted nanoparticles and DNA machines"
      ]
    ]
  ],
  "STACK": [
    [
      "Combine therapies",
      "Combined care outperforms the best single component after accounting for harms",
      [
        "R|Combination studies in animals",
        "P|Trial designs for combinations"
      ]
    ],
    [
      "Run as a service",
      "Rejuvenation delivered as scheduled maintenance",
      [
        "E|Clinical service model for repeated rejuvenation"
      ]
    ]
  ],
  "IMMUNE": [
    [
      "Immune renewal",
      "Thymic output and repertoire restored",
      [
        "!R|Thymus regeneration trials",
        "R|Hematopoietic rejuvenation"
      ]
    ],
    [
      "Tolerance",
      "Renewal without autoimmunity",
      [
        "R|Tolerance-preserving immune engineering"
      ]
    ]
  ],
  "CANCER": [
    [
      "Continuous surveillance",
      "Evolving clones detected and eliminated routinely",
      [
        "!R|Test whether liquid biopsy monitoring improves patient outcomes",
        "!R|Programmable cell therapies for solid tumours"
      ]
    ],
    [
      "Evolution-aware therapy",
      "Therapies anticipate resistance",
      [
        "R|Adaptive dosing to delay resistance"
      ]
    ]
  ],
  "VASC": [
    [
      "Prevent vascular events",
      "Fewer major vascular events than with standard prevention, with acceptable harms",
      [
        "!R|Compare imaging-guided prevention with established risk assessment",
        "!R|Gene therapy for lipid control"
      ]
    ],
    [
      "Microvascular health",
      "Capillary loss reversed",
      [
        "R|Microvascular regeneration"
      ]
    ]
  ],
  "NEUROD": [
    [
      "Stop neurodegeneration",
      "Proteinopathy halted before memory loss",
      [
        "!R|Pre-symptomatic trials for Alzheimer’s and Parkinson’s",
        "R|Clearance of multiple proteinopathies together"
      ]
    ],
    [
      "Protect synapses",
      "Synapse loss prevented",
      [
        "R|Synaptic protection and glial modulation"
      ]
    ]
  ],
  "PATH": [
    [
      "Broad pathogen defence",
      "Broad-spectrum vaccines and antivirals available",
      [
        "!R|Broad-spectrum antivirals and universal vaccines",
        "!E|Surveillance for emerging pathogens"
      ]
    ]
  ],
  "CELLBANK": [
    [
      "Bank cells early",
      "Quality-controlled autologous cells banked before old age",
      [
        "!R|Evaluate the added value and risks of personal cell banks",
        "P|Quality standards for personal cell banks"
      ]
    ]
  ],
  "XENO": [
    [
      "Durable xenografts",
      "Gene-edited pig organs function for years",
      [
        "!M|Track long-term recipient and graft outcomes in clinical studies",
        "R|Control rejection and zoonotic risk"
      ]
    ]
  ],
  "ARTORG": [
    [
      "Durable devices",
      "Artificial organs last decades with low complication rates",
      [
        "!E|Next-generation artificial hearts and kidneys",
        "R|Biohybrid organ modules"
      ]
    ]
  ],
  "REGEN": [
    [
      "Regenerate in place",
      "Tissues repaired without transplantation",
      [
        "!R|In-vivo regeneration therapies",
        "R|Engineered cell delivery to niches"
      ]
    ]
  ],
  "BIOPRINT": [
    [
      "Printed organs",
      "Perfused, human-scale printed organs function after implant",
      [
        "R|Vascularisation of thick tissue",
        "R|Organ maturation protocols"
      ]
    ]
  ],
  "CLONET": [
    [
      "Matched tissues",
      "Tissues derived from matched cells with corrected epigenetic age",
      [
        "R|Developmental programmes for matched tissues",
        "R|Epigenetic age correction"
      ]
    ]
  ],
  "REPROCLONE": [
    [
      "Treat clones as persons",
      "Law and practice rule out clones as replacement bodies",
      [
        "!P|Legal prohibition on reproductive cloning for spare parts",
        "P|Ethics guidance separating tissue work from reproduction"
      ]
    ]
  ],
  "MODBODY": [
    [
      "Serviceable body",
      "Organs and devices use compatible interfaces and schedules",
      [
        "R|Interface standards for implants and organs",
        "P|Long-term vendor support obligations"
      ]
    ]
  ],
  "SENSOR": [
    [
      "Continuous sensing",
      "Implanted sensors track biochemistry between visits",
      [
        "!E|Multi-analyte implantable sensors",
        "E|Secure device communication"
      ]
    ]
  ],
  "DELIVERY": [
    [
      "Closed-loop dosing",
      "Implants dose drugs from live measurements",
      [
        "!E|Closed-loop delivery beyond insulin",
        "P|Regulation of control software as medicine"
      ]
    ]
  ],
  "BCI": [
    [
      "Stable neural interface",
      "High-bandwidth read/write stable for decades",
      [
        "!R|Evaluate bidirectional interfaces in clinical studies",
        "R|Long-term biocompatibility"
      ]
    ]
  ],
  "ROBOT": [
    [
      "Preserve agency",
      "Exoskeletons, prostheses and care robots keep people independent",
      [
        "!E|Affordable assistive robotics",
        "E|Autonomous care systems"
      ]
    ]
  ],
  "TELE": [
    [
      "Remote embodiment",
      "A living brain controls remote bodies usefully",
      [
        "R|Low-latency teleoperation with sensory feedback"
      ]
    ]
  ],
  "HYBRID": [
    [
      "Integrated organism",
      "Biology, implants and modules maintained as one system",
      [
        "R|Systems engineering for hybrid bodies",
        "P|Security and maintenance obligations"
      ]
    ]
  ],
  "BRAINBASE": [
    [
      "Brain reference trajectory",
      "Structure, function and cognition tracked from midlife",
      [
        "!R|Test whether imaging improves risk assessment beyond cognitive measures",
        "!M|Personal brain-health records"
      ]
    ]
  ],
  "NEUROREPAIR": [
    [
      "Repair brain support tissue",
      "Blood-brain barrier, glia, myelin and vessels repaired",
      [
        "R|Remyelination and glial rejuvenation",
        "R|Blood-brain barrier repair"
      ]
    ]
  ],
  "MEMPROS": [
    [
      "Memory prosthesis",
      "Closed-loop devices restore encoding and recall",
      [
        "!R|Hippocampal prosthesis trials",
        "R|Circuit replacement"
      ]
    ]
  ],
  "CONNSAMP": [
    [
      "Map the living brain",
      "Repeated high-resolution inference of personal wiring and state",
      [
        "R|Non-invasive high-resolution brain imaging",
        "R|Inference of connectivity from dynamics"
      ]
    ]
  ],
  "PRESERVE": [
    [
      "Reversible preservation",
      "Whole-brain preservation with demonstrated revival",
      [
        "R|Organ cryopreservation and rewarming (kidney first)",
        "R|Structural preservation validated for memory"
      ]
    ]
  ],
  "ORIGBRAIN": [
    [
      "Maintain the same brain",
      "Continuous repair without discontinuity",
      [
        "R|Integrate neurorepair, protection and replacement of support cells"
      ]
    ]
  ],
  "LIFEREC": [
    [
      "Lifelong record",
      "Personal record of language, decisions and memories kept with consent",
      [
        "!E|Private lifelong record tools",
        "P|Ownership and inheritance rules for personal records"
      ]
    ]
  ],
  "BEHTWIN": [
    [
      "Behavioural twin",
      "Model predicts the person’s responses accurately",
      [
        "!R|Personal models trained on lifelong records",
        "M|Tests of predictive fidelity"
      ]
    ]
  ],
  "BRAINMODEL": [
    [
      "Multiscale model",
      "Molecules to circuits linked in one validated model",
      [
        "R|Whole-brain models of small organisms (fly, mouse)",
        "R|Links between scales"
      ]
    ]
  ],
  "MOLSCAN": [
    [
      "State capture",
      "Scanning at emulation-sufficient resolution and speed",
      [
        "R|Expansion microscopy and connectomics at scale"
      ]
    ]
  ],
  "EMU": [
    [
      "Validated emulation",
      "Emulation passes adversarial behavioural tests",
      [
        "R|Emulate small nervous systems end to end",
        "M|Validation protocols for emulations"
      ]
    ]
  ],
  "GRADUAL": [
    [
      "Incremental replacement",
      "Neural function replaced piece by piece while active",
      [
        "R|Functional replacement of small circuits"
      ]
    ]
  ],
  "COPY": [
    [
      "Rules for copies",
      "Legal and ethical status of digital successors defined",
      [
        "P|Copy and fork law",
        "R|Criteria for successor identity claims"
      ]
    ]
  ],
  "REG": [
    [
      "Define clinical claims",
      "A review pathway specifies outcomes, target population and follow-up",
      [
        "!P|Discuss aging-related prevention endpoints with regulators",
        "!P|Plan post-market surveillance for preventive therapies"
      ]
    ]
  ],
  "TRIALS": [
    [
      "Platform trials",
      "Adaptive trials test combinations and sequences",
      [
        "!E|Longevity platform trial infrastructure",
        "F|Fund long-horizon trials"
      ]
    ]
  ],
  "BIOSEC": [
    [
      "Contain dual-use tools",
      "Editing, delivery and immune tools governed for misuse",
      [
        "!P|Biosecurity screening for delivery and editing tools",
        "E|Built-in safeguards in therapy platforms"
      ]
    ]
  ],
  "ACCESS": [
    [
      "Scale beyond an elite",
      "Therapies manufactured and financed at population scale",
      [
        "F|Financing models for preventive rejuvenation",
        "E|Scale manufacturing of cell and gene therapies",
        "P|Public coverage of proven therapies"
      ]
    ]
  ],
  "NEURORIGHTS": [
    [
      "Mental privacy and consent",
      "Neural data and cognitive liberty protected by law",
      [
        "!P|Neurorights legislation",
        "P|Legal status of emulations and restored persons"
      ]
    ]
  ],
  "INSTIT": [
    [
      "Century-scale institutions",
      "Maintenance, records and rights survive firms and states",
      [
        "P|Durable trusts for long-term care obligations",
        "E|Long-lived medical and identity records"
      ]
    ]
  ],
  "BRIDGE": [
    [
      "Reach the next therapy",
      "Measured gain in healthy years against current care, excluding hypothetical therapies",
      [
        "!M|Track healthy life added per cohort",
        "!E|Expand access to proven prevention and track outcomes"
      ]
    ]
  ],
  "LEV": [
    [
      "Escape velocity for a cohort",
      "Successive advances add more than one healthy year per elapsed year against unchanged care over a prespecified period",
      [
        "M|Compare net gains with a matched cohort, reporting uncertainty and selection bias",
        "P|Measure access gaps and include people unable to obtain treatment"
      ]
    ]
  ],
  "NEGSEN": [
    [
      "Negligible senescence",
      "Age-related increases in mortality and disability stay within prespecified limits",
      [
        "M|Estimate mortality and functional decline by age with uncertainty bounds"
      ]
    ]
  ],
  "OPENBIO": [
    [
      "Indefinite maintenance",
      "The same person retains function over repeated repair cycles during follow-up",
      [
        "M|Report all-cause risk, treatment burden and duration of observation"
      ]
    ]
  ],
  "SUBCONT": [
    [
      "Substrate transition",
      "Continuity across substrates under an accepted criterion",
      [
        "R|Resolve or bound the identity criterion"
      ]
    ]
  ],
  "IMMORT": [
    [
      "Operational immortality",
      "Identity criteria hold and cumulative risk stays within a declared limit for a stated horizon",
      [
        "M|Report survival over decades and centuries under alternative risk assumptions"
      ]
    ]
  ]
}
});
