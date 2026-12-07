import { studio as s } from "./studio";
import { photos as p } from "./photos";
import type { ExecBrief, ExecBlock } from "./briefs-types";

function brief(id: string, blocks: ExecBlock[]): ExecBrief {
  return { id, blocks };
}

export const capabilityBriefs: ExecBrief[] = [
  brief("executive-search", [
    {
      type: "weights",
      kicker: "Leadership assessment framework",
      title: "How a board should weight a C-suite name",
      rows: [
        { criterion: "Strategic range", weight: "25%", reading: "Can they set a three-year direction the organisation can actually fund and staff — not only describe the industry." },
        { criterion: "Delivery under constraint", weight: "20%", reading: "Verified outcomes when capital, talent or regulation was the bottleneck — not a bull-market CV." },
        { criterion: "Stakeholder load", weight: "20%", reading: "Board, family office, regulator, or PE — we test the room they must survive, not a generic 'leadership presence'." },
        { criterion: "Governance fit", weight: "15%", reading: "How they use a board, how they handle bad news, how they treat the second line." },
        { criterion: "Market fluency", weight: "10%", reading: "GCC operating reality: visa, capital flows, and the informal system." },
        { criterion: "First-hundred-days realism", weight: "10%", reading: "A plan that names what they will not do. Heroic ninety-day decks are a warning." },
      ],
    },
    {
      type: "ladder",
      kicker: "Search methodology",
      title: "The retained sequence we will not compress",
      rungs: [
        { stage: "Mandate", title: "The board writes the problem", copy: "Remit, reporting line, deal-breakers, and the politics of the appointment — on paper." },
        { stage: "Map", title: "The market is named", copy: "Who holds comparable seats, who is movable, who is off-limits. The map is the work product." },
        { stage: "Approach", title: "The partner calls", copy: "No advertised role. The candidate hears the brief before the employer, unless already consented." },
        { stage: "Evidence", title: "Scorecard and off-list references", copy: "We recommend a name we can defend in a closed session, including the ways they fail." },
      ],
    },
    {
      type: "questions",
      kicker: "Before the search starts",
      title: "Questions that save a wasted retained fee",
      questions: [
        { q: "Is this a replacement, a new seat, or a political solution?", why: "The market map and the confidentiality protocol change with the answer." },
        { q: "Will the package attract the calibre in the specification?", why: "If not, the first deliverable is that sentence — not a longlist of people who will say no." },
        { q: "Who can say no late?", why: "A silent chairman is the usual reason searches die in month four." },
      ],
    },
  ]),

  brief("permanent-recruitment", [
    {
      type: "drivers",
      kicker: "Why permanent hires still fail",
      title: "The four leaks in a 'good enough' shortlist",
      drivers: [
        { mark: "01", label: "Unwritten criteria", copy: "The hiring manager's real veto is never in the job description. We extract it before we call anyone." },
        { mark: "02", label: "Interview as chat", copy: "Unstructured conversations select for fluency, not for the work. We score against the profile." },
        { mark: "03", label: "Reference theatre", copy: "On-list referees are a performance. We ask who would not hire them again, and why they left." },
        { mark: "04", label: "Onboarding as afterthought", copy: "A permanent hire without a first-ninety-days owner is a probation lottery." },
      ],
    },
    {
      type: "gates",
      kicker: "Shortlist gates",
      title: "A name does not reach you until it clears these",
      gates: [
        { name: "Profile match", copy: "Must-haves versus nice-to-haves, written. Stretch is labelled as stretch.", test: "Scorecard complete" },
        { name: "Evidence of delivery", copy: "Outcomes in comparable conditions — team size, budget, market.", test: "Verifiable examples" },
        { name: "Motivation that will hold", copy: "Why this role, why now, why they would leave. Restlessness is not ambition.", test: "Consultant judgement recorded" },
        { name: "Reference that would survive HR", copy: "At least one off-list conversation on senior work.", test: "Notes on file" },
      ],
    },
    {
      type: "yield",
      kicker: "Value chain",
      title: "From requisition to a hire that stays",
      steps: [
        { from: "Requisition", to: "Profile", how: "A conversation that produces criteria, not a copied JD." },
        { from: "Profile", to: "Market", how: "Mapped sources: who already does this work well." },
        { from: "Market", to: "Evidence", how: "Interviews designed against the scorecard." },
        { from: "Offer", to: "Hold", how: "Resignation support and a manager who owns week one." },
      ],
    },
  ]),

  brief("contract-staffing", [
    {
      type: "heat",
      kicker: "Where contract goes wrong",
      title: "Risk that is not on the day-rate",
      rows: [
        { axis: "Misclassification / employment status", level: "high" },
        { axis: "Visa and sponsorship lag", level: "high" },
        { axis: "Knowledge walking out at day 90", level: "mid" },
        { axis: "Manager treating contractors as permanent", level: "mid" },
        { axis: "Rate inflation without a statement of work", level: "high" },
        { axis: "Security and access on exit", level: "high" },
      ],
    },
    {
      type: "horizon",
      kicker: "Capacity planning",
      title: "Contract as a designed instrument, not a panic button",
      near: { title: "This sprint", copy: "Cover a named gap with a statement of work, an owner, and an end date." },
      mid: { title: "This year", copy: "A bench of pre-cleared specialists for the roles you repeatedly surge." },
      far: { title: "The model", copy: "Which work should never be permanent — and which contract habit is hiding an unapproved headcount." },
    },
    {
      type: "paths",
      kicker: "Two contract logics",
      title: "Cover versus capability",
      left: {
        eyebrow: "Cover",
        heading: "Keep the machine running",
        copy: "Parental leave, project spike, sudden resignation. Speed and compliance matter more than culture-fit essays.",
        points: ["Clear end date", "Access checklist", "Handover artefact", "Day-rate vs outcome"],
      },
      right: {
        eyebrow: "Capability",
        heading: "Buy a skill you should not staff yet",
        copy: "A specialist you may later convert — or a skill you will always buy. Decide which before the contractor arrives.",
        points: ["Conversion criteria written", "Knowledge transfer plan", "No accidental management load", "IP and confidentiality"],
      },
    },
  ]),

  brief("volume-hiring", [
    {
      type: "ladder",
      kicker: "Mobilisation model",
      title: "Volume is a control-tower problem",
      rungs: [
        { stage: "Design", title: "One profile, many seats", copy: "If the role is not standardisable, it is not a volume mandate — it is many searches pretending to be one." },
        { stage: "Channel", title: "Sources with a forecast", copy: "Which geographies, agencies, and internal referrals will actually yield. Hope is not a channel mix." },
        { stage: "Factory", title: "Assessment that scales", copy: "Structured screens, group exercises, and a decision SLA. Heroic interviewing does not survive week three." },
        { stage: "Landing", title: "Onboarding as a wave", copy: "Visas, housing, uniforms, roster — the operation must absorb the class, not drown in it." },
      ],
    },
    {
      type: "map",
      kicker: "Mobilisation map",
      title: "Where the volume usually lives",
      cells: [
        { region: "Hospitality", title: "Opening and seasonal waves", copy: "Rooms, F&B, stewarding — timed to a property date, not a HR wish." },
        { region: "Facilities", title: "Soft services at scale", copy: "Attendance, language, and shift discipline as the product." },
        { region: "Retail", title: "Store openings", copy: "A trained cohort before the doors, not a scramble in week one." },
        { region: "Projects", title: "Time-bound build-ups", copy: "A demobilisation plan is part of the brief, or you will invent permanent headcount." },
        { region: "Shared services", title: "Process roles", copy: "Accuracy and language over 'potential'. The work is the work." },
        { region: "Compliance", title: "The visa spine", copy: "Volume without a PRO calendar is a rumour of a workforce." },
      ],
    },
    {
      type: "heat",
      kicker: "Control points",
      title: "What we watch while the wave runs",
      rows: [
        { axis: "Show-up rate after offer", level: "high" },
        { axis: "Visa cycle time", level: "high" },
        { axis: "Assessment consistency across panels", level: "mid" },
        { axis: "Hiring-manager bottleneck", level: "high" },
        { axis: "Early attrition in week 4–8", level: "high" },
      ],
    },
  ]),

  brief("international-recruitment", [
    {
      type: "map",
      kicker: "Talent-market dynamics",
      title: "Cross-border hiring is a corridor, not a job board",
      cells: [
        { region: "Origin", title: "Where the craft actually sits", copy: "We map professions to countries that produce them at the grade you need — not to wherever CVs are cheapest." },
        { region: "Ethics", title: "How people are reached", copy: "No fee charged to candidates. Transparent terms. We will not work a corridor we cannot defend." },
        { region: "Mobility", title: "Whether they can actually arrive", copy: "Attestation, medicals, family, and the gap between offer and first paid day." },
        { region: "Landing", title: "Whether they stay", copy: "Housing, schooling, and the job they were sold versus the job that exists." },
        { region: "Law", title: "Who is the employer", copy: "Sponsorship, secondment, and the fiction of 'they’ll sort visa' as a plan." },
        { region: "Reputation", title: "The corridor remembers", copy: "A badly handled cohort poisons a source market for years." },
      ],
    },
    {
      type: "tension",
      kicker: "The inherent conflict",
      title: "Cost, speed, and dignity on one page",
      pairs: [
        { left: "Client urgency", right: "Candidate reality", resolution: "We will not collapse medicals, notice periods and family decisions into a fantasy start date." },
        { left: "Localisation pressure", right: "Imported skill", resolution: "The brief must say which seats are national-talent seats and which are genuinely scarce." },
      ],
    },
    {
      type: "gates",
      kicker: "Corridor gates",
      title: "We do not fly hope",
      gates: [
        { name: "Legal path exists", copy: "A visa class that matches the work, with a timeline the operation can live with.", test: "PRO view in writing" },
        { name: "Offer is complete", copy: "Package, housing, flights, medical, and who pays for what — before the candidate resigns at origin.", test: "Written offer pack" },
        { name: "Receiving manager ready", copy: "A named owner on the ground for week one. Airport pickup is not onboarding.", test: "Landing checklist" },
      ],
    },
  ]),

  brief("hr-strategy-advisory", [
    {
      type: "thesis",
      kicker: "Advisory thesis",
      title: "HR strategy is a capital allocation memo for people.",
      lead: "Which capabilities you will build, buy, or stop. What the wage bill is for. How leaders will be held to a people P&L. If it cannot be presented to a board as choices with trade-offs, it is an activity list.",
      image: p.boardroom,
      imageAlt: "Board in a people-strategy discussion",
    },
    {
      type: "layers",
      kicker: "People strategy stack",
      title: "Four decisions every HR strategy must make",
      layers: [
        { band: "Portfolio", name: "Which work deserves talent density", copy: "Not every function needs 'A players'. We name the few that do, and the cost of that choice." },
        { band: "Build vs buy", name: "Training program, hire, or partner", copy: "A written rule per capability — or the organisation will improvise expensively." },
        { band: "Architecture", name: "How HR itself is designed", copy: "Business partners, centres of excellence, operations. Ambiguous HR structures produce ambiguous advice." },
        { band: "Cadence", name: "The people operating rhythm", copy: "Workforce plan, talent review, pay cycle, and the three numbers the CEO actually sees." },
      ],
    },
    {
      type: "questions",
      kicker: "Board questions",
      title: "What we put in front of the executive committee",
      questions: [
        { q: "If we freeze hiring in two functions, which two — and what breaks?", why: "Strategy without a stop-doing list is inflation." },
        { q: "Where is the wage bill buying insurance versus advantage?", why: "Some cost is risk cover. Some is a bet. They should not be mixed." },
        { q: "Who is accountable for a failed people outcome?", why: "If the answer is 'HR', the operating model is already wrong." },
      ],
    },
  ]),

  brief("organisational-design", [
    {
      type: "split",
      kicker: "Design studio",
      title: "Structure is a theory of how value is created.",
      lead: "Boxes are easy. Interfaces are the work: who owns the client, who owns the asset, who owns the P&L, and what happens when those answers conflict. We draw the structure last.",
      image: p.workshopWall,
      imageAlt: "Leaders testing organisational options on a workshop wall",
      items: [
        { title: "Value streams first", copy: "Map how work creates a result for a client or asset, then group people around that — not around history." },
        { title: "Decision rights", copy: "A RASCI that leadership will actually use. If everything is 'consulted', nothing is owned." },
        { title: "Spans that can manage", copy: "A manager with eighteen direct reports is a rumour of management." },
        { title: "The informal chart", copy: "We interview for the real routing of work. Redesigning the official chart alone is interior decoration." },
      ],
    },
    {
      type: "tension",
      kicker: "Classic design tensions",
      title: "We make the trade-off explicit",
      pairs: [
        { left: "Function", right: "Geography", resolution: "One primary axis, one dotted. Dual-primary is a meeting culture." },
        { left: "Specialist excellence", right: "Generalist speed", resolution: "Centres of excellence need a service-level agreement with the line, or they become a priesthood." },
        { left: "Stability", right: "Reorganisation", resolution: "We will not redraw boxes annually. If the strategy has not changed, neither should the structure." },
      ],
    },
    {
      type: "ladder",
      kicker: "Design method",
      title: "From current state to a structure people can inhabit",
      rungs: [
        { stage: "See", title: "Current operating reality", copy: "Formal chart, informal routing, decision latency, and the roles that currently hold the place together." },
        { stage: "Options", title: "Two or three architectures", copy: "Each with cost, political load, and what would have to be true." },
        { stage: "Choose", title: "A decision, not a workshop consensus", copy: "The CEO or owner picks. We document dissent so it does not return as sabotage." },
        { stage: "Install", title: "Names, dates, communications", copy: "A structure without a transition plan is a rumour leaked on a Sunday." },
      ],
    },
  ]),

  brief("workforce-planning", [
    {
      type: "horizon",
      kicker: "Demand modelled, not guessed",
      title: "Three clocks of workforce need",
      near: { title: "This cycle", copy: "Requisitions, contractors, and overtime as a designed mix — not a surprise in month eleven." },
      mid: { title: "This strategy period", copy: "Capability build: which roles must exist that do not exist today, and the lead time to create them." },
      far: { title: "Structural shift", copy: "Automation, localisation, and business-mix change. Planning that ignores these is a headcount request with better typography." },
    },
    {
      type: "drivers",
      kicker: "Planning drivers",
      title: "What actually moves the number",
      drivers: [
        { mark: "D1", label: "Volume of work", copy: "Output, assets, rooms, AUM — the operational driver, not last year's FTE plus five percent." },
        { mark: "D2", label: "Productivity assumptions", copy: "Written, challenged, and owned by the line. Inflated productivity is hidden under-hiring." },
        { mark: "D3", label: "Attrition and mobility", copy: "Which roles leak, and whether that is a market fact or a management fact." },
        { mark: "D4", label: "Lead times", copy: "Visa, notice, training. A plan that needs people next month and a six-month corridor is fiction." },
      ],
    },
    {
      type: "heat",
      kicker: "Where plans die",
      title: "Failure heat",
      rows: [
        { axis: "Finance and HR using different headcount truths", level: "high" },
        { axis: "No scenario for a demand drop", level: "mid" },
        { axis: "Critical-role concentration", level: "high" },
        { axis: "Contractor stock treated as free flexibility", level: "high" },
        { axis: "Plan unused in monthly operating reviews", level: "high" },
      ],
    },
  ]),

  brief("employee-relations", [
    {
      type: "tension",
      kicker: "The ER mandate",
      title: "Fairness and performance are supposed to coexist",
      pairs: [
        { left: "Protect the person", right: "Protect the operation", resolution: "We design processes that can do both: evidence, timelines, and a manager who is coached, not abandoned." },
        { left: "Consistency", right: "Context", resolution: "A policy that cannot flex will be ignored. A culture of exceptions is not flex — it is risk." },
      ],
    },
    {
      type: "principles",
      kicker: "ER operating principles",
      title: "How we want managers to behave when it is uncomfortable",
      principles: [
        { title: "Early is cheaper", copy: "Most ER cost is delay. We train managers to document and speak while the issue is still small." },
        { title: "The file is the memory", copy: "If it is not written, it did not happen — for the employee and for the firm." },
        { title: "One process, many tones", copy: "Misconduct, capability, and redundancy are different crafts. Mixing them is how firms lose." },
      ],
    },
    {
      type: "questions",
      kicker: "Diagnostic questions",
      title: "What we ask when ER volume spikes",
      questions: [
        { q: "Is this a manager skill problem or a design problem?", why: "Unclear roles produce conflict that looks interpersonal." },
        { q: "Are the same names appearing as subjects and as complainants?", why: "A pattern is a leadership issue, not a case load." },
        { q: "Does the policy match UAE labour reality?", why: "Imported handbooks create unenforceable theatre." },
      ],
    },
  ]),

  brief("hr-outsourcing", [
    {
      type: "layers",
      kicker: "What can actually leave the building",
      title: "Outsourcing is a control design, not a cost story",
      layers: [
        { band: "Transactional", name: "Payroll, admin, visas", copy: "High volume, high compliance, low judgement. The first legitimate layer to lift." },
        { band: "Centres", name: "Recruitment operations, HRIS, reporting", copy: "Can leave if SLAs and data ownership are explicit." },
        { band: "Partnering", name: "Business-partner judgement", copy: "Rarely outsource well. If you do, you are buying a retained advisor, not a BPO." },
        { band: "Reserved", name: "What the employer must keep", copy: "Disciplinary decisions, compensation philosophy, and the relationship with the regulator." },
      ],
    },
    {
      type: "weights",
      kicker: "Vendor decision matrix",
      title: "How we would choose an HR operations partner",
      rows: [
        { criterion: "Control evidence", weight: "25%", reading: "Can they show segregation of duties, audit trails, and a named owner when something breaks." },
        { criterion: "UAE operating fluency", weight: "20%", reading: "WPS, MOHRE, visas — not a generic global playbook with a local sticker." },
        { criterion: "Exit option", weight: "20%", reading: "Data, SOPs, and people you can take back. Lock-in is not partnership." },
        { criterion: "Service design", weight: "20%", reading: "Ticketing is not a relationship. We want SLAs that match the employee moment (join, leave, pay)." },
        { criterion: "Price transparency", weight: "15%", reading: "Change-request culture is where the saving disappears." },
      ],
    },
    {
      type: "gates",
      kicker: "Transition gates",
      title: "We do not cut over on a hope",
      gates: [
        { name: "Process inventory", copy: "Every HR process mapped with inputs, systems, and exceptions.", test: "Signed inventory" },
        { name: "Parallel run", copy: "At least one payroll cycle in parallel with a reconciliation.", test: "Variances explained" },
        { name: "Employee channel", copy: "People know who to call on day one of the new model.", test: "Comms issued" },
      ],
    },
  ]),

  brief("leadership-development", [
    {
      type: "ladder",
      kicker: "Development architecture",
      title: "Leaders are built against the jobs they will hold",
      rungs: [
        { stage: "Demand", title: "The seats that matter", copy: "Which roles, if weakly held, damage the enterprise. Development spend follows that list." },
        { stage: "Diagnosis", title: "Evidence, not 360 theatre", copy: "What the person actually does under pressure — observation, data, and a calibrated view." },
        { stage: "Design", title: "A pathway with work in it", copy: "Stretches, exposure, coaching, and a piece of real P&L or people responsibility." },
        { stage: "Proof", title: "The job is the exam", copy: "Promotion is a decision against a standard, not a certificate of attendance." },
      ],
    },
    {
      type: "film",
      kicker: "The work of leading",
      title: "Development happens in rooms like these",
      frames: [
        { image: p.mentoring, alt: "Leadership forum in session", caption: "Collective judgement" },
        { image: p.coachingOneToOne, alt: "Executive and coach in a private working conversation", caption: "Individual work" },
        { image: s.recLeadership, alt: "Leader walking the organisation", caption: "The floor" },
        { image: p.recPanelInterview, alt: "Assessment centre tables", caption: "Evidence" },
      ],
    },
    {
      type: "principles",
      kicker: "What we will not call development",
      title: "A short prohibition list",
      principles: [
        { title: "No offsites as strategy", copy: "A mountain and a facilitator is not a leadership system." },
        { title: "No generic competency clouds", copy: "We train against the decisions this firm actually requires." },
        { title: "No orphan programmes", copy: "If the line manager is not in the design, cancel it." },
      ],
    },
  ]),

  brief("succession-planning", [
    {
      type: "horizon",
      kicker: "Succession clocks",
      title: "Ready now is not the same as ready later",
      near: { title: "Emergency cover", copy: "Who can hold the seat for ninety days without pretending they are the successor." },
      mid: { title: "Ready in role", copy: "Named people with a development path, a sponsor, and a date we are willing to defend." },
      far: { title: "Bench strength", copy: "The pipeline two appointments out — or you will always buy from the market in a panic." },
    },
    {
      type: "gates",
      kicker: "Nomination gates",
      title: "A name on a nine-box is not a succession plan",
      gates: [
        { name: "Role criticality", copy: "The seat is actually material — not a courtesy inclusion.", test: "Impact statement" },
        { name: "Evidence of readiness", copy: "Delivery in comparable complexity, not loyalty or tenure.", test: "Calibrated notes" },
        { name: "Person knows enough", copy: "Secret slates produce shocked successors. We agree what can be said.", test: "Disclosure protocol" },
        { name: "If nobody is ready", copy: "A market map exists. Hope is not a bench.", test: "External option named" },
      ],
    },
    {
      type: "layers",
      kicker: "Plan architecture",
      title: "What a usable succession file contains",
      layers: [
        { band: "Seats", name: "Critical role list", copy: "Short. If everything is critical, nothing is." },
        { band: "People", name: "Named successors with gaps", copy: "Strengths, derailers, and the assignment that would close the gap." },
        { band: "Actions", name: "Moves this year", copy: "Rotations, exposure, or an external search — dated." },
        { band: "Governance", name: "Who reviews", copy: "A talent committee that can disagree with the line. Otherwise it is a popularity chart." },
      ],
    },
  ]),

  brief("executive-coaching", [
    {
      type: "paths",
      kicker: "Two coaching logics",
      title: "Performance coaching is not therapy with a better postcode",
      left: {
        eyebrow: "Role",
        heading: "The job is the curriculum",
        copy: "A newly appointed executive, a stalled P&L, a board that has lost confidence. Coaching is a structured working alliance against those facts.",
        points: ["Sponsor in the room at the start", "Goals that a board would recognise", "Observation of real meetings", "An end date"],
      },
      right: {
        eyebrow: "Person",
        heading: "The pattern underneath the job",
        copy: "When the constraint is how they use power, hear dissent, or recover from a miss. Still contracted, still evidenced — not an open-ended friendship.",
        points: ["Clear psychological contract", "Confidentiality limits stated", "No coaching around a live ER case in secret", "Referral out when it is not coaching"],
      },
    },
    {
      type: "questions",
      kicker: "Before we accept a mandate",
      title: "Coaching questions we will not skip",
      questions: [
        { q: "Is the organisation asking for coaching to avoid a performance decision?", why: "We will not be the velvet alternative to a conversation the manager will not have." },
        { q: "Who is the client — the executive, the sponsor, or both?", why: "Split loyalty without a contract is how coaching becomes political cover." },
        { q: "What would 'better' look like in the work, not in the room?", why: "If we cannot observe it, we cannot claim it." },
      ],
    },
    {
      type: "principles",
      kicker: "Practice rules",
      title: "How we hold the work",
      principles: [
        { title: "Contract in writing", copy: "Objectives, cadence, confidentiality, and how we will know to stop." },
        { title: "The sponsor is not a spy", copy: "Tripartite conversations are designed, not leaked." },
        { title: "Chemistry is necessary and insufficient", copy: "We will decline a fit that feels warm and has no work in it." },
      ],
    },
  ]),

  brief("corporate-training", [
    {
      type: "film",
      kicker: "Training as operations",
      title: "The room is a means. The job is the end.",
      frames: [
        { image: p.trainingSeminar, alt: "Cohort working through a live module", caption: "The room" },
        { image: p.trainingSeminar, alt: "Faculty with a professional training cohort", caption: "The pathway" },
        { image: p.recHiringPanel, alt: "The floor where the skill must land", caption: "The job" },
        { image: s.opsApron, alt: "Operations environment", caption: "The test" },
      ],
    },
    {
      type: "ladder",
      kicker: "Instructional sequence",
      title: "From a request for 'a course' to a change in the work",
      rungs: [
        { stage: "Need", title: "What is failing in the job", copy: "A training request is often a process, kit, or manager request in disguise. We say so." },
        { stage: "Design", title: "Practice, not slides", copy: "Rehearsal of the actual conversations, systems, and judgements." },
        { stage: "Deliver", title: "Cohorts that match the roster", copy: "If the operation cannot release people, we redesign the format — we do not pretend." },
        { stage: "Transfer", title: "Manager observation", copy: "A checklist the line uses two weeks later. Happy sheets are not evidence." },
      ],
    },
    {
      type: "yield",
      kicker: "Value chain",
      title: "How training spend becomes capability",
      steps: [
        { from: "Symptom", to: "Skill gap", how: "Separate knowledge, skill, will, and system." },
        { from: "Skill gap", to: "Practice design", how: "The smallest intervention that changes the job." },
        { from: "Practice", to: "Observed standard", how: "What 'good' looks like on the floor." },
      ],
    },
  ]),

  brief("performance-management", [
    {
      type: "weights",
      kicker: "What the system is actually for",
      title: "A performance framework is a decision machine",
      rows: [
        { criterion: "Goal quality", weight: "25%", reading: "Few, owned, and in the language of the job — not a cascade of corporate poetry." },
        { criterion: "Manager capability", weight: "25%", reading: "If managers cannot have the conversation, the software will not save you." },
        { criterion: "Calibration", weight: "20%", reading: "A room that can disagree. Rating inflation is a culture, not a form design." },
        { criterion: "Consequence", weight: "20%", reading: "Pay, development, and exit must actually move — or people will treat the cycle as theatre." },
        { criterion: "Rhythm", weight: "10%", reading: "Continuous enough to be useful; formal enough to be fair." },
      ],
    },
    {
      type: "heat",
      kicker: "Failure heat",
      title: "Where performance systems rot",
      rows: [
        { axis: "Goals set in March for a January year", level: "high" },
        { axis: "No link to compensation philosophy", level: "high" },
        { axis: "HR owning ratings the line will not defend", level: "mid" },
        { axis: "High-performer neglect", level: "mid" },
        { axis: "Underperformance delayed into ER", level: "high" },
      ],
    },
    {
      type: "ladder",
      kicker: "Cycle design",
      title: "A year that managers can actually run",
      rungs: [
        { stage: "Set", title: "Goals that fit the work", copy: "Written with the manager, not downloaded from a portal the night before." },
        { stage: "See", title: "Evidence in the flow of work", copy: "Notes, outcomes, customer or internal data — not memory in December." },
        { stage: "Calibrate", title: "A conversation between managers", copy: "Relative, honest, and minuted." },
        { stage: "Act", title: "Pay, plan, or exit", copy: "The cycle ends in a decision, not a PDF." },
      ],
    },
  ]),

  brief("payroll-management", [
    {
      type: "ladder",
      kicker: "Operating calendar",
      title: "Payroll is a monthly factory with no forgiveness",
      rungs: [
        { stage: "Lock", title: "Cut-off is a law", copy: "Joiners, leavers, and salary changes after cut-off are next cycle — unless a named exception process exists." },
        { stage: "Compute", title: "Gross to net with exceptions flagged", copy: "Negative net, duplicate IBANs, missing IDs — humans see only the exceptions." },
        { stage: "Control", title: "Maker and checker", copy: "The person who prepares does not approve. This is not optional in a serious payroll." },
        { stage: "Pay & prove", title: "WPS, payslips, journals", copy: "The bank file, the employee artefact, and the finance artefact must reconcile." },
      ],
    },
    {
      type: "split",
      kicker: "Control room",
      title: "A payroll you cannot audit is a rumour of a payroll.",
      lead: "We design the calendar, the segregation of duties, the exception log, and the service tiers. The software is a consequence of that design — not a substitute for it.",
      image: s.payControls,
      imageAlt: "Payroll control screens in a quiet operations room",
      flip: true,
      items: [
        { title: "Exception log", copy: "Every manual adjustment has a reason, an approver, and a trail." },
        { title: "Employee channel", copy: "Payslip questions have a response standard. Silence produces WhatsApp payroll." },
        { title: "Finance handshake", copy: "Cost centre journals that match the register. Two truths is how fraud hides." },
      ],
    },
    {
      type: "drivers",
      kicker: "What breaks payroll",
      title: "The usual operational failures",
      drivers: [
        { mark: "T", label: "Time data", copy: "Overtime and attendance arriving as folklore." },
        { mark: "B", label: "Bank data", copy: "IBAN changes without dual control." },
        { mark: "V", label: "Variable pay", copy: "Commission schemes only the sales director understands." },
        { mark: "L", label: "Leavers", copy: "Access and last pay out of sync — a compliance and a human failure." },
      ],
    },
  ]),

  brief("wage-protection-system", [
    {
      type: "gates",
      kicker: "Four gates before pay day",
      title: "Nothing leaves the building until each gate has signed.",
      gates: [
        { name: "Register integrity", copy: "The people in the payroll are the people in the establishment — including the awkward cases.", test: "Reconciliation before SIF" },
        { name: "Bank path", copy: "Agent bank, timings, and what happens on a rejected line.", test: "Written runbook" },
        { name: "Confirmation", copy: "WPS acknowledgement matched line by line, not 'the bank said it went'.", test: "Exception list closed" },
        { name: "Employee proof", copy: "Payslip and WPS story match. Discrepancy is an ER incident, not a shrug.", test: "Sample check" },
      ],
    },
    {
      type: "heat",
      kicker: "Where WPS bites",
      title: "Where a payroll file gets rejected",
      rows: [
        { axis: "Late or missed SIF", level: "high" },
        { axis: "Cash or off-cycle promises", level: "high" },
        { axis: "Establishment vs actual headcount drift", level: "mid" },
        { axis: "Variable pay misunderstood by employees", level: "mid" },
        { axis: "No owner when the bank rejects", level: "high" },
      ],
    },
    {
      type: "principles",
      kicker: "WPS principles",
      title: "Where wage protection is won or lost, week by week.",
      principles: [
        { title: "On time is the product", copy: "A perfect calculation paid late is still a failure of the system the law cares about." },
        { title: "One story of pay", copy: "Contract, payroll, WPS, and payslip must narrate the same month." },
        { title: "Exceptions are designed", copy: "Advances, deductions, and corrections have a path — or they become informal and illegal." },
      ],
    },
  ]),

  brief("visa-pro-services", [
    {
      type: "ladder",
      kicker: "Mobility operating model",
      title: "A visa is a project with a critical path",
      rungs: [
        { stage: "Entry", title: "The person and the establishment", copy: "Passport, qualifications, medical fitness, and whether this employer can sponsor this role." },
        { stage: "File", title: "Attestation and completeness", copy: "Missing papers are not a surprise if the checklist is real. We run the checklist." },
        { stage: "State", title: "Applications in the right order", copy: "Entry permit, status change, Emirates ID, labour — sequence errors cost weeks." },
        { stage: "Live", title: "The person can work", copy: "Medical insurance, labour card, and a manager who knows the start date is real." },
      ],
    },
    {
      type: "split",
      kicker: "The hall and the file",
      title: "PRO work is logistics married to law.",
      lead: "We run visas as a pipeline with statuses a hiring manager can see. Mystery and 'it's with the government' is not an operating model.",
      image: s.visaHall,
      imageAlt: "Quiet government-services hall",
      items: [
        { title: "Status the business can see", copy: "A tracker with dates, blockers, and the next human action." },
        { title: "Family as part of the offer", copy: "If dependants are in the package, they are in the critical path — not an afterthought." },
        { title: "Exit as carefully as entry", copy: "Cancellations, absconding risk, and the last working day are designed." },
      ],
    },
    {
      type: "map",
      kicker: "Corridor map",
      title: "Typical visa work we actually run",
      cells: [
        { region: "New hire", title: "Outside country", copy: "Entry permit to labour card — the full spine." },
        { region: "New hire", title: "In country status change", copy: "Different critical path, different risks." },
        { region: "Life event", title: "Dependants and amendments", copy: "Marriage, children, lost passports — still a project." },
        { region: "End", title: "Cancellation and transfer", copy: "The reputation of the employer in the labour market is made here." },
      ],
    },
  ]),

  brief("end-of-service-benefits", [
    {
      type: "yield",
      kicker: "EOSB as a calculation you can defend",
      title: "From service history to a figure that survives a dispute",
      steps: [
        { from: "Record", to: "Service", how: "Join date, unpaid gaps, and what counts as continuous service — agreed, not argued later." },
        { from: "Service", to: "Wage basis", how: "What is in 'wage' for EOSB under the applicable regime — written in the policy." },
        { from: "Basis", to: "Accrual", how: "A method that can be reproduced by a second person with the same file." },
        { from: "Accrual", to: "Settlement", how: "Paid with the last payroll, documented, and understood by the leaver." },
      ],
    },
    {
      type: "split",
      kicker: "The file",
      title: "End of service is a moment of truth for the whole HR record.",
      lead: "If the file cannot support the calculation, you will pay twice: once in money, once in reputation. We design the policy, the calculator, and the conversation.",
      image: s.eosbLedger,
      imageAlt: "End-of-service working ledger",
      flip: true,
      items: [
        { title: "Policy clarity", copy: "Limited contract, unlimited, and the current UAE regime — employees should not learn this on exit day." },
        { title: "Dual computation", copy: "Maker and checker on material leavers." },
        { title: "The conversation", copy: "A leaver who understands the figure is a closed file. A surprise is an ER case." },
      ],
    },
    {
      type: "questions",
      kicker: "Questions employers postpone",
      title: "Ask these before the resignation letter",
      questions: [
        { q: "Do managers know what unofficial promises do to EOSB?", why: "Side deals on 'salary' become disputes." },
        { q: "Is the HRIS history trustworthy back to join date?", why: "If not, every senior exit is a reconstruction project." },
        { q: "Who explains the number?", why: "Payroll printing a figure without a human explanation is how rumours start." },
      ],
    },
  ]),

  brief("labour-law-compliance", [
    {
      type: "split",
      kicker: "The library and the floor",
      title: "Labour law is a living operating constraint.",
      lead: "Handbooks copied from another jurisdiction are a liability. We translate UAE labour reality into contracts, policies, manager scripts, and the audits that prove you meant it.",
      image: s.legalLibrary,
      imageAlt: "Institutional library used for labour-law work",
      items: [
        { title: "Contracts that match the work", copy: "Hours, workplace, variable pay, and confidentiality that a court would recognise." },
        { title: "Policies people can use", copy: "Leave, discipline, grievance, and working time — in language managers will actually open." },
        { title: "Change control", copy: "When the law moves, the templates move. A PDF from 2019 is not a compliance programme." },
      ],
    },
    {
      type: "heat",
      kicker: "Exposure heat",
      title: "Where firms usually discover they were informal",
      rows: [
        { axis: "Working time and unpaid overtime culture", level: "high" },
        { axis: "Termination process vs termination mood", level: "high" },
        { axis: "Wage deductions without a lawful basis", level: "high" },
        { axis: "Non-compete theatre", level: "mid" },
        { axis: "Contractor vs employee reality", level: "high" },
      ],
    },
    {
      type: "principles",
      kicker: "Compliance principles",
      title: "How we keep law connected to management",
      principles: [
        { title: "Managers first", copy: "A legally perfect policy that managers cannot apply will be ignored, then litigated." },
        { title: "Evidence over anecdote", copy: "Time records, warnings, and pay files — the artefacts the process requires." },
        { title: "No surprise cruelty", copy: "Fair process is not softness. It is how a serious employer uses power." },
      ],
    },
  ]),
  brief("assessment-referencing", [
    {
      type: "weights",
      kicker: "Assessment architecture",
      title: "How a committee should weight a name",
      rows: [
        { criterion: "Delivery under constraint", weight: "30%", reading: "Named outcomes when capital, time or people were the bottleneck — not a bull-market CV." },
        { criterion: "Comparable interview evidence", weight: "25%", reading: "The same questions, scored the same way. Chemistry is recorded; it does not get a veto." },
        { criterion: "Off-list references", weight: "25%", reading: "A former manager, a peer, a report — at least one person the candidate did not nominate." },
        { criterion: "How they fail", weight: "20%", reading: "A recommendation that cannot name risk is a sales document." },
      ],
    },
    {
      type: "ladder",
      kicker: "The sequence we will not compress",
      title: "Scorecard, conversation, reference, pack",
      rungs: [
        { stage: "Specify", title: "The success profile is signed", copy: "Deal-breakers on paper before anyone is seen. Mid-process rewriting is how panels hire the last impressive person." },
        { stage: "Assess", title: "Evidence, not audition", copy: "Structured interviews and, where useful, a work sample from your operation." },
        { stage: "Reference", title: "Off-list, specific, written", copy: "We ask about the work under pressure and the people they led." },
        { stage: "Recommend", title: "A pack a closed session can use", copy: "Including dissent. If we cannot write why this name, we do not have a recommendation." },
      ],
    },
    {
      type: "questions",
      kicker: "Before the first interview",
      title: "Questions that save a wasted panel",
      questions: [
        { q: "Who can actually close this hire?", why: "A committee that cannot decide will burn every name that was ever going to move." },
        { q: "What would make us walk away from an otherwise impressive candidate?", why: "If you cannot name it, the scorecard is decoration." },
        { q: "Whose references will we accept as decisive?", why: "Friends named by the candidate are testimonials. We need people they did not choose." },
      ],
    },
  ]),
  brief("offer-onboarding", [
    {
      type: "yield",
      kicker: "From signature to tenure",
      title: "The appointment is a sequence, not a moment",
      steps: [
        { from: "Offer", to: "Resignation", how: "Terms that match the brief, rehearsed against the counter-offer the current employer will make." },
        { from: "Resignation", to: "Day one", how: "Visa, systems and a manager who is actually in the building." },
        { from: "Day one", to: "Day 100", how: "A plan written with the search: work, relationships, and the decisions they must not invent." },
        { from: "Day 100", to: "Tenure", how: "A partner still on the file. The guarantee is a discipline." },
      ],
    },
    {
      type: "gates",
      kicker: "Landing gates",
      title: "What must be true, or the hire is already failing",
      gates: [
        { name: "Offer", copy: "The letter is the success profile, not a salvage after a better name declined.", test: "Can the candidate explain it at home?" },
        { name: "Start", copy: "The organisation knew the date. IT, the team and the first problem were ready.", test: "Is day one work, or a tour?" },
        { name: "Day 30", copy: "A structured conversation while recovery is still possible.", test: "Did anyone ask?" },
        { name: "Day 100", copy: "The plan’s outcomes, not a vibe.", test: "Would we still recommend this name?" },
      ],
    },
    {
      type: "principles",
      kicker: "Placement principles",
      title: "How we keep a search from ending at the announcement",
      principles: [
        { title: "Stay on the file", copy: "The consultant who ran the search is still accountable after the welcome lunch." },
        { title: "Recover early", copy: "Week three is cheaper than month four. Silence is how placements quietly die." },
        { title: "Do not confuse HR induction with work", copy: "The pack is administration. The plan is the first pieces of real work." },
      ],
    },
  ]),
  brief("rpo", [
    {
      type: "layers",
      kicker: "An embedded hiring operation",
      title: "RPO is a function, not a cheaper agency",
      layers: [
        { band: "Plan", name: "Workforce, not a vacancy pile", copy: "If the plan is not written, the first work is to write it. We will not staff chaos at volume." },
        { band: "Intake", name: "One way a role enters the system", copy: "Owner, scorecard, date. Requisitions without those wait." },
        { band: "Delivery", name: "Mapped or campaign — chosen, not stretched", copy: "Scarce seats are researched. Volume seats are run as a campaign. One method for both is how quality dies." },
        { band: "Inspect", name: "A Monday pack leadership actually opens", copy: "Ageing, source quality, offer outcomes. If it is not on the pack, it is not managed." },
      ],
    },
    {
      type: "horizon",
      kicker: "How an RPO typically runs",
      title: "Stand up, run, transfer",
      near: { title: "Diagnose the requisition reality", copy: "Which managers cannot close, which roles are theatre, which data is fiction." },
      mid: { title: "A weekly operating rhythm", copy: "SLAs on time-to-evidence, not time-to-CV." },
      far: { title: "The Monday after we leave", copy: "Playbooks and a client team that can run the system. Dependency is a failed engagement." },
    },
    {
      type: "questions",
      kicker: "Before you outsource hiring",
      title: "Questions that decide the model",
      questions: [
        { q: "Do you have a workforce plan a finance director would fund?", why: "Without it, RPO is just a larger inbox." },
        { q: "Will hiring managers accept one intake language?", why: "If every department invents a process, an embedded team becomes a translator." },
        { q: "What happens when we leave?", why: "If the honest answer is collapse, we are building a dependency. We would rather decline." },
      ],
    },
  ]),
  brief("talent-mapping", [
    {
      type: "map",
      kicker: "A named market",
      title: "What a map actually contains",
      cells: [
        { region: "Organisations", title: "Who holds the work", copy: "The employers that constitute this market — not a mood about the sector." },
        { region: "Incumbents", title: "Who sits in the seats", copy: "Named people, tenure, whether the seat is real." },
        { region: "Mobility", title: "Who can be approached", copy: "Signals, constraints, and what would have to be true for a conversation." },
        { region: "Off-limits", title: "Who must not be called", copy: "Clients, recent placements, sensitive relationships — recorded before anyone dials." },
      ],
    },
    {
      type: "paths",
      kicker: "What the map is for",
      title: "Search, wait, or redesign the seat",
      left: {
        eyebrow: "Proceed",
        heading: "The market is knowable and movable",
        copy: "A retained search can open without burning names on a weak brief. The map becomes the mandate.",
        points: ["Incumbents named", "Off-limits written", "Compensation ranges that are not gossip"],
      },
      right: {
        eyebrow: "Wait or redesign",
        heading: "The honest output is do not search yet",
        copy: "Succession that has not been admitted, a role that does not exist, a geography you cannot yet describe.",
        points: ["Build internally against a named gap", "Change the specification", "Refresh the map on a dated cycle"],
      },
    },
    {
      type: "principles",
      kicker: "Research principles",
      title: "How we keep a map from becoming a LinkedIn export",
      principles: [
        { title: "Dated", copy: "A map has a shelf life. We will say when it should be refreshed." },
        { title: "Confidential", copy: "Incumbents are not contacted unless the protocol you signed allows it." },
        { title: "Decision-shaped", copy: "The pack answers a question a board can act on. Spreadsheets without a reading are not a product." },
      ],
    },
  ]),
  brief("interim-management", [
    {
      type: "split",
      kicker: "Cover, not furniture",
      title: "An assignment letter is how you avoid an expensive guest",
      lead: "Outcomes, authority, length, and what done looks like. Without those four, you have a contractor with a loftier title.",
      image: p.execWalking,
      imageAlt: "An interim walking into a seat that cannot sit empty",
      items: [
        { title: "Authority visible", copy: "The organisation must be able to see who decides. A shadow adviser cannot hold a function." },
        { title: "Exit designed at arrival", copy: "The last Friday is specified with the first Monday: files, relationships, successor’s week one." },
        { title: "Search is a separate mandate", copy: "Holding the seat while retained search runs is legitimate. Confusing the two is how you hire the person who happened to be in the building." },
      ],
    },
    {
      type: "tension",
      kicker: "The interim bind",
      title: "Speed versus a seat you will regret",
      pairs: [
        { left: "Start on Monday", right: "Someone who has done this assignment", resolution: "Speed is limited by your ability to grant authority, not by our ability to find a free diary." },
        { left: "Cover the gap", right: "Find the permanent name", resolution: "Two instructions. Conversion is a new decision, freshly referenced." },
      ],
    },
    {
      type: "questions",
      kicker: "Before you ask for a name",
      title: "Write the assignment first",
      questions: [
        { q: "What is this person allowed to decide in week one?", why: "If you cannot answer, they will either freeze or overreach." },
        { q: "Is this cover, turnaround, or delayed search?", why: "The profile changes. Mixing them produces a guest who cannot leave." },
        { q: "What does done look like on the last Friday?", why: "Without an end, interim becomes furniture." },
      ],
    },
  ]),
  brief("employer-branding", [
    {
      type: "thesis",
      kicker: "Proof before copy",
      title: "What a brand inherits from its managers",
      lead: "Communications can only tell the truth faster. We start with why people join, stay and leave — then write commitments hiring managers can keep on a bad Tuesday.",
      image: p.marketingTeam,
      imageAlt: "Leadership working the employer proposition as commitments, not adjectives",
    },
    {
      type: "drivers",
      kicker: "Where the brand actually lives",
      title: "Candidates believe the last manager they met",
      drivers: [
        { mark: "01", label: "The interview", copy: "If the hiring manager improvises, your brand is whatever they happened to say." },
        { mark: "02", label: "The offer letter", copy: "A cold, purely legal letter undoes a warm process at the last step." },
        { mark: "03", label: "The first month", copy: "Onboarding that contradicts the pitch is how month-four regret is manufactured." },
        { mark: "04", label: "The leaver", copy: "Exit comments travel faster than a careers site. We read them first." },
      ],
    },
    {
      type: "principles",
      kicker: "Brand discipline",
      title: "What we will not put on a careers page",
      principles: [
        { title: "No unevidenced slogans", copy: "If the floor cannot keep it, we retire the claim." },
        { title: "Managers as the channel", copy: "A campaign cannot outrun a dishonest interview. The playbook is the work." },
        { title: "Corporate brand is a neighbour, not a synonym", copy: "Market perception and candidate experience should agree. How the market sees the firm and how candidates experience it must not contradict. They are not the same brief." },
      ],
    },
  ]),
];
