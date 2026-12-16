// MACH1 architecture: every layer, platform, service, flow and scenario step.
// Ported word for word from the "MACH1 Platform Flows" page. Edit the content here;
// the diagrams in ./render.ts and the pages under docs/open/mach1/architecture/ read it.

export type Status = 'run' | 'des' | 'plan' | 'prop' | 'tbc'
export interface FlowNode { id: string; name: string; role: string; r: number; c: number; s: Status }
export interface FlowPoint { id: string; name: string; sub: string; r: number; key?: number; chk: string }
export type FlowEdge = [string, string, number, 'loop'?] | (string | number)[]
export interface Platform {
  id: string; group: string; tab: string; name: string; sum: string; cols: string[]
  nodes: FlowNode[]; ins: FlowPoint[]; outs: FlowPoint[]; edges: FlowEdge[]; steps: string[]; rule: string
}
export interface ArchItem { name: string; role: string; s: Status; flow?: string; svc?: [string, Status][] }
export interface Layer { id: string; name: string; sub: string; rows: { label?: string; items: string[] }[] }
export interface Enterprise { id: string; name: string; role: string; at: string; tbc?: number }
export interface ScenarioStep { ph: string; l: number; where: string; what: string; x: string; c: string; human?: number }

export const ST: Record<Status, string> = {run:'Running', des:'Designed', plan:'Planned', prop:'Proposed', tbc:'Status to confirm'};

export const P: Platform[] = [
/* ---------------- Gateway and Identity ---------------- */
{id:'gateway', group:'Gateway and Identity', tab:'Gateway and Identity', name:'Gateway and Identity',
 sum:'Every request and every agent tool call passes one gateway and one decision layer before it reaches a platform.',
 cols:['Admit','Decide','Equip'],
 nodes:[
  {id:'gw', name:'API and MCP gateway', role:'Tyk: authenticates, routes, checks the delegation chain', r:0,c:0,s:'run'},
  {id:'reg', name:'MCP registry', role:'which tools exist and who owns them', r:1,c:0,s:'run'},
  {id:'term', name:'TERMINUS', role:'is this tool call authorized, approved and clean?', r:0,c:1,s:'des'},
  {id:'cerbos', name:'Cerbos', role:'conditions and the final allow or deny', r:1,c:1,s:'tbc'},
  {id:'fga', name:'OpenFGA', role:'relationships, sharing and scopes', r:2,c:1,s:'plan'},
  {id:'broker', name:'Credential Broker', role:'BROKER: one scoped, short-lived handle per target', r:1,c:2,s:'plan'}],
 ins:[
  {id:'i1', name:'SuperApps and Donovan', sub:'user requests', r:0, key:1, chk:'User token from enterprise ICAM'},
  {id:'i2', name:'Agent Orchestration agents', sub:'MCP tool calls', r:1, key:1, chk:'On-behalf-of token naming the agent and the person'},
  {id:'i3', name:'Enterprise ICAM STS', sub:'identity and on-behalf-of tokens', r:2, chk:'Trusted issuer, audience and expiry'}],
 outs:[
  {id:'o2', name:'Provenance chain', sub:'MOIRAI: every decision and grant', r:0, chk:'Signed by the deciding service'},
  {id:'o1', name:'Platform APIs and MCP servers', sub:'Content Processing, Geospatial, Records, mission platforms', r:1, key:1, chk:'Scoped handle; responses screened by SCUDO'}],
 edges:[['i1','gw',1],['i2','gw',1],['i3','gw',1],['gw','reg',2],['gw','term',2],['reg','term',2],['term','cerbos',3],['cerbos','fga',3],['cerbos','broker',4],['broker','o1',5],['term','o2',6]],
 steps:['Requests from SuperApps and tool calls from Agent Orchestration agents reach the gateway carrying a user token or an ICAM on-behalf-of token.',
  'The gateway resolves the tool in the MCP registry, and TERMINUS checks the call against the session envelope and screening.',
  'Cerbos makes the decision, asking OpenFGA whether the relationship holds: this agent, for this person, on this resource.',
  'On allow, the Credential Broker issues a scoped, short-lived handle for that one target.',
  'The call leaves through the gateway to the platform API or MCP server.',
  'Every decision and grant is signed to the provenance chain.'],
 rule:'An agent’s authority is the intersection of what the person may do and what the task was granted, never the union of everything the agent has accumulated.'},

/* ---------------- SI orchestration ---------------- */
{id:'lumbra', group:'SI orchestration and assurance', tab:'Agent Orchestration', name:'Agent Orchestration',
 sum:'Plans, runs and evaluates agents, built on Lumbra. Agent Substrate and gVisor are planned beneath it for agent state and code isolation.',
 cols:['Plan','Run','Observe'],
 nodes:[
  {id:'neb', name:'Nebula', role:'orchestrates agents and records their actions', r:0,c:0,s:'run'},
  {id:'sub', name:'Agent Substrate', role:'restores agent state onto pre-warmed workers', r:0,c:1,s:'plan'},
  {id:'gv', name:'gVisor sandbox', role:'isolates code the agent writes, on Platforma', r:1,c:1,s:'plan'},
  {id:'astro', name:'Astrolabe', role:'evaluates agents before and during production', r:1,c:2,s:'run'}],
 ins:[
  {id:'i1', name:'Task requests', sub:'from Donovan and SuperApps, through the gateway', r:0, key:1, chk:'Gateway and Identity decision'},
  {id:'i2', name:'THEMIS controls', sub:'envelope, prompt, skills, model route (Agent Controls)', r:1, chk:'Versioned and approved in Agent Controls'},
  {id:'i3', name:'Prior context', sub:'SAGA, from MNEMOSYNE and TESSERA', r:2, chk:'Scope of the session; derived items inherit access'}],
 outs:[
  {id:'o1', name:'Tool calls', sub:'through the MCP gateway only', r:0, key:1, chk:'TERMINUS, Cerbos, Credential Broker'},
  {id:'o2', name:'Evaluations and telemetry', sub:'to Trust Calibration and Agent Conduct Monitoring', r:1, chk:'Tagged with agent and session identity'},
  {id:'o3', name:'Signed action events', sub:'to the provenance chain', r:2, key:1, chk:'Registered writer, per-service key'}],
 edges:[['i1','neb',1],['i2','neb',2],['i3','neb',2],['neb','sub',3],['sub','gv',4],['sub','o1',4],['sub','astro',5],['astro','o2',5],['neb','o3',5]],
 steps:['A task arrives from Donovan or a SuperApp through the gateway.',
  'Before planning, Agent Orchestration draws THEMIS controls: the capability envelope, the governed prompt and skills, the model route, and starting context.',
  'Nebula plans the work and dispatches the agent to Agent Substrate, which restores its state onto a pre-warmed worker.',
  'Code the agent writes runs inside gVisor. Every tool call leaves through the MCP gateway.',
  'Astrolabe evaluates the run, and Nebula signs each action to the provenance chain.'],
 rule:'Agent Orchestration runs agents and THEMIS governs them. Controls are called at the point of action, not only logged afterward. A parked agent’s saved state is memory at rest and falls under Memory Custody.'},

{id:'aias', group:'SI orchestration and assurance', tab:'Agent Controls', name:'Agent Controls',
 sum:'Bounds what an agent session may do, equips it with governed prompts, skills and models, and makes every write reversible.',
 cols:['Bound','Equip','Protect'],
 nodes:[
  {id:'cap', name:'SENTINEL-CAP', role:'Session Capability Bounding: spend, scope, time to live', r:0,c:0,s:'des'},
  {id:'saga', name:'SAGA', role:'Memory Orchestration: the context to start with', r:1,c:0,s:'des'},
  {id:'prom', name:'PROMETHEUS', role:'Prompt Repository: versioned, tested prompts', r:1,c:1,s:'des'},
  {id:'hec', name:'HECATE', role:'Model Routing: lawful, proven, affordable', r:2,c:1,s:'prop'},
  {id:'dae', name:'DAEDALUS', role:'Skill Registry: skills rated by real outcomes', r:3,c:1,s:'des'},
  {id:'rb', name:'ROLLBACK', role:'Reversibility and Snapshot: before every write', r:3,c:2,s:'des'}],
 ins:[
  {id:'i1', name:'Task intent', sub:'declared by the analyst, through Agent Orchestration', r:0, key:1, chk:'Analyst identity and session grant (AEGIS)'},
  {id:'i2', name:'Prior context', sub:'MNEMOSYNE lessons, TESSERA facts', r:1, chk:'Only what the session’s scope can see'},
  {id:'i3', name:'Budget and policy', sub:'PLUTUS budget, NOMOS policy', r:2, chk:'Current policy version'}],
 outs:[
  {id:'o1', name:'Handle request', sub:'to the Credential Broker', r:0, key:1, chk:'Minimum handles for the declared intent'},
  {id:'o2', name:'Rollback points', sub:'to the analyst, 72-hour window', r:1, chk:'Analyst review at session close'},
  {id:'o3', name:'Model calls', sub:'to the routed model endpoint', r:2, chk:'Route recorded with the model version'},
  {id:'o4', name:'Tool calls', sub:'through the MCP gateway', r:3, key:1, chk:'Snapshot taken and cost debited first'}],
 edges:[['i1','cap',1],['i3','cap',1],['cap','o1',2],['i2','saga',3],['saga','prom',3],['cap','hec',3],['hec','o3',3],['cap','dae',4],['dae','rb',5],['rb','o4',5],['rb','o2',6]],
 steps:['The analyst declares the task intent, and SENTINEL-CAP sets the envelope inside budget and policy.',
  'The envelope goes to the Credential Broker, which issues only the handles that intent needs.',
  'SAGA assembles prior context, PROMETHEUS supplies the governed prompt, and HECATE picks a lawful, proven, affordable model.',
  'DAEDALUS supplies tested skills, limited by the envelope.',
  'Before every write, ROLLBACK takes a snapshot; the tool call then leaves through the MCP gateway.',
  'At close, rollback points go to the analyst, who can reverse any unintended action within 72 hours.'],
 rule:'Agents never hold raw credentials, and every write can be undone. Agent Controls wraps Agent Orchestration; it is not a separate agent runtime. Formerly AIAS.'},

{id:'provenance', group:'SI orchestration and assurance', tab:'Provenance and Custody', name:'Provenance and Custody',
 sum:'A signed, tamper-evident record of every significant event, and the gate that decides what learned content may leave its scope.',
 cols:['Record','Derive','Release'],
 nodes:[
  {id:'moirai', name:'MOIRAI', role:'Provenance chain: signed, hash-chained, timestamped', r:0,c:0,s:'des'},
  {id:'codex', name:'CODEX', role:'Document Provenance: which sessions and sources made this', r:0,c:1,s:'des'},
  {id:'logos', name:'LOGOS', role:'Claim, Evidence and Execution Audit', r:1,c:1,s:'des'},
  {id:'mc', name:'Memory Custody', role:'promotion gate between scopes', r:2,c:2,s:'prop'}],
 ins:[
  {id:'i1', name:'Signed events', sub:'from every service and Agent Orchestration', r:0, key:1, chk:'Registered service accounts only'},
  {id:'i2', name:'Reasoning traces and claims', sub:'from model outputs', r:1, chk:'Bound to the session on the chain'},
  {id:'i3', name:'Promotion requests', sub:'lessons from MNEMOSYNE, SAGA, agent snapshots', r:2, key:1, chk:'Lineage to sources on the chain'}],
 outs:[
  {id:'o1', name:'Consumer package', sub:'provenance to IRIS and dissemination', r:0, chk:'Releasability (PROTEUS)'},
  {id:'o2', name:'Oversight reporting', sub:'audit and IOB queries', r:1, chk:'Role-gated, read only'},
  {id:'o3', name:'Promoted lessons', sub:'to the scoped TESSERA partition', r:2, key:1, chk:'Human approval recorded'},
  {id:'o4', name:'Timestamp authority', sub:'RFC 3161 external anchors', r:3, chk:'Hashes only, no content'}],
 edges:[['i1','moirai',1],['moirai','o4',1],['moirai','codex',2],['moirai','logos',3],['i2','logos',3],['moirai','mc',4],['i3','mc',4],['codex','o1',5],['logos','o2',5],['mc','o3',6]],
 steps:['Every service signs its events; MOIRAI hash-chains them and anchors each batch with an external timestamp.',
  'CODEX links finished documents to the sessions, claims and sources that made them.',
  'LOGOS records what the SI did and cited, kept apart from its self-reported rationale.',
  'Memory Custody takes promotion requests and checks lineage: abstract, screen, zero-context test, evidence threshold, human approval.',
  'Provenance travels with products to IRIS and answers oversight queries.',
  'Only approved lessons move up a scope, into the TESSERA partition.'],
 rule:'The chain proves records were not altered after writing; it does not prove they were true or complete. When access is revoked, the chain is walked backward to find everything derived.'},

{id:'trust', group:'SI orchestration and assurance', tab:'Trust Calibration', name:'Trust Calibration',
 sum:'Ties how much people rely on the SI to verified outcomes, profiles what each model can actually do, and characterizes uncertainty.',
 cols:['Evidence','Model','Signal'],
 nodes:[
  {id:'ale', name:'ALETHEIA', role:'Feedback and Ground Truth: weights real verification', r:0,c:0,s:'des'},
  {id:'nem', name:'NEMESIS', role:'Outcome Feedback: did the assessment hold up?', r:1,c:0,s:'des'},
  {id:'apo', name:'APORIA', role:'Capability Profiling: proven for this task type?', r:2,c:1,s:'prop'},
  {id:'lethe', name:'LETHE', role:'Out-of-Distribution Screening', r:3,c:1,s:'prop'},
  {id:'mimir', name:'MIMIR', role:'Trust Calibration: the reliance signal', r:0,c:2,s:'des'},
  {id:'tyche', name:'TYCHE', role:'Uncertainty Characterization', r:3,c:2,s:'des'}],
 ins:[
  {id:'i1', name:'Analyst verification', sub:'the ATHENA verification queue', r:0, key:1, chk:'Five-factor weighting against click-through'},
  {id:'i2', name:'Real-world outcomes', sub:'how assessments resolved', r:1, key:1, chk:'Unresolved cases stay in the denominator'},
  {id:'i3', name:'Evaluations and drift', sub:'Astrolabe evals, KRONOS changes', r:2, chk:'Model version on every result'},
  {id:'i4', name:'Live queries', sub:'from sessions and agents', r:3, chk:'Session scope (AEGIS)'}],
 outs:[
  {id:'o1', name:'Confidence signal', sub:'to the analyst in ATHENA', r:0, key:1, chk:'Per analyst, domain and model'},
  {id:'o2', name:'Calibration for consumers', sub:'to the IRIS package', r:1, chk:'Travels with the product'},
  {id:'o3', name:'Capability evidence', sub:'to HECATE model routing', r:2, chk:'Profiles by task type'},
  {id:'o4', name:'Uncertainty profile', sub:'to the analyst and IRIS', r:3, key:1, chk:'Three questions for the analyst'}],
 edges:[['i1','ale',1],['i2','nem',2],['nem','ale',2],['ale','mimir',3],['i3','apo',4],['apo','o3',4],['apo','mimir',4],['apo','tyche',5],['i4','lethe',5],['lethe','tyche',5],['mimir','o1',6],['mimir','o2',6],['tyche','o4',6]],
 steps:['Analysts verify claims in the queue; ALETHEIA weights each act so real checking counts and click-through does not.',
  'NEMESIS tracks whether assessments turned out right and feeds that ground truth to ALETHEIA.',
  'MIMIR turns verified outcomes into a calibrated reliance signal.',
  'APORIA profiles what each model has proven it can do; HECATE routes on it and MIMIR weighs it.',
  'LETHE flags queries outside what the model was evaluated on, and TYCHE characterizes the uncertainty.',
  'The confidence signal and uncertainty profile reach the analyst and travel with the product.'],
 rule:'Keep three measures separate: model accuracy, human reliance and evidence quality. Outcome feedback ships with resolution tracking from day one.'},

{id:'integrity', group:'SI orchestration and assurance', tab:'Inference Integrity', name:'Inference Integrity',
 sum:'Checks what goes into the SI and what comes out of it, and learns from every attack it sees.',
 cols:['Retrieve','Screen','Verify','Learn'],
 nodes:[
  {id:'hermes', name:'HERMES', role:'Retrieval Quality: the right material?', r:1,c:0,s:'des'},
  {id:'scudo', name:'SCUDO', role:'Adversarial Screening: injection or poisoning?', r:0,c:1,s:'des'},
  {id:'veritas', name:'VERITAS', role:'Corroboration: does the source say this?', r:2,c:2,s:'des'},
  {id:'hades', name:'HADES', role:'Adversarial Repository: attacks tried, caught, missed', r:1,c:3,s:'des'},
  {id:'kronos', name:'KRONOS', role:'Model Drift: what must be re-checked?', r:3,c:3,s:'des'}],
 ins:[
  {id:'i1', name:'Prompts and tool responses', sub:'from sessions and agents', r:0, key:1, chk:'Gateway and session scope'},
  {id:'i2', name:'Retrieved chunks', sub:'validity-weighted by KAIROS (Operational Research)', r:1, key:1, chk:'Access inherited from the source'},
  {id:'i4', name:'Draft response', sub:'model output before display', r:2, key:1, chk:'Bound to its session'},
  {id:'i5', name:'Model versions', sub:'from HECATE and the endpoints', r:3, chk:'Version and checksum'}],
 outs:[
  {id:'o1', name:'Cleared context', sub:'input and chunks to the model', r:0, key:1, chk:'Blocked chunks dropped, never shown'},
  {id:'o2', name:'Threat catalog', sub:'to SCUDO rules and the red team', r:1, chk:'Signed findings'},
  {id:'o5', name:'Claim badges', sub:'GRND, PARAM or SYNTH, per claim', r:2, key:1, chk:'Unsupported claims queued for verification'},
  {id:'o6', name:'Re-check alerts', sub:'to MIMIR, PROMETHEUS, DAEDALUS', r:3, chk:'Tied to the changed model version'}],
 edges:[['i2','hermes',1],['hermes','scudo',2],['i1','scudo',2],['scudo','o1',2],['i4','veritas',3],['veritas','o5',3],['scudo','hades',4],['hades','o2',4],['i5','kronos',5],['kronos','o6',5]],
 steps:['HERMES scores retrieval quality on results that arrive already weighted for validity by KAIROS in Operational Research.',
  'SCUDO screens prompts, tool responses and retrieved chunks; blocked chunks are dropped before the model sees them.',
  'VERITAS checks every claim in the draft against its cited source and badges it.',
  'HADES records every attack tried, caught or missed, and feeds the screening catalog.',
  'KRONOS detects model changes and triggers re-checks downstream.'],
 rule:'Screening is supplemental, not a security boundary: a missed injection must never expand what an agent can do. Temporal validity, knowledge currency and media authenticity moved to Operational Research (KAIROS), Indications and Warning (ARGUS) and Content Processing (EIDOLON).'},

{id:'governance', group:'SI orchestration and assurance', tab:'Policy and Oversight', name:'Policy and Oversight',
 sum:'Who may do what under which policy: admission, policy screening, spend, and agent conduct over time.',
 cols:['Admit','Screen','Account'],
 nodes:[
  {id:'aegis', name:'AEGIS', role:'Compartment and Classification Enforcement', r:0,c:0,s:'des'},
  {id:'nomos', name:'NOMOS', role:'Policy and Guardrails: policy and analytic standards', r:1,c:1,s:'des'},
  {id:'plutus', name:'PLUTUS', role:'Financial Governance: spend against budget', r:2,c:2,s:'des'},
  {id:'acm', name:'Agent Conduct Monitoring', role:'each agent, across sessions, against its purpose', r:3,c:2,s:'prop'}],
 ins:[
  {id:'i1', name:'Analyst sign-in', sub:'ICAM identity, clearance, conflicts', r:0, key:1, chk:'External clearance and CoI registries'},
  {id:'i2', name:'Prompts and outputs', sub:'every interaction', r:1, chk:'Session grant'},
  {id:'i4', name:'Token usage', sub:'from model calls', r:2, chk:'Attributed to team and session'},
  {id:'i5', name:'Agent event history', sub:'from the provenance chain', r:3, chk:'Read from the signed record'}],
 outs:[
  {id:'o1', name:'Scoped session grant', sub:'enforced by Cerbos and OpenFGA', r:0, key:1, chk:'Time-limited, revocable'},
  {id:'o2', name:'Policy verdicts', sub:'to TERMINUS and LOGOS', r:1, chk:'Policy version recorded'},
  {id:'o4', name:'Budget limits', sub:'to SENTINEL-CAP', r:2, chk:'Pause for the analyst near the bound'},
  {id:'o5', name:'Conduct findings', sub:'to HADES and oversight', r:3, chk:'Refusal never counted as safety'}],
 edges:[['i1','aegis',1],['aegis','o1',1],['aegis','nomos',2],['i2','nomos',2],['nomos','o2',2],['i4','plutus',3],['plutus','o4',3],['i5','acm',4],['acm','o5',4]],
 steps:['At sign-in, AEGIS checks clearance, compartments and conflicts and issues a scoped session grant.',
  'NOMOS screens inputs and outputs against policy and analytic standards.',
  'PLUTUS meters inference spend against budget and hands limits to capability bounding.',
  'Agent Conduct Monitoring reviews each agent’s history across sessions for drift from its declared purpose.'],
 rule:'Decisions run on the Gateway and Identity layer (OpenFGA and Cerbos); Policy and Oversight keeps the classification and policy meaning. Formerly AI Governance. Coalition releasability (PROTEUS) moved to Tasking and Dissemination.'},

/* ---------------- Mission platforms ---------------- */
{id:'opresearch', group:'Capability platforms', tab:'Operational Research', name:'Operational Research',
 sum:'Governed, auditable research: what has been done before, what the community learned, and a signed trail of every step.',
 cols:['Understand','Recall','Run'],
 nodes:[
  {id:'mirror', name:'MIRROR', role:'Requirement Similarity: worked this before?', r:0,c:0,s:'des'},
  {id:'ygg', name:'YGGDRASIL', role:'Ontology and Graph: one entity, every name', r:1,c:0,s:'des'},
  {id:'scribe', name:'SCRIBE', role:'Semantic Document Diff: what changed?', r:2,c:0,s:'des'},
  {id:'mnem', name:'MNEMOSYNE', role:'Institutional Knowledge: what we have learned', r:1,c:1,s:'des'},
  {id:'pythia', name:'PYTHIA', role:'Anticipatory Surfacing: see it before asking', r:2,c:1,s:'des'},
  {id:'oracle', name:'ORACLE', role:'Outcome Intelligence: where this may fail', r:3,c:1,s:'des'},
  {id:'stoa', name:'STOA', role:'Research Orchestration, on Agent Orchestration’s Nebula', r:0,c:2,s:'des'},
  {id:'kairos', name:'KAIROS', role:'Temporal Validity: still valid for this question?', r:4,c:1,s:'des'}],
 ins:[
  {id:'i1', name:'Requirement', sub:'from the requirements system or DIKE', r:0, key:1, chk:'Requester identity and compartment'},
  {id:'i2', name:'Entities and documents', sub:'TESSERA and the Stacks', r:1, chk:'Access inherited from sources'},
  {id:'i3', name:'Document versions', sub:'new editions of tracked sources', r:2, chk:'Source recorded on the chain'},
  {id:'i4', name:'Past outcomes', sub:'from NEMESIS', r:3, chk:'Resolved and unresolved cases'},
  {id:'i5', name:'Sources and supersession flags', sub:'from the Stacks ingest pipeline', r:4, chk:'Flags recorded at ingest'}],
 outs:[
  {id:'o1', name:'Methodology trail', sub:'signed, to CODEX', r:0, key:1, chk:'Every step, skill, source and conclusion'},
  {id:'o2', name:'Analyst checkpoints', sub:'approve each sub-question', r:1, key:1, chk:'Nothing proceeds without approval'},
  {id:'o3', name:'Proactive signals', sub:'to the analyst', r:2, chk:'Shown, never acted on alone'},
  {id:'o4', name:'Lessons for promotion', sub:'to Memory Custody', r:3, chk:'Stay in scope until approved'},
  {id:'o5', name:'Validity weighting', sub:'to THEMIS retrieval (HERMES)', r:4, chk:'Versioned, signed to the chain'}],
 edges:[['i1','mirror',1],['i2','ygg',2],['ygg','mnem',2],['i4','oracle',3],['mirror','oracle',3],['i5','kairos',3],['kairos','o5',3],['kairos','stoa',4],['mirror','stoa',4],['mnem','stoa',4],['oracle','stoa',4],['stoa','o2',4],['i3','scribe',5],['scribe','pythia',5],['mnem','pythia',5],['pythia','o3',5],['stoa','o1',6],['mnem','o4',6]],
 steps:['A requirement arrives, and MIRROR finds similar past requirements and how they went.',
  'YGGDRASIL resolves entities across their names, and MNEMOSYNE adds what the community has learned.',
  'ORACLE uses past outcomes to flag where this approach may fail, and KAIROS judges whether each source still holds for this question.',
  'STOA decomposes the requirement and runs each step, with an analyst checkpoint after each partial answer.',
  'SCRIBE tracks changes in sources, and PYTHIA surfaces what the analyst should see before asking.',
  'STOA signs the methodology trail to CODEX; new lessons go to Memory Custody.'],
 rule:'The analyst approves the decomposition and every partial answer. MNEMOSYNE keeps its lessons in a scoped partition of TESSERA, not its own store.'},

{id:'warning', group:'Capability platforms', tab:'Indications and Warning', name:'Indications and Warning',
 sum:'Seeing it coming: anomalies, trends and weak signals fused into strategic warning, and gaps passed to tasking.',
 cols:['Detect','Fuse','Warn'],
 nodes:[
  {id:'cass', name:'CASSANDRA', role:'Anomaly Detection: departing from pattern?', r:0,c:0,s:'des'},
  {id:'chronos', name:'CHRONOS', role:'Temporal Reasoning: where is this heading?', r:1,c:0,s:'des'},
  {id:'lacuna', name:'ARGUS-LACUNA', role:'Collection Gap: what coverage do we lack?', r:3,c:0,s:'des'},
  {id:'argus', name:'ARGUS', role:'Knowledge Currency: has the world moved on?', r:4,c:0,s:'des'},
  {id:'lach', name:'LACHESIS', role:'Weak Signal Fusion: do they add up?', r:0,c:1,s:'des'},
  {id:'janus', name:'JANUS', role:'Cross-Requirement Fusion: one problem?', r:2,c:1,s:'des'},
  {id:'sentinel', name:'SENTINEL', role:'Strategic Warning Synthesis', r:1,c:2,s:'des'}],
 ins:[
  {id:'i1', name:'Entity activity', sub:'YGGDRASIL graph and TESSERA', r:0, key:1, chk:'Compartment scope'},
  {id:'i2', name:'Trends over time', sub:'time series per entity and topic', r:1, chk:'Source and time recorded'},
  {id:'i3', name:'Open requirements', sub:'from MIRROR', r:2, chk:'Requester access'},
  {id:'i4', name:'Collection coverage', sub:'what sources and sensors cover', r:3, chk:'Gap stated, content not revealed'},
  {id:'i5', name:'Corpus and world events', sub:'what we hold against what is happening', r:4, chk:'Source and time recorded'}],
 outs:[
  {id:'o3', name:'Early signals', sub:'to PYTHIA', r:0, chk:'Shadow mode until gated'},
  {id:'o1', name:'Strategic warning', sub:'to senior analysts and IRIS', r:1, key:1, chk:'Analyst review before release'},
  {id:'o2', name:'Collection gaps', sub:'to DIKE for tasking', r:3, key:1, chk:'Becomes a formal requirement'},
  {id:'o4', name:'Currency alerts', sub:'to DIKE, KAIROS and TYCHE', r:4, chk:'Gap stated, content not revealed'}],
 edges:[['i1','cass',1],['i2','chronos',1],['cass','lach',2],['i3','janus',2],['lach','o3',2],['lach','sentinel',3],['chronos','sentinel',3],['janus','sentinel',3],['sentinel','o1',3],['i4','lacuna',4],['i5','argus',4],['argus','lacuna',4],['argus','o4',4],['lacuna','o2',4]],
 steps:['CASSANDRA flags entities departing from their pattern; CHRONOS reasons about where trends are heading.',
  'LACHESIS fuses scattered weak signals, and JANUS spots separate requirements chasing one problem.',
  'SENTINEL synthesizes an emerging warning for senior analysts and leadership.',
  'ARGUS notices where the world has moved past our corpus, and ARGUS-LACUNA turns that and other coverage gaps into gaps for tasking.'],
 rule:'Rare-event detection produces mostly false alerts unless tested on frozen historical data and future-period holdouts. Run in shadow mode before anything escalates.'},

{id:'tasking', group:'Capability platforms', tab:'Tasking and Dissemination', name:'Tasking and Dissemination',
 sum:'Closes the intelligence cycle: gaps become collection requirements, and finished judgments clear partner caveats and reach decision-makers with their confidence intact.',
 cols:['Task','Disseminate'],
 nodes:[
  {id:'dike', name:'DIKE', role:'Tasking Integration: gaps to requirements and back', r:0,c:0,s:'des'},
  {id:'iris', name:'IRIS', role:'Policymaker Communication: the consumer package', r:2,c:1,s:'des'},
  {id:'proteus', name:'PROTEUS', role:'Coalition Liaison: partner caveats and release', r:4,c:0,s:'des'}],
 ins:[
  {id:'i1', name:'Collection gaps', sub:'from ARGUS-LACUNA and ARGUS', r:0, key:1, chk:'Gap stated, content not revealed'},
  {id:'i2', name:'Collection results', sub:'returned against requirements', r:1, chk:'Matched to the originating gap'},
  {id:'i3', name:'Finished assessments', sub:'from STOA and SENTINEL', r:2, key:1, chk:'Analyst sign-off'},
  {id:'i4', name:'Provenance and confidence', sub:'CODEX, MIMIR and TYCHE', r:3, chk:'Signed on the chain'},
  {id:'i5', name:'Partner-sourced material', sub:'tagged with partner and caveats', r:4, chk:'Partner registry entry exists'}],
 outs:[
  {id:'o1', name:'Collection requirements', sub:'to the requirements system', r:0, key:1, chk:'Existing system stays the owner'},
  {id:'o2', name:'Corpus ingestion', sub:'results back to the analyst', r:1, chk:'Access inherited from the source'},
  {id:'o3', name:'Consumer package', sub:'to the dissemination system', r:2, key:1, chk:'Confidence and falsifiers travel with it'},
  {id:'o4', name:'Release decisions', sub:'signed to the chain, for oversight', r:4, chk:'Blocked until caveats are met'}],
 edges:[['i1','dike',1],['dike','o1',1],['i2','dike',2],['dike','o2',2],['i3','iris',3],['i4','iris',3],['i5','proteus',3],['proteus','iris',3],['proteus','o4',3],['iris','o3',4]],
 steps:['Collection gaps become formal requirements in the existing requirements system.',
  'Results flow back into the corpus and to the analyst who asked.',
  'PROTEUS checks partner caveats, and IRIS packages the finished judgment with its provenance, calibration and uncertainty once release is cleared.',
  'The consumer package travels with the product into dissemination.'],
 rule:'PROTEUS registry entries are decisions of the designated policy authority, not of this platform’s team. DIKE plugs into the requirements system rather than replacing it. IRIS travels with the product so confidence and falsification indicators are not lost at the last step.'},

/* ---------------- Domain and shared ---------------- */
{id:'lps', group:'Capability platforms', tab:'Content Processing', name:'Content Processing',
 sum:'Renders foreign-language content into usable text and checks media for tampering, with the uncertainty intact. Consumers name a capability, never a model.',
 cols:['Intake','Process','Assure','Deliver'],
 nodes:[
  {id:'jobs', name:'Jobs and capabilities', role:'one job surface for every consumer', r:0,c:0,s:'plan'},
  {id:'ext', name:'Extraction and segments', role:'documents split into addressable segments', r:1,c:0,s:'plan'},
  {id:'reg', name:'Model registry', role:'registered engines and their provenance', r:2,c:0,s:'plan'},
  {id:'mem', name:'Memories and terminology', role:'translation memories, glossaries', r:3,c:0,s:'plan'},
  {id:'ident', name:'Identification', role:'language ID, detection (no biometrics)', r:0,c:1,s:'plan'},
  {id:'recog', name:'Recognition', role:'OCR, layout and transcription', r:1,c:1,s:'plan'},
  {id:'trans', name:'Translation', role:'translation and transliteration', r:2,c:1,s:'plan'},
  {id:'eidolon', name:'EIDOLON', role:'Media authenticity: signs of tampering?', r:4,c:1,s:'des'},
  {id:'conf', name:'Confidence and calibration', role:'assert, review, triage or refuse', r:2,c:2,s:'plan'},
  {id:'eval', name:'Evaluations', role:'engine quality by language and domain', r:3,c:2,s:'plan'},
  {id:'reasm', name:'Reassembly', role:'byte-identical output document', r:2,c:3,s:'plan'},
  {id:'work', name:'Events and worklists', role:'review queues for linguists', r:3,c:3,s:'plan'},
  {id:'post', name:'Post-edits and adaptation', role:'linguist corrections, kept', r:4,c:3,s:'plan'}],
 ins:[
  {id:'i1', name:'Job request', sub:'through the gateway, naming a capability', r:0, key:1, chk:'Caller identity and job scope'},
  {id:'i2', name:'Source content', sub:'documents and audio from the Stacks', r:1, key:1, chk:'Access inherited from the source'},
  {id:'i3', name:'Glossaries and terms', sub:'from reference data', r:3, chk:'Controlled vocabulary version'},
  {id:'i4', name:'Media', sub:'images, audio and video to check', r:4, chk:'Access inherited from the source'}],
 outs:[
  {id:'o1', name:'Rendered output', sub:'with confidence per segment', r:2, key:1, chk:'Weakest step sets the confidence'},
  {id:'o2', name:'Review tasks', sub:'to linguists', r:3, chk:'Review and triage tiers only'}],
 edges:[['i1','jobs',1],['jobs','ext',1],['i2','ext',1],['ext','ident',2],['ident','recog',2],['recog','trans',3],['reg','recog',3],['i3','mem',3],['mem','trans',3],['trans','conf',4],['i4','eidolon',2],['eidolon','conf',4],['eval','conf',4],['conf','reasm',5],['conf','work',5],['reasm','o1',5],['work','o2',6],['work','post',6],['post','mem',6,'loop']],
 steps:['A consumer submits a job naming a capability, and the content is extracted into segments.',
  'Language is identified and text is recognized from images or audio; EIDOLON checks media for tampering.',
  'Recognition and translation run on registered models, drawing on translation memories and terminology.',
  'Every step reports confidence, checked against evaluations.',
  'Results are tiered: assert goes to reassembly; review and triage go to linguists’ worklists.',
  'Linguists’ post-edits feed back into memories and model adaptation.'],
 rule:'Confidence compounds downward: no chained result may report more confidence than its weakest step. Refusal is a legitimate result.'},

{id:'gsp', group:'Capability platforms', tab:'Geospatial', name:'Geospatial',
 sum:'A living map of the world inside the wire: every feature has a persistent identity, provenance and confidence.',
 cols:['Ingest','Model','Project','Serve'],
 nodes:[
  {id:'conn', name:'Source connectors', role:'open, commercial and partner feeds', r:0,c:0,s:'plan'},
  {id:'xfer', name:'One-way transfer', role:'into the high side', r:1,c:0,s:'plan'},
  {id:'lineage', name:'Provenance and lineage', role:'where every feature came from', r:0,c:1,s:'plan'},
  {id:'confl', name:'Conflation engine', role:'match features to persistent identities', r:1,c:1,s:'plan'},
  {id:'canon', name:'Canonical entity store', role:'PostGIS; no source is authoritative', r:2,c:1,s:'plan'},
  {id:'evlog', name:'Durable event log', role:'NATS JetStream, every change', r:3,c:1,s:'plan'},
  {id:'tileimp', name:'Tile-impact service', role:'refresh by data version, not on a clock', r:2,c:2,s:'plan'},
  {id:'proj', name:'Read projections', role:'query-shaped views of the world', r:3,c:2,s:'plan'},
  {id:'search', name:'Search index', role:'features and places', r:4,c:2,s:'plan'},
  {id:'tiles', name:'Map tiles and client', role:'Martin tiles, MapLibre', r:2,c:3,s:'plan'},
  {id:'analytics', name:'Analytics and routing', role:'H3 layers, Named Areas, routing, terrain', r:3,c:3,s:'plan'},
  {id:'mission', name:'Mission knowledge layer', role:'assessments that reference by identity', r:5,c:3,s:'plan'}],
 ins:[
  {id:'i1', name:'Source feeds', sub:'open, commercial and partner data', r:0, key:1, chk:'One-way transfer; provenance on every feature'},
  {id:'i2', name:'Mission assessments', sub:'from analysts and mission platforms', r:5, key:1, chk:'Mission scope; never written to the canonical world'}],
 outs:[
  {id:'o0', name:'Lineage records', sub:'anchored to the provenance chain', r:0, chk:'Signed events'},
  {id:'o1', name:'Maps and tiles', sub:'to SuperApps and mission platforms', r:2, key:1, chk:'Gateway; tiles keyed by data version'},
  {id:'o2', name:'Feature and analytics APIs', sub:'through the gateway', r:3, key:1, chk:'Caller scope (Cerbos)'},
  {id:'o3', name:'Search results', sub:'features and places', r:4, chk:'Caller scope (Cerbos)'},
  {id:'o4', name:'Mission overlays', sub:'shown over the canonical map', r:5, chk:'Mission scope'}],
 edges:[['i1','conn',1],['conn','xfer',1],['xfer','confl',2],['confl','lineage',2],['confl','canon',2],['lineage','o0',2],['canon','evlog',3],['evlog','proj',4],['evlog','tileimp',4],['evlog','search',4],['tileimp','tiles',4],['proj','analytics',5],['tiles','o1',5],['analytics','o2',5],['search','o3',5],['i2','mission',6],['mission','o4',6]],
 steps:['Source feeds arrive through connectors and a one-way transfer.',
  'The conflation engine matches each feature to a persistent identity and records its provenance and confidence.',
  'The canonical store writes every change to a durable event log.',
  'Projections, search and the tile-impact service update from the log.',
  'Maps, feature and analytics APIs, and search leave through the gateway.',
  'Mission assessments live in their own layer and reference the canonical world by identity.'],
 rule:'Mission assessments reference the canonical world by identity and never write back into it.'},

{id:'records', group:'Capability platforms', tab:'Records', name:'Records',
 sum:'The firm’s system of record, born headless: matters, documents, records and files, with policy deciding oversight.',
 cols:['Request','Decide','Approve','Record'],
 nodes:[
  {id:'actions', name:'File actions', role:'declare, file, hold, release, dispose', r:0,c:0,s:'plan'},
  {id:'import', name:'Imports', role:'bulk loads from legacy systems', r:3,c:0,s:'plan'},
  {id:'policy', name:'Walls and policies', role:'decide auto, review or govern', r:0,c:1,s:'plan'},
  {id:'control', name:'Control plane', role:'series, schemas, retention, numbering', r:1,c:1,s:'plan'},
  {id:'wf', name:'Workflows and worklists', role:'approver is never the requester', r:1,c:2,s:'plan'},
  {id:'data', name:'Matters and records', role:'documents, records, files', r:0,c:3,s:'plan'},
  {id:'events', name:'Events', role:'the audit log', r:1,c:3,s:'plan'},
  {id:'holds', name:'Holds and dispositions', role:'certified destruction', r:2,c:3,s:'plan'},
  {id:'party', name:'Party graph', role:'entities, assertions, relationships', r:3,c:3,s:'plan'}],
 ins:[
  {id:'i1', name:'File actions', sub:'from apps and agents, through the gateway', r:0, key:1, chk:'Cerbos decision; ethical walls'},
  {id:'i2', name:'Declarations', sub:'from Collaboration', r:1, chk:'Same action path as any caller'},
  {id:'i3', name:'Legacy imports', sub:'from existing systems', r:3, key:1, chk:'Mapped to the file plan first'}],
 outs:[
  {id:'o1', name:'Records and documents', sub:'through the API', r:0, key:1, chk:'Walls and caller scope'},
  {id:'o2', name:'Audit events', sub:'anchored to the provenance chain', r:1, chk:'Signed, append-only'},
  {id:'o3', name:'Dispositions and exports', sub:'certificates and transfers', r:2, chk:'Govern tier, role-gated'},
  {id:'o4', name:'Conflict checks and search', sub:'to intake and search', r:3, chk:'Walls applied to results'}],
 edges:[['i1','actions',1],['i2','actions',1],['actions','policy',2],['control','policy',2],['policy','data',2],['policy','wf',3],['wf','data',4],['data','events',4],['data','o1',4],['events','o2',4],['wf','holds',5],['holds','o3',5],['i3','import',6],['import','party',6],['party','o4',6]],
 steps:['Apps, agents and Collaboration request file actions through the API.',
  'Policy decides the tier: auto runs now, using the control plane’s file plan and retention.',
  'Review and govern actions go to worklists, where the approver is never the requester.',
  'Approved actions change matters, documents, records and files, and every change is an audit event.',
  'Holds block disposition until released; dispositions are certified and exported.',
  'Imports build the party graph used for conflict checks.'],
 rule:'Policy decides whether an action runs now or goes to review. The caller never chooses.'},

{id:'collab', group:'Capability platforms', tab:'Collaboration', name:'Collaboration',
 sum:'Comments, annotations, collections, tags and follows on any object in the portfolio, anchored to it and never copied.',
 cols:['Anchor','Store','Govern reach','Deliver'],
 nodes:[
  {id:'anchor', name:'Anchors', role:'object id, version and selector', r:0,c:0,s:'plan'},
  {id:'reanchor', name:'Re-anchoring', role:'follows the target to its new version', r:3,c:0,s:'plan'},
  {id:'context', name:'Annotations and threads', role:'bodies stored in the Atheneum', r:0,c:1,s:'plan'},
  {id:'tags', name:'Collections and tags', role:'bookmarks, notes, controlled tags', r:2,c:1,s:'plan'},
  {id:'shares', name:'Shares', role:'private, shared or published', r:0,c:2,s:'plan'},
  {id:'vis', name:'Visibility', role:'target access ∩ share, at read time', r:1,c:2,s:'plan'},
  {id:'declare', name:'Declarations', role:'context made a fixed record', r:0,c:3,s:'plan'},
  {id:'notify', name:'Subscriptions', role:'follows and notifications', r:1,c:3,s:'plan'},
  {id:'search', name:'Search over context', role:'filtered the same way', r:2,c:3,s:'plan'}],
 ins:[
  {id:'i1', name:'Comment or annotation', sub:'on any object, from SuperApps', r:0, key:1, chk:'Author must see the target'},
  {id:'i2', name:'Target access', sub:'from Records, Content Processing, Geospatial, TESSERA', r:1, key:1, chk:'Checked at read time, never cached'},
  {id:'i3', name:'Controlled tags', sub:'from reference data', r:2, chk:'Vocabulary version'},
  {id:'i4', name:'Object version changes', sub:'events from host platforms', r:3, chk:'Signed source event'}],
 outs:[
  {id:'o1', name:'Declared context', sub:'to Records', r:0, chk:'Records action path and policy'},
  {id:'o2', name:'Notifications', sub:'to followers', r:1, chk:'Visibility rule applied'},
  {id:'o3', name:'Context in search', sub:'portfolio search results', r:2, chk:'Visibility rule applied'},
  {id:'o4', name:'Context in host apps', sub:'beside the object it describes', r:3, key:1, chk:'Target access ∩ share'}],
 edges:[['i1','anchor',1],['anchor','context',1],['i3','tags',2],['tags','context',2],['context','shares',3],['shares','vis',3],['i2','vis',3],['vis','o4',3],['vis','notify',4],['vis','search',4],['notify','o2',4],['search','o3',4],['i4','reanchor',5],['reanchor','context',5],['shares','declare',6],['declare','o1',6]],
 steps:['A person comments on or annotates an object; the anchor records its id, version and selector, never a copy.',
  'The body is stored in the Atheneum, with tags from the shared reference data service.',
  'On every read, visibility is the intersection of the person’s access to the target and the share.',
  'Followers are notified and context appears in search, filtered the same way.',
  'When the target changes, re-anchoring moves the context to the new version.',
  'Declaring context sends it to Records as a fixed record.'],
 rule:'Context anchors to its target and is never copied. Who sees it is the intersection of target access and the share.'},

/* ---------------- Knowledge ---------------- */
{id:'knowledge', group:'Knowledge and content', tab:'Knowledge layer', name:'Knowledge and content',
 sum:'Two warehouses, the knowledge substrate built from them, scoped lessons, and the shared vocabulary every platform classifies against.',
 cols:['Warehouses','Knowledge'],
 nodes:[
  {id:'stacks', name:'The Stacks', role:'collected content, on enterprise Elastic', r:0,c:0,s:'run'},
  {id:'athen', name:'The Atheneum', role:'content the org creates, on Elastic', r:1,c:0,s:'plan'},
  {id:'ref', name:'Reference data', role:'vocabularies and terms', r:3,c:0,s:'run'},
  {id:'tessera', name:'TESSERA', role:'entities and facts about the world', r:0,c:1,s:'plan'},
  {id:'part', name:'MNEMOSYNE partition', role:'scoped lessons inside TESSERA’s store', r:2,c:1,s:'plan'}],
 ins:[
  {id:'i1', name:'Collected content', sub:'collection systems and corpus ingestion', r:0, key:1, chk:'Markings carried from the source'},
  {id:'i2', name:'Created content', sub:'Records, Collaboration bodies, products', r:1, chk:'Creator scope and markings'},
  {id:'i3', name:'Approved lessons', sub:'through Memory Custody only', r:2, key:1, chk:'Promotion gate and human approval'},
  {id:'i4', name:'Vocabulary changes', sub:'from data stewards', r:3, chk:'Steward approval, versioned'}],
 outs:[
  {id:'o1', name:'Retrieval for SI', sub:'checked by HERMES and SCUDO', r:0, key:1, chk:'Access inherited from sources'},
  {id:'o2', name:'Search across warehouses', sub:'through the gateway', r:1, chk:'Caller scope'},
  {id:'o3', name:'Starting context', sub:'to SAGA and STOA', r:2, chk:'Scope of the session'},
  {id:'o4', name:'Controlled terms', sub:'to Records, Content Processing, Geospatial, Collaboration', r:3, chk:'Published versions only'}],
 edges:[['i1','stacks',1],['i2','athen',1],['stacks','tessera',2],['athen','tessera',2],['i3','part',3],['part','o3',3],['tessera','o1',4],['athen','o2',4],['i4','ref',5],['ref','o4',5]],
 steps:['Collected content lands in the Stacks; content the org creates lands in the Atheneum. Both run on enterprise Elastic.',
  'TESSERA extracts entities and facts from both warehouses.',
  'Only lessons approved by Memory Custody reach MNEMOSYNE’s scoped partition.',
  'Retrieval for SI passes HERMES and SCUDO before a model sees it.',
  'Reference data publishes the controlled terms every platform classifies against.'],
 rule:'Learned memory stays where it was learned until Memory Custody promotes it. Derived artifacts inherit the access level of the sources they came from. Open question: can TESSERA carry compartment-level markings?'}
,

/* ---------------- Cross-cutting ---------------- */
{id:'entsim', group:'Knowledge and content', tab:'Entity Similarity', name:'Entity Similarity',
 sum:'Proposed shared service that finds people, places, organizations and things like a given one, explains every match, and never reveals an entity the caller cannot see. Built on TESSERA, so it is planned until TESSERA runs.',
 cols:['Signals','Score','Filter'],
 nodes:[
  {id:'attr', name:'Attribute signal', role:'names, types, roles, normalized to reference data', r:0,c:0,s:'plan'},
  {id:'rel', name:'Relationship signal', role:'shared links in TESSERA’s graph', r:1,c:0,s:'plan'},
  {id:'text', name:'Text signal', role:'descriptions across the Stacks and the Atheneum', r:2,c:0,s:'plan'},
  {id:'place', name:'Place signal', role:'Geospatial owns similarity for places', r:3,c:0,s:'plan'},
  {id:'score', name:'Similarity scoring', role:'enterprise Elastic vectors plus graph overlap', r:1,c:1,s:'plan'},
  {id:'explain', name:'Match explanation', role:'reasons and a confidence level per match', r:2,c:1,s:'plan'},
  {id:'filter', name:'Access filter', role:'Cerbos and OpenFGA: only what you may see', r:1,c:2,s:'tbc'}],
 ins:[
  {id:'i1', name:'Seed entity', sub:'a person, place, organization or thing, from an analyst or agent', r:1, key:1, chk:'Caller must be able to see the seed'},
  {id:'i2', name:'Graph and text changes', sub:'from TESSERA, the Stacks and the Atheneum', r:2, chk:'Re-indexed with source markings'},
  {id:'i3', name:'Place features', sub:'from Geospatial', r:3, chk:'Geospatial access rules'}],
 outs:[
  {id:'o0', name:'Query record', sub:'what was asked and returned (MOIRAI)', r:0, chk:'Signed to the provenance chain'},
  {id:'o1', name:'Similar entities', sub:'ranked, each with its reasons and confidence', r:1, key:1, chk:'Only entities the caller may see'},
  {id:'o2', name:'Gap notice', sub:'similar entities exist that you cannot see', r:2, chk:'Never names or counts them'},
  {id:'o3', name:'Possible same-entity flag', sub:'to entity resolution, only when a person raises it', r:3, chk:'Separate claim, separate review'}],
 edges:[['i1','rel',1],['i2','rel',2],['i2','text',2],['i3','place',2],['attr','score',2],['rel','score',2],['text','score',2],['place','score',2],['score','explain',3],['explain','filter',4],['filter','o1',4],['filter','o2',5],['filter','o3',6],['score','o0',7]],
 steps:['An analyst or agent picks a seed entity they can already see, and its own signals are read.',
  'Four signals feed scoring: attributes normalized to reference data, shared relationships in TESSERA’s graph, how the entity is described across the Stacks and the Atheneum, and, for places, Geospatial’s own similarity.',
  'Each match gets its reasons, such as “shares three associates, same region,” and a confidence level.',
  'Results are filtered to what this caller may see before anything is returned.',
  'If similar entities exist that the caller cannot see, they get a gap notice that does not name them.',
  'Similar is not the same: a likely same-entity match goes to entity resolution only when a person flags it.',
  'Every query and its results are recorded to the provenance chain.'],
 rule:'Similarity must never become a way to discover what you are not allowed to see, and “alike” is never treated as “the same.” Every match explains itself.'},

{id:'factory', group:'Cross-cutting', tab:'Knowledge Factory', name:'Knowledge Factory',
 sum:'Not a platform: one loop across seven platforms. It delivers checked, scoped context to every SI session, and it learns from every session through flags, a curator agent and an approval gate, so no agent rewrites what other agents know.',
 cols:['Supply','Scope','Assemble','Check','Improve'],
 nodes:[
  {id:'tessera', name:'TESSERA', role:'entities and facts about the world', r:0,c:0,s:'plan'},
  {id:'stacks', name:'The Stacks and the Atheneum', role:'collected and created documents', r:1,c:0,s:'run'},
  {id:'skills', name:'Skills library', role:'how we do the work, versioned like code', r:4,c:0,s:'plan'},
  {id:'mnem', name:'MNEMOSYNE partition', role:'lessons, gated by Memory Custody', r:3,c:0,s:'plan'},
  {id:'ref', name:'Reference data', role:'controlled terms', r:2,c:0,s:'run'},
  {id:'aegis', name:'AEGIS', role:'session grant: what this person may see', r:0,c:1,s:'des'},
  {id:'authz', name:'Cerbos and OpenFGA', role:'what this agent may read for this person', r:1,c:1,s:'tbc'},
  {id:'guide', name:'Data access guidance', role:'MCP registry: where live data is and how to query it', r:2,c:1,s:'plan'},
  {id:'saga', name:'SAGA', role:'assembles each session’s starting context', r:0,c:2,s:'des'},
  {id:'kairos', name:'KAIROS', role:'still valid for this question?', r:0,c:3,s:'des'},
  {id:'hermes', name:'HERMES', role:'the right material?', r:1,c:3,s:'des'},
  {id:'scudo', name:'SCUDO', role:'injection or poisoning?', r:2,c:3,s:'des'},
  {id:'flags', name:'Knowledge flags', role:'missing or wrong, raised by agents and analysts through one MCP tool', r:3,c:4,s:'plan'},
  {id:'curator', name:'Curator agent', role:'drafts fixes from flags, traces, corrections and source changes', r:4,c:4,s:'plan'},
  {id:'custody', name:'Memory Custody', role:'approves every change; a person where rules require', r:5,c:4,s:'plan'}],
 ins:[
  {id:'i1', name:'Session start', sub:'an analyst or agent task, with its scope', r:0, key:1, chk:'ICAM identity and task intent'},
  {id:'i2', name:'New knowledge', sub:'extracted from collected and created content', r:1, chk:'Markings carried from the source'}],
 outs:[
  {id:'o1', name:'Cleared context', sub:'to the model, through Agent Orchestration', r:0, key:1, chk:'Scoped, checked and recorded'},
  {id:'o2', name:'Context record', sub:'what each session was given (MOIRAI, LOGOS); the curator reads it as traces', r:6, chk:'Signed to the provenance chain'},
  {id:'o3', name:'Gap notice', sub:'relevant material exists that you cannot see', r:7, chk:'Content never revealed'}],
 edges:[['i1','aegis',1],['aegis','authz',1],['i2','tessera',2],['tessera','authz',2],['stacks','authz',2],['skills','authz',2],['mnem','authz',2],['ref','authz',2],['authz','saga',3],['guide','saga',3],['saga','kairos',4],['kairos','hermes',4],['hermes','scudo',4],['scudo','o1',5],['saga','o2',5],['authz','o3',6],['saga','flags',7],['flags','curator',7],['curator','custody',8],['custody','skills',8,'loop'],['custody','guide',8,'loop']],
 steps:['A session starts, and AEGIS sets what this person may see as a scoped grant.',
  'The sources offer candidates: TESSERA facts, documents from the Stacks and the Atheneum, skills for the task, MNEMOSYNE lessons and reference terms. Cerbos and OpenFGA filter them to what this agent may read for this person.',
  'SAGA assembles the starting context from what passes the filter, with data access guidance for any live source the task needs.',
  'KAIROS weighs validity for the question, HERMES scores retrieval quality, and SCUDO screens for injection.',
  'Cleared context goes to the model, and a signed record of what the session was given goes to the chain.',
  'If relevant material exists that the person cannot see, they get a gap notice without its content.',
  'During work, agents and analysts flag knowledge that is missing or wrong. The curator agent reads the flags, the session traces, analyst corrections and source changes, and drafts a fix.',
  'Memory Custody approves each fix, with a person where the rules require it, before it reaches the skills library, data access guidance, TESSERA or MNEMOSYNE. The next session uses the fix.'],
 rule:'The curator proposes and Memory Custody approves: no agent writes directly to what other agents know. Every source keeps its owner, derived knowledge inherits the access level of its sources, every change is signed and can be rolled back, and one named owner runs the whole factory.'},
{id:'patterns', group:'Cross-cutting', tab:'Interaction patterns', name:'Three interaction patterns',
 sum:'How the architecture serves the three ways people work: I know nothing, tell me more, and find me more like this. All three run through the Knowledge Factory, so access rules hold whichever one you are doing.',
 cols:['Start','Gather','Ground'],
 nodes:[
  {id:'stoa', name:'STOA', role:'breaks the question down', r:0,c:0,s:'des'},
  {id:'mirror', name:'MIRROR', role:'have we worked this before?', r:0,c:1,s:'des'},
  {id:'pythia', name:'PYTHIA', role:'what you should see before you ask', r:1,c:1,s:'des'},
  {id:'search', name:'Portfolio search', role:'TESSERA, the Stacks and the Atheneum', r:0,c:2,s:'plan'},
  {id:'walk', name:'TESSERA', role:'walks out to related people, places and events', r:2,c:0,s:'plan'},
  {id:'domain', name:'Records, Geospatial, Collaboration', role:'what is known and what colleagues said', r:2,c:1,s:'des'},
  {id:'prov', name:'MOIRAI', role:'evidence behind every added detail', r:2,c:2,s:'des'},
  {id:'entsim', name:'Entity Similarity', role:'people, places, organizations, things', r:3,c:0,s:'plan'},
  {id:'geo', name:'Geospatial and MIRROR', role:'existing similarity for places and requirements', r:3,c:1,s:'des'},
  {id:'filter', name:'Knowledge Factory', role:'scope, check, record, and learn from every result', r:3,c:2,s:'tbc'}],
 ins:[
  {id:'i1', name:'“I know nothing”', sub:'discovery: find out what I can', r:0, key:1, chk:'ICAM identity and task intent'},
  {id:'i2', name:'“Tell me more”', sub:'go deeper on something already found', r:2, key:1, chk:'Caller must see the starting object'},
  {id:'i3', name:'“Find me more like this”', sub:'similar people, places, organizations, things', r:3, key:1, chk:'Caller must see the seed'}],
 outs:[
  {id:'o1', name:'Starting picture', sub:'sources, prior work and early signals', r:0, chk:'Scoped and recorded'},
  {id:'o2', name:'Deeper picture', sub:'each added detail with its evidence', r:2, chk:'Provenance attached'},
  {id:'o3', name:'Similar entities', sub:'each with its reasons and confidence', r:3, key:1, chk:'Only what the caller may see'}],
 edges:[['i1','stoa',1],['stoa','mirror',1],['stoa','pythia',1],['mirror','search',1],['pythia','search',1],['search','o1',1],['i2','walk',2],['walk','domain',2],['domain','prov',2],['prov','o2',2],['i3','entsim',3],['entsim','geo',3],['geo','filter',3],['filter','o3',3]],
 steps:['“I know nothing”: STOA breaks the question down, MIRROR checks whether we have worked something like it before, PYTHIA surfaces what to see before asking, and portfolio search supplies the starting material.',
  '“Tell me more”: TESSERA walks out from the entity to related people, places and events; Records, Geospatial and Collaboration add what is known and said; MOIRAI attaches the evidence to each detail.',
  '“Find me more like this”: the proposed Entity Similarity service scores alike entities, drawing on Geospatial for places, and every result passes the Knowledge Factory. Today this is the gap: similarity exists only for requirements (MIRROR) and places (Geospatial).'],
 rule:'All three patterns go through the same Knowledge Factory. Similarity across documents and entities is the open gap, and Entity Similarity is the proposed close.'}

];

const fromFlow=(id: string): [string, Status][]=>P.find(p=>p.id===id)!.nodes.map(n=>[n.name,n.s] as [string, Status]);
export const IT: Record<string, ArchItem>={
  imax:{name:'IMAX', role:'all things data', s:'tbc', svc:[]},
  endgame:{name:'Endgame', role:'all things people', s:'tbc', svc:[]},
  intellect:{name:'Intellect', role:'BI, metrics and performance', s:'tbc', svc:[]},
  donovan:{name:'Donovan', role:'chat, agent registry and inbox', s:'run', svc:[['Unified chat','run'],['Agent registry','tbc'],['Inbox','plan']]},
  trenchcoat:{name:'Trenchcoat', role:'our design system', s:'tbc', svc:[]},
  gwp:{name:'API and MCP gateway', role:'Tyk plus the MCP registry', s:'run', flow:'gateway', svc:[['Tyk gateway','run'],['MCP registry','run'],['Data access guidance','plan'],['TERMINUS','des']]},
  broker:{name:'Credential Broker', role:'scoped, short-lived handles', s:'plan', flow:'gateway', svc:[['BROKER','des']]},
  openfga:{name:'OpenFGA', role:'relationships, sharing, scopes', s:'plan', flow:'gateway', svc:[]},
  cerbos:{name:'Cerbos', role:'policy decisions, delegated access', s:'tbc', flow:'gateway', svc:[]},
  lumbra:{name:'Agent Orchestration', role:'built on Lumbra: Nebula and Astrolabe', s:'run', flow:'lumbra', svc:[['Nebula','run'],['Astrolabe','run']]},
  substrate:{name:'Agent Substrate', role:'agent state and pre-warmed workers', s:'plan', flow:'lumbra', svc:[]},
  workspace:{name:'Agent workspace', role:'shared filesystem, one directory per session', s:'plan', svc:[]},
  aias:{name:'Agent Controls', role:'limits and vetted tools for agents', s:'des', flow:'aias'},
  prov:{name:'Provenance and Custody', role:'signed record, memory custody', s:'des', flow:'provenance'},
  trustp:{name:'Trust Calibration', role:'reliance and outcomes', s:'des', flow:'trust'},
  integ:{name:'Inference Integrity', role:'screening and verification', s:'des', flow:'integrity'},
  gov:{name:'Policy and Oversight', role:'access, policy, spend, conduct', s:'des', flow:'governance'},
  opr:{name:'Operational Research', role:'research orchestration, prior work', s:'des', flow:'opresearch'},
  iw:{name:'Indications and Warning', role:'anomalies, weak signals, warning', s:'des', flow:'warning'},
  td:{name:'Tasking and Dissemination', role:'collection gaps, consumer packages', s:'des', flow:'tasking'},
  lps:{name:'Content Processing', role:'language processing and media checks', s:'des', flow:'lps'},
  gsp:{name:'Geospatial', role:'geospatial canonical world model', s:'des', flow:'gsp'},
  records:{name:'Records', role:'law firm records and matters', s:'des', flow:'records'},
  collab:{name:'Collaboration', role:'comments, annotations, collections', s:'des', flow:'collab'},
  cots:{name:'COTS stack', role:'Flowable, Tiptap', s:'tbc', svc:[['Flowable','tbc'],['Tiptap','tbc']]},
  hrde:{name:'HRDE Viewing Services', role:'viewing services', s:'tbc', svc:[]},
  gvisor:{name:'gVisor', role:'sandboxed runtime for agent code', s:'plan', flow:'lumbra', svc:[]},
  platforma:{name:'Platforma', role:'Kubernetes IDP, self-hosted', s:'run', svc:[]},
  tessera:{name:'TESSERA', role:'knowledge substrate', s:'plan', flow:'knowledge', svc:[['MNEMOSYNE partition','plan'],['Entity Similarity','plan']]},
  stacks:{name:'The Stacks', role:'collected content, on Elastic', s:'run', flow:'knowledge', svc:[]},
  atheneum:{name:'The Atheneum', role:'content the org creates, on Elastic', s:'plan', flow:'knowledge', svc:[]},
  refdata:{name:'Reference data', role:'shared vocabularies and terms', s:'run', flow:'knowledge', svc:[]},
  skills:{name:'Skills library', role:'how we do the work, versioned', s:'plan', flow:'factory', svc:[]},
  curation:{name:'Curation', role:'Knowledge Factory improve loop', s:'plan', flow:'factory', svc:[['Knowledge flags','plan'],['Curator agent','plan']]}
};
Object.values(IT).forEach(d=>{if(!d.svc)d.svc=fromFlow(d.flow!)});
export const LAYERS: Layer[]=[
  {id:'exp', name:'Experience', sub:'applications, chat and the design system', rows:[{items:['imax','endgame','donovan','intellect','trenchcoat']}]},
  {id:'api', name:'Gateway and Identity', sub:'one front door, one decision layer', rows:[{items:['gwp','broker','openfga','cerbos']}]},
  {id:'si', name:'SI orchestration and assurance', sub:'Agent Orchestration runs agents; the assurance platforms govern them', rows:[{label:'Runtime', items:['lumbra','substrate','workspace']},{label:'Assurance', items:['aias','prov','trustp','integ','gov']}]},
  {id:'cap', name:'Capability platforms', sub:'products, headless-first', rows:[{label:'Mission', items:['opr','iw','td']},{label:'Domain', items:['lps','gsp','records','collab']},{label:'Shared', items:['cots','hrde','gvisor','platforma']}]},
  {id:'know', name:'Knowledge and content', sub:'what every platform reads and writes', rows:[{items:['tessera','stacks','atheneum','refdata','skills','curation']}]}
];
export const LFLOW=['requests','SI requests and tool calls','agents call platform tools through MCP','read and write knowledge and content'];
export const ENT: Enterprise[]=[
  {id:'emcp', name:'Enterprise MCP gateway', role:'coordinates with ours; separate jobs', at:'layer:api'},
  {id:'icam', name:'Enterprise ICAM', role:'STS and access decisions; on-behalf-of tokens', at:'layer:api'},
  {id:'egen', name:'Enterprise general architecture', role:'shared enterprise services', at:'layer:cap', tbc:1},
  {id:'nitro', name:'Nitro', role:'centralized CI/CD; builds and deploys', at:'platforma'},
  {id:'elastic', name:'Elastic', role:'search and storage under the Stacks and the Atheneum', at:'layer:know'}
];

export const LANES=['Experience','Gateway and Identity','Agent Orchestration','Assurance','Mission platforms','Domain and shared platforms','Knowledge and content','Enterprise'];
export const SC: ScenarioStep[]=[
 {ph:'Ask', l:0, where:'Donovan', what:'The analyst asks Donovan what changed at Port Halvard in the last 30 days, to include foreign-language reporting, show it on a map, and draft two paragraphs for tomorrow’s brief.', x:'Request with the analyst’s ICAM token', c:'Signed-in SuperApp session'},
 {ph:'Admit', l:7, where:'Enterprise ICAM · STS', what:'The STS exchanges the analyst’s token for an on-behalf-of token that names both the Donovan agent and the analyst.', x:'On-behalf-of token', c:'Trusted issuer, audience and expiry'},
 {ph:'Admit', l:1, where:'API and MCP gateway', what:'The gateway authenticates the request and checks the delegation chain before anything runs.', x:'Ingress: the gateway', c:'Token valid and chain intact'},
 {ph:'Admit', l:3, where:'Policy and Oversight · AEGIS', what:'AEGIS confirms the analyst’s clearance and compartments for this topic, checks for conflicts of interest, and issues a scoped, time-limited session grant.', x:'Session grant', c:'External clearance and conflict registries'},
 {ph:'Admit', l:1, where:'Cerbos and OpenFGA', what:'Cerbos decides what this agent may do for this analyst, asking OpenFGA about relationships: read reporting, maps and translations, and no writes.', x:'Decision, signed to the chain', c:'Authority is the intersection of person and task'},
 {ph:'Plan', l:2, where:'Agent Orchestration · Nebula', what:'Nebula takes the task and starts planning, drawing its controls from THEMIS.', x:'Task request', c:'Runs only under THEMIS controls'},
 {ph:'Plan', l:3, where:'Agent Controls · SENTINEL-CAP, with PLUTUS', what:'Capability bounding sets the envelope: read-only tools, a spend ceiling from the team’s budget, and a two-hour time to live.', x:'Envelope', c:'Fails closed if the envelope is exceeded'},
 {ph:'Plan', l:3, where:'Agent Controls · SAGA, PROMETHEUS, HECATE', what:'SAGA brings in last spring’s assessment of the port from MNEMOSYNE. PROMETHEUS supplies the governed change-summary prompt, and HECATE routes to a model APORIA has proven on this task type.', x:'Prior context, prompt version, model route', c:'Versions recorded on the chain'},
 {ph:'Plan', l:4, where:'Operational Research · STOA, MIRROR, ORACLE', what:'STOA splits the request into three sub-questions. MIRROR finds last spring’s similar requirement, and ORACLE notes that its vessel counts ran high. The analyst approves the plan.', x:'Decomposition to the analyst', c:'Analyst checkpoint', human:1},
 {ph:'Gather', l:1, where:'Credential Broker · TERMINUS', what:'For each tool, the broker issues a scoped, read-only, short-lived handle, and TERMINUS checks every tool call as it leaves.', x:'Egress: tool calls to platforms', c:'One handle per target; no raw credentials'},
 {ph:'Gather', l:6, where:'The Stacks and TESSERA', what:'Retrieval returns 46 reports, 12 of them in a foreign language, and TESSERA’s entity records for the port.', x:'Retrieved chunks, from enterprise Elastic', c:'Access inherited from each source'},
 {ph:'Gather', l:3, where:'Inference Integrity · HERMES, SCUDO', what:'KAIROS in Operational Research down-weights two superseded reports, and HERMES scores the results. SCUDO drops one chunk carrying an embedded instruction, and HADES logs the attempt.', x:'Cleared context to the model', c:'Blocked chunks never reach the model'},
 {ph:'Gather', l:5, where:'Content Processing · translation', what:'Content Processing translates the 12 reports. Nine return at assert tier; three go to a linguist’s review worklist, and the draft marks them as pending.', x:'Rendered text with confidence per segment', c:'Confidence compounds downward'},
 {ph:'Gather', l:5, where:'Geospatial · projections and tiles', what:'Geospatial returns the port’s canonical features and the changes logged in 30 days, including a new structure on the north pier.', x:'Features and map tiles', c:'Tiles keyed by data version'},
 {ph:'Gather', l:4, where:'Indications and Warning · CASSANDRA', what:'CASSANDRA flags vessel activity outside the port’s usual pattern. It is still in shadow mode, so it appears as a signal, not a warning.', x:'Signal to the session', c:'Shadow mode until its evidence gate'},
 {ph:'Analyze', l:2, where:'Agent Substrate · gVisor', what:'The agent counts vessel visits with code it writes, run in a gVisor sandbox, and the model drafts the assessment.', x:'Draft response', c:'Agent code isolated from the host'},
 {ph:'Analyze', l:3, where:'Inference Integrity · VERITAS', what:'VERITAS checks 14 claims against their sources: 11 grounded, 2 from the model’s own knowledge, and 1 unsupported, which goes to the verification queue.', x:'Claim badges to the analyst', c:'Every claim badged before display'},
 {ph:'Analyze', l:3, where:'Trust Calibration · TYCHE, MIMIR · LOGOS', what:'TYCHE names the main uncertainty: no imagery in the last 10 days. MIMIR shows a confidence signal calibrated to this analyst and domain, and LOGOS records what the SI did and cited.', x:'Uncertainty profile and confidence signal', c:'Self-report kept apart from the record'},
 {ph:'Verify', l:0, where:'SuperApp · verification queue', what:'The analyst checks the unsupported claim, cannot confirm it, and removes it. ALETHEIA records the verification.', x:'Verification to ground truth', c:'Weighted against click-through', human:1},
 {ph:'Verify', l:5, where:'Collaboration', what:'The analyst annotates the new structure on the Geospatial map and shares it with the maritime team. The annotation anchors to the feature; its body is stored in the Atheneum.', x:'Annotation and share', c:'Visibility is target access ∩ share', human:1},
 {ph:'Deliver', l:4, where:'ARGUS-LACUNA · DIKE', what:'The imagery gap becomes a collection requirement in the existing requirements system.', x:'Egress: collection requirement', c:'Gap stated, content not revealed'},
 {ph:'Deliver', l:4, where:'Tasking and Dissemination · IRIS, with PROTEUS', what:'IRIS packages the assessment with its provenance, confidence and uncertainty. PROTEUS clears two partner-sourced reports for release.', x:'Egress: consumer package to the brief', c:'Release blocked until caveats are met'},
 {ph:'Deliver', l:5, where:'Records', what:'The analyst declares the final assessment as a record. Policy sends it to review, and a supervisor, never the requester, approves.', x:'Egress: declared record', c:'Policy picks the tier, not the caller', human:1},
 {ph:'Record', l:3, where:'Provenance and Custody · MOIRAI, CODEX', what:'Every step above was signed to the chain. CODEX links the product to its sessions, claims and sources, and the batch is anchored with an external timestamp.', x:'Signed events; timestamp anchor', c:'Tamper-evident, append-only'},
 {ph:'Record', l:3, where:'Policy and Oversight · PLUTUS, Agent Conduct Monitoring', what:'PLUTUS reconciles spend against the team budget. The agent’s actions join its cross-session history for conduct review.', x:'Spend and conduct records', c:'Reviewed across sessions'},
 {ph:'Record', l:3, where:'Agent Controls · ROLLBACK, SAGA, Memory Custody', what:'The session closes with nothing to reverse. SAGA proposes a lesson, that vessel counts at this port ran high, which stays in scope until Memory Custody approves it.', x:'Promotion request', c:'Learned memory stays where it was learned'}
];

/** One-line descriptions of each layer, top layer first. */
export const HERO_LAYERS: { title: string; full?: string; icon: string; d: string }[]=[
 {title:'Experience',icon:'pulse',d:'IMAX for data, Endgame for people, Intellect for BI and metrics, Donovan for chat, the agent registry and one inbox, and the Trenchcoat design system under them all.'},
 {title:'Gateway and Identity',icon:'plug',d:'One front door for people and agents: the Tyk gateway, MCP registry, TERMINUS, Credential Broker, OpenFGA and Cerbos.'},
 {title:'SI orchestration',full:'SI orchestration and assurance',icon:'spark',d:'Agent Orchestration runs agents on Lumbra, and the five THEMIS assurance platforms govern every SI call.'},
 {title:'Capability platforms',icon:'bolt',d:'Headless products in three tiers: mission, domain and shared, reached by agents only through the MCP gateway.'},
 {title:'Knowledge and content',icon:'database',d:'TESSERA, the Stacks, the Atheneum and reference data: what every platform reads and writes.'}];

/** Where the architecture pages live. */
export const BASE = '/open/mach1/architecture/'
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
/** Each platform flow gets a readable URL from its tab name, e.g. flows/content-processing. */
export const flowSlug = (id: string) => slug(P.find((p) => p.id === id)!.tab)
export const flowPath = (id: string) => `${BASE}flows/${flowSlug(id)}`
export const platformBySlug = (s: string) => P.find((p) => slug(p.tab) === s)
export const GROUPS = [...new Set(P.map((p) => p.group))]

/** Status words and the site chip tone for each (DESIGN.md §6). */
export const STATUS_TONE: Record<Status, string> = { run: 'accent', des: 'violet', plan: 'violet', prop: 'tenet', tbc: 'mute' }
export const STATUS_SHORT: Record<Status, string> = { run: 'Running', des: 'Designed', plan: 'Planned', prop: 'Proposed', tbc: 'To confirm' }

/** The layer a platform flow sits in, read from the layer map. */
export function layerOf(flowId: string) {
  for (const L of LAYERS) for (const R of L.rows) for (const id of R.items) if (IT[id].flow === flowId) return L
  return undefined
}

/** Reading order through the section, for previous and next. */
export const SEQUENCE: { text: string; link: string }[] = [
  { text: 'MACH1 architecture', link: BASE },
  { text: 'Platforms and status', link: `${BASE}platforms` },
  { text: 'Every service', link: `${BASE}services` },
  { text: 'Platform flows', link: `${BASE}flows/` },
  ...P.map((p) => ({ text: p.name, link: flowPath(p.id) })),
  { text: 'End-to-end scenario', link: `${BASE}scenario` }
]
export const countServicesAll = () => Object.values(IT).reduce((a, d) => a + d.svc!.length, 0)
