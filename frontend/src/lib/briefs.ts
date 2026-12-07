import { studio } from "./studio";
import { photos } from "./photos";
import type { ExecBlock, ExecBrief } from "./briefs-types";
import { capabilityBriefs } from "./briefs-capabilities";
import { realEstateBriefs } from "./briefs-real-estate";
import { domesticBriefs } from "./briefs-domestic";

export type { ExecBlock, ExecBrief } from "./briefs-types";

const s = studio;
const p = photos;

function brief(id: string, blocks: ExecBlock[]): ExecBrief {
  return { id, blocks };
}

const briefs: ExecBrief[] = [
  /* -------------------------------- HOME -------------------------------- */
  brief("home", [
    {
      type: "thesis",
      kicker: "Firm thesis",
      title: "People decisions are capital decisions.",
      lead: "A hire, a household appointment or a brokerage operating model is an allocation of risk. We treat the work as diligence: specify the problem, map the market, test the person, and install the operating rhythm that makes the appointment hold.",
      image: s.homeHero,
      imageAlt: "City at dusk — the market in which appointments are made",
    },
    {
      type: "compass",
      kicker: "Where the firm sits",
      title: "Four practices. One standard of evidence.",
      quadrants: [
        { pole: "Recruitment", title: "Appointments under guarantee", copy: "Retained search, permanent and contract hiring judged on verified track record, not advertised volume." },
        { pole: "Consultancy", title: "Structure that pays for itself", copy: "HR, leadership, payroll and transformation work that changes how the organisation actually runs." },
        { pole: "Real estate", title: "The business behind the listing", copy: "Talent, floor operations, sales, management and technology for brokerages and owners — not generic HR." },
        { pole: "Domestic", title: "Private residences, institutional method", copy: "Household, culinary, childcare and estate roles recruited with the same referencing discipline as a C-suite search." },
      ],
    },
    {
      type: "yield",
      kicker: "Value creation",
      title: "How a brief becomes an operating result",
      steps: [
        { from: "Ambiguity", to: "Specification", how: "A written success profile the client signs before the market is touched." },
        { from: "Market", to: "Named map", how: "Who holds the work, who is movable, who must not be approached." },
        { from: "Evidence", to: "Shortlist", how: "Scorecards and off-list references, not chemistry alone." },
        { from: "Appointment", to: "First hundred days", how: "Onboarding rhythm specified with the same care as the search." },
      ],
    },
  ]),

  /* -------------------------------- ABOUT -------------------------------- */
  brief("about", [
    {
      type: "principles",
      kicker: "How the firm is run",
      title: "Operating principles, not slogans",
      principles: [
        { title: "One named owner", copy: "Every mandate has a partner accountable for the brief, the market map and the recommendation. Research is not a substitute for judgement." },
        { title: "Write it down", copy: "Success profiles, scorecards and household standing orders exist on paper before a candidate is called. Implied criteria produce implied results." },
        { title: "Evidence before chemistry", copy: "We like people we would hire. We recommend people we can defend — track record, references, and the conditions under which they fail." },
        { title: "Discretion as process", copy: "Confidentiality is a sequence of permissions, not a mood. Names travel only when the brief requires it." },
      ],
    },
    {
      type: "layers",
      kicker: "Firm architecture",
      title: "What sits underneath the four practices",
      layers: [
        { band: "Governance", name: "Partner review", copy: "Material recommendations pass a second pair of eyes before they leave the building." },
        { band: "Method", name: "Shared research spine", copy: "Market mapping, referencing and onboarding discipline are common even when the craft (search, payroll, household) is not." },
        { band: "Delivery", name: "Practice specialists", copy: "Real estate, hospitality, domestic and corporate HR are staffed by people who work those markets, not generalists rotating through." },
        { band: "Client", name: "Standing relationships", copy: "Repeat briefs are cheaper and faster because the operating context is already known." },
      ],
    },
    {
      type: "questions",
      kicker: "Before you instruct us",
      title: "Questions we ask ourselves about a new client",
      questions: [
        { q: "Is there a decision-maker who will own the appointment?", why: "Searches without an appointing authority become theatre." },
        { q: "Can the problem be specified in writing?", why: "If it cannot, we spend the first week on the brief, not the market." },
        { q: "Will we be allowed to tell the client an inconvenient truth?", why: "Compensation, reporting line or household culture is often the real constraint." },
      ],
    },
  ]),

  /* -------------------------------- CONTACT -------------------------------- */
  brief("contact", [
    {
      type: "split",
      kicker: "How to instruct",
      title: "The quality of the first message determines the quality of the first week.",
      lead: "Write as you would to counsel. Tell us the role or the problem, the decision-maker, the timing, and anything that must not appear in a public description. We reply with a proposed method, not a brochure.",
      image: s.contactDesk,
      imageAlt: "Quiet reception where confidential briefs are received",
      items: [
        { title: "Recruitment and search", copy: "Role, reporting line, compensation band if known, and whether the search is confidential." },
        { title: "Consultancy and payroll", copy: "Headcount, current operating pain, and whether you need diagnosis or an operating takeover." },
        { title: "Real estate practice", copy: "Brokerage, sales, management or capital — and whether the issue is people, process or both." },
        { title: "Domestic and private clients", copy: "Household composition, locations, and the discretion standard you expect." },
      ],
    },
    {
      type: "gates",
      kicker: "Intake",
      title: "What happens after you write",
      gates: [
        { name: "Triage", copy: "A partner reads the note and decides which practice owns the reply.", test: "Clear practice owner within a working day" },
        { name: "Scoping call", copy: "Thirty to forty minutes to test whether we are the right firm and whether the brief is ready.", test: "Go, refine, or decline" },
        { name: "Written method", copy: "If we proceed, you receive the approach, the evidence we will collect, and the decision points.", test: "You can instruct or walk away with a clearer problem" },
      ],
    },
  ]),

  /* -------------------------------- SERVICES -------------------------------- */
  brief("services", [
    {
      type: "drivers",
      kicker: "Why recruitment is a practice",
      title: "Four forces that make hiring harder than it looks",
      drivers: [
        { mark: "01", label: "Opacity", copy: "The best people are rarely looking. Advertised processes capture the available, not the able." },
        { mark: "02", label: "Speed theatre", copy: "Time-to-hire is not a quality metric. A wrong permanent appointment is a multi-year cost." },
        { mark: "03", label: "Visa and mobility", copy: "GCC hiring is a legal and logistics problem as much as a talent problem." },
        { mark: "04", label: "Fit that fails later", copy: "Chemistry in the interview is not evidence of delivery under the actual reporting line." },
      ],
    },
    {
      type: "map",
      kicker: "Service architecture",
      title: "How to enter the recruitment practice",
      cells: [
        { region: "Confidential", title: "Executive search", copy: "Board and C-suite retained work. Named partner, market map, twelve-month guarantee." },
        { region: "Standing", title: "Permanent recruitment", copy: "Evidence-based shortlists for roles that must hold, with referencing that would survive a board query." },
        { region: "Flexible", title: "Contract & sponsored capacity", copy: "Compliant temporary and project resource when the organisation cannot wait for a permanent line." },
        { region: "Scale", title: "Volume & mobilisation", copy: "Project hiring with a control tower, not a pile of CVs." },
        { region: "Cross-border", title: "International recruitment", copy: "Ethical sourcing, mobility, and the paperwork that makes an arrival actually start work." },
        { region: "Planning", title: "Workforce planning", copy: "Demand modelled against supply before the requisitions multiply." },
      ],
    },
    {
      type: "ledger",
      kicker: "How we work a mandate",
      title: "A recruitment operating cadence",
      items: [
        { mark: "1", label: "Named owner", copy: "A consultant accountable for the brief, not a rotating desk." },
        { mark: "2", label: "Written profile", copy: "Criteria signed before outreach. Changing them mid-search is a new search." },
        { mark: "3", label: "Evidence file", copy: "Each shortlisted name carries a scorecard and references, not a personality paragraph." },
        { mark: "4", label: "Guarantee logic", copy: "Retained search is backed because the method is designed to be defensible." },
      ],
    },
  ]),

  /* -------------------------------- CONSULTANCY -------------------------------- */
  brief("consultancy", [
    {
      type: "layers",
      kicker: "Capability stack",
      title: "Consultancy as an operating system, not a slide deck",
      layers: [
        { band: "Strategy", name: "What should be true", copy: "HR strategy, organisational design and workforce planning — the choices that determine cost and capability three years out." },
        { band: "Leadership", name: "Who can make it true", copy: "Development, succession, coaching, training and performance — the people system that either compounds or decays." },
        { band: "Compliance", name: "What must remain true", copy: "Payroll, WPS, visa, end-of-service and labour law — the floor without which culture talk is decoration." },
        { band: "Transformation", name: "What must change", copy: "Management consultancy, digital, brand, training programs and technology — when the current operating model is the constraint." },
      ],
    },
    {
      type: "ladder",
      kicker: "Engagement method",
      title: "From diagnosis to a running system",
      rungs: [
        { stage: "Listen", title: "Issue framing", copy: "We write the problem as a decision: what will be different, for whom, by when, and how we will know." },
        { stage: "See", title: "Operating diagnostic", copy: "Org charts, process, data and the informal system. Workshops without artefacts are entertainment." },
        { stage: "Choose", title: "Design options", copy: "Two or three architectures, with cost, risk and political load made explicit." },
        { stage: "Install", title: "Build and hand over", copy: "Policies, calendars, scorecards and owners. Advice that cannot be operated is unfinished." },
      ],
    },
    {
      type: "questions",
      kicker: "Strategic questions",
      title: "What we refuse to leave implicit",
      questions: [
        { q: "Is this a people problem or a design problem wearing a people costume?", why: "Hiring a star into a broken structure repeats the last failure with better manners." },
        { q: "Who holds the budget and the veto?", why: "Transformation without a single accountable executive becomes a programme office." },
        { q: "What will we stop doing?", why: "New capability that does not retire old work is simply more work." },
      ],
    },
  ]),

  /* -------------------------------- HOSPITALITY -------------------------------- */
  brief("hospitality", [
    {
      type: "film",
      kicker: "The property as a talent system",
      title: "Hospitality is judged in the lobby, the pass, and the night audit",
      frames: [
        { image: s.hospLobby, alt: "Hotel lobby prepared before service", caption: "Arrival standard" },
        { image: s.hospDining, alt: "Dining room set for service", caption: "Food and beverage craft" },
        { image: s.hospCorridor, alt: "Back-of-house corridor", caption: "The unseen operation" },
        { image: s.hospGm, alt: "General manager's office overlooking the property", caption: "The GM as operating owner" },
      ],
    },
    {
      type: "heat",
      kicker: "Market pressure",
      title: "Where hospitality hiring actually fails",
      rows: [
        { axis: "GM and executive committee depth", level: "high" },
        { axis: "Kitchen and F&B leadership", level: "high" },
        { axis: "Rooms division supervision", level: "mid" },
        { axis: "Seasonal mobilisation", level: "high" },
        { axis: "Brand-standard fluency", level: "mid" },
        { axis: "Visa-ready volume hiring", level: "high" },
      ],
    },
    {
      type: "principles",
      kicker: "How we hire hospitality",
      title: "Property logic, not generic HR language",
      principles: [
        { title: "The P&L is the brief", copy: "A rooms director is a margin job. We test commercial judgement, not only service stories." },
        { title: "Watch them work if we can", copy: "Where possible, assessment includes a property walk and a scenario from the actual operation." },
        { title: "Brand is a constraint", copy: "Luxury, lifestyle and volume brands fail for different reasons. We do not mix the maps." },
      ],
    },
  ]),

  /* -------------------------------- EMPLOYERS -------------------------------- */
  brief("employers", [
    {
      type: "weights",
      kicker: "Brief quality",
      title: "How we read an employer instruction",
      rows: [
        { criterion: "Decision rights", weight: "25%", reading: "Who signs, who interviews, who can kill the search. Ambiguity here is the usual delay." },
        { criterion: "Role economics", weight: "20%", reading: "Band, benefits, visa, and whether the package can attract the specified calibre." },
        { criterion: "Success definition", weight: "20%", reading: "What good looks like in twelve months — not a list of years of experience." },
        { criterion: "Market honesty", weight: "20%", reading: "Whether the client will hear that the specification and the package do not meet." },
        { criterion: "Confidentiality need", weight: "15%", reading: "Replacement, restructure, or public hire — the method changes with the politics." },
      ],
    },
    {
      type: "paths",
      kicker: "Two ways to work with us",
      title: "Retained discipline or standing recruitment",
      left: {
        eyebrow: "Confidential / senior",
        heading: "Retained search",
        copy: "One partner, a mapped market, a scorecard, and a guarantee. Used when the appointment is material and the names are not on the open market.",
        points: ["Named partner", "Off-list approach", "Written market map", "Guarantee-backed"],
      },
      right: {
        eyebrow: "Standing / specialist",
        heading: "Recruitment partnership",
        copy: "A consultant who already knows the function, the compensation reality and the visa constraints. Used when you hire repeatedly into the same craft.",
        points: ["Shared scorecards", "Pipeline, not panic", "Compliant contracting when needed", "Feedback that improves the next brief"],
      },
    },
    {
      type: "gates",
      kicker: "From form to mandate",
      title: "What we will not start without",
      gates: [
        { name: "A real role", copy: "Not a fishing expedition. If the hire is speculative, we say so and price discovery separately.", test: "Approved requisition or partner-level intent" },
        { name: "Access to the hiring manager", copy: "We do not work through a silent intermediary on senior work.", test: "Direct briefing scheduled" },
        { name: "Permission to be candid", copy: "If the specification is unhireable, the first deliverable is that sentence.", test: "Client accepts a written reality check" },
      ],
    },
  ]),

  /* -------------------------------- JOB SEEKERS -------------------------------- */
  brief("job-seekers", [
    {
      type: "ladder",
      kicker: "Candidate journey",
      title: "How a confidential registration becomes a conversation",
      rungs: [
        { stage: "Register", title: "Tell us the work you actually do", copy: "Function, seniority, mobility, and what you will not consider. Vague registrations produce vague approaches." },
        { stage: "File", title: "We build a working picture", copy: "Not a public profile. A private note a consultant can use when a mandate matches." },
        { stage: "Approach", title: "You hear the brief first", copy: "On retained work, you hear the problem before you hear the employer — unless you have already consented." },
        { stage: "Process", title: "We prepare you for their process", copy: "Scorecards, stakeholders, and the questions that actually decide the appointment." },
      ],
    },
    {
      type: "tension",
      kicker: "The usual conflict",
      title: "What we hold for candidates",
      pairs: [
        { left: "Visibility", right: "Discretion", resolution: "We do not spray CVs. Your name moves when a mandate is real and you have agreed the shape of the approach." },
        { left: "Speed", right: "Fit", resolution: "We will not rush you into a process that fails the reporting line, the package, or the geography you stated." },
      ],
    },
    {
      type: "horizon",
      kicker: "If you are considering a move",
      title: "Think in three clocks, not one job alert",
      near: { title: "This quarter", copy: "Are you actually movable, or gathering information? The answer changes how we approach you." },
      mid: { title: "This year", copy: "Which capabilities would make the next appointment obviously larger — not just a title bump." },
      far: { title: "The appointment after next", copy: "GCC careers compound through reputation. A badly exited role is expensive for years." },
    },
  ]),

  /* -------------------------------- MANAGEMENT CONSULTANCY -------------------------------- */
  brief("management-consultancy", [
    {
      type: "thesis",
      kicker: "Practice thesis",
      title: "Strategy that cannot be operated is a workshop.",
      lead: "We advise on choices that change the P&L, the org chart, or the operating calendar. The artefact is not a deck: it is a decision, an owner, and a sequence the organisation can run without us in the room.",
      image: p.roundTable,
      imageAlt: "Dark working room used for issue framing",
    },
    {
      type: "layers",
      kicker: "Transformation architecture",
      title: "Four layers we actually redesign",
      layers: [
        { band: "Choices", name: "Where to play", copy: "Which businesses, geographies and client types deserve capital and management attention." },
        { band: "Structure", name: "How work is grouped", copy: "Spans of control, decision rights, and the interfaces that currently leak accountability." },
        { band: "Rhythm", name: "How the firm manages itself", copy: "Meeting cadence, KPIs that drive behaviour, and the reports leadership actually reads." },
        { band: "Capability", name: "What must be built", copy: "The handful of skills without which the strategy is a wish. Hired, trained, or bought — explicitly." },
      ],
    },
    {
      type: "tension",
      kicker: "Design tensions",
      title: "The trade-offs we put on one page",
      pairs: [
        { left: "Centre", right: "Front line", resolution: "We specify which decisions are reserved and which are local — not a vague empowerment slogan." },
        { left: "Speed", right: "Control", resolution: "Fast organisations still have gates. We design fewer, harder gates rather than more committees." },
        { left: "Custom", right: "Standard", resolution: "Exception culture is expensive. We name the exceptions that are truly worth it." },
      ],
    },
  ]),

  /* -------------------------------- DIGITAL -------------------------------- */
  brief("digital-transformation", [
    {
      type: "horizon",
      kicker: "Digital as a sequence",
      title: "Do not buy a platform to avoid an operating decision",
      near: { title: "Stabilise the spine", copy: "Identity, data ownership, and the three processes that actually run the business. Automation on chaos is faster chaos." },
      mid: { title: "Digitise the work", copy: "Workflows, client portals, and reporting that managers use — not a second shadow spreadsheet." },
      far: { title: "Change the offer", copy: "Only then: products, channels or pricing that were impossible on the old stack." },
    },
    {
      type: "split",
      kicker: "What we actually examine",
      title: "Technology follows the operating model.",
      lead: "We start with how work moves today: who enters data, who approves, who is stuck waiting, and which system is secretly the source of truth. The architecture conversation comes after that map exists.",
      image: s.digitalCorridor,
      imageAlt: "Infrastructure corridor representing the digital spine",
      flip: true,
      items: [
        { title: "Source of truth", copy: "One system per object (person, client, asset) — or a written reason why not." },
        { title: "Decision latency", copy: "Where approvals sit in inboxes instead of a designed queue." },
        { title: "Vendor gravity", copy: "What you can change without a 24-month implementation." },
        { title: "People who can run it", copy: "A stack with no internal owner is a subscription, not a capability." },
      ],
    },
    {
      type: "gates",
      kicker: "Investment gates",
      title: "When we recommend you spend",
      gates: [
        { name: "Problem is operational", copy: "A named process with a named owner is failing in a measurable way.", test: "Not a technology fashion" },
        { name: "Data can be trusted", copy: "Or a clean-up is funded as a workstream, not hoped for.", test: "Data workstream on the plan" },
        { name: "Adoption is designed", copy: "Training, incentives and decommissioning of the old way are in the same plan as the software.", test: "Old process has an end date" },
      ],
    },
  ]),

  /* -------------------------------- BRAND -------------------------------- */
  brief("brand-development", [
    {
      type: "film",
      kicker: "Brand as a system",
      title: "Identity is a set of rules the organisation can keep",
      frames: [
        { image: s.brandMaterials, alt: "Brand materials on a working table", caption: "The physical system" },
        { image: p.recCandidateWalk, alt: "Reception as the first brand surface", caption: "First impression" },
        { image: s.civicColonnade, alt: "Institutional architecture", caption: "Institutional register" },
        { image: s.partnership, alt: "Partnership conversation", caption: "How the firm shows up" },
      ],
    },
    {
      type: "principles",
      kicker: "Brand principles",
      title: "What we will not decorate",
      principles: [
        { title: "Strategy before surface", copy: "If the offer, the client and the proof are unclear, a new palette will not save the firm." },
        { title: "One verbal register", copy: "We write the sentences leadership can actually say — then the visual system follows that voice." },
        { title: "Rules, not a one-off campaign", copy: "Templates, grids and a prohibition list. Brand that lives in a PDF is not a brand." },
      ],
    },
    {
      type: "yield",
      kicker: "Value chain",
      title: "From positioning to assets that get used",
      steps: [
        { from: "Position", to: "Proof", how: "What you claim, and the evidence a serious buyer would accept." },
        { from: "Voice", to: "System", how: "Tone, typography, colour and photography rules that survive a busy week." },
        { from: "System", to: "Applications", how: "Website, proposals, signage, interiors — the surfaces clients actually see." },
        { from: "Applications", to: "Governance", how: "Who may change the system, and how exceptions are refused." },
      ],
    },
  ]),

  /* -------------------------------- TRAINING PROGRAMS -------------------------------- */
  brief("training-programs", [
    {
      type: "ladder",
      kicker: "Program architecture",
      title: "Build a curriculum the operation will actually attend",
      rungs: [
        { stage: "Demand", title: "Role families, not a course catalogue", copy: "We start from the jobs that create or destroy value, and the skills those jobs lack." },
        { stage: "Design", title: "Pathways with gates", copy: "Foundation, craft, leadership. You do not sit the next module because you liked the last one." },
        { stage: "Faculty", title: "Practitioners who can teach", copy: "Facilitators with recent operating credibility, re-certified, not a rotating motivational circuit." },
        { stage: "Transfer", title: "Back to the floor", copy: "Line-manager observation and a piece of real work as the exam — not a happy sheet." },
      ],
    },
    {
      type: "split",
      kicker: "The room is not the product",
      title: "Learning that does not change the job is hospitality.",
      lead: "We design training programs as operating infrastructure: who must be competent, by when, to what observed standard, and who is accountable if they are not.",
      image: p.trainingSeminar,
      imageAlt: "Faculty delivering a session a cohort will actually attend",
      items: [
        { title: "Critical roles first", copy: "Revenue, safety, client, and people-leadership roles before generic soft-skill catalogues." },
        { title: "Observed competence", copy: "Assessment is a demonstration, not attendance." },
        { title: "Manager as faculty", copy: "If the line manager will not reinforce it, do not spend the training budget." },
      ],
    },
    {
      type: "heat",
      kicker: "Where training programs stall",
      title: "Failure modes we design against",
      rows: [
        { axis: "No link to performance management", level: "high" },
        { axis: "Faculty without operating credibility", level: "high" },
        { axis: "Catalogue sprawl", level: "mid" },
        { axis: "No time on the roster", level: "high" },
        { axis: "One-off events with no pathway", level: "mid" },
      ],
    },
  ]),

  /* ------------------------- PEOPLE, HR & TECHNOLOGY ------------------------ */
  brief("people-hr-technology", [
    {
      type: "layers",
      kicker: "People-systems architecture",
      title: "HR technology as the operating model for the workforce",
      layers: [
        { band: "Record", name: "The people system", copy: "HRIS and people data — judged on whether a manager can find a true headcount without a private spreadsheet." },
        { band: "Hire", name: "The recruiting stack", copy: "ATS and the careers site. If the jobs page captures demand the ATS cannot handle, you have bought a leak." },
        { band: "Pay", name: "Payroll and WPS", copy: "Pay files that match the people record, including Wage Protection System submission where it applies." },
        { band: "Identity", name: "Joiners and leavers", copy: "Who can see people data, from where, and how you revoke it when someone leaves." },
      ],
    },
    {
      type: "drivers",
      kicker: "Why this work exists",
      title: "The usual people-technology mess in professional firms",
      drivers: [
        { mark: "A", label: "Spreadsheet HR", copy: "Headcount, pay and reporting living in files nobody else can audit." },
        { mark: "B", label: "Island tools", copy: "ATS, payroll and identity holding three versions of the same person." },
        { mark: "C", label: "Vendor lock", copy: "A stack nobody internally understands, renewed out of fear." },
        { mark: "D", label: "Orphan careers site", copy: "A jobs page that cannot put a confidential application into the recruiting system." },
      ],
    },
    {
      type: "gates",
      kicker: "Build gates",
      title: "We will not ship decoration",
      gates: [
        { name: "Joiner / leaver path", copy: "Access is granted on day one and revoked when the person leaves.", test: "Walked through with HR and IT" },
        { name: "Data inventory", copy: "We know what personal data you hold and why.", test: "Written register" },
        { name: "Owner", copy: "A named internal owner for the stack after we leave.", test: "RACI, not a hope" },
      ],
    },
  ]),

  /* -------------------------------- SOLUTIONS -------------------------------- */
  brief("solutions", [
    {
      type: "map",
      kicker: "Solution map",
      title: "Choose by the problem, not by the department name",
      cells: [
        { region: "You need a person", title: "Search & recruitment", copy: "A specified role, a mapped market, a defensible shortlist." },
        { region: "You need a system", title: "HR & payroll", copy: "Calendars, controls, WPS, visas — the people operation as a machine." },
        { region: "You need a design", title: "Organisation & leadership", copy: "Structure, succession, performance — so the next hire is not a patch." },
        { region: "You need a property business", title: "Real estate practice", copy: "Brokerage, sales, management, tech — the firm behind the listing." },
        { region: "You need a household", title: "Domestic staffing", copy: "Private residences run to a written standard, not a handshake." },
        { region: "You need a change", title: "Transformation", copy: "Management, digital, brand, training programs — when the current model is the bottleneck." },
      ],
    },
    {
      type: "paths",
      kicker: "Two entry points",
      title: "Diagnosis first, or a known mandate",
      left: {
        eyebrow: "Unclear problem",
        heading: "Diagnostic",
        copy: "A short, paid framing engagement. We write the problem, the options, and which practice should own the work.",
        points: ["Issue tree", "Decision rights", "Recommended sequence", "What not to do yet"],
      },
      right: {
        eyebrow: "Clear mandate",
        heading: "Direct instruction",
        copy: "You already know you need a search, a payroll takeover, a GM, or a house manager. We start on the method.",
        points: ["Written profile", "Timeline", "Evidence standard", "Commercial terms"],
      },
    },
    {
      type: "yield",
      kicker: "From option to work",
      title: "How a solutions conversation becomes delivery",
      steps: [
        { from: "Problem", to: "Practice", how: "The right team owns it — search, consultancy, real estate or domestic." },
        { from: "Practice", to: "Method", how: "A written approach you can accept or refuse." },
        { from: "Method", to: "Work", how: "Named owner, cadence, artefacts." },
      ],
    },
  ]),

  /* -------------------------------- DOMESTIC INDEX -------------------------------- */
  brief("domestic-staffing", [
    {
      type: "film",
      kicker: "The residence as an operation",
      title: "A household is a small institution",
      frames: [
        { image: s.domEstate, alt: "Estate approach and principal residence", caption: "The estate" },
        { image: s.domService, alt: "Service preparation before the household wakes", caption: "Service" },
        { image: s.domChildcare, alt: "Children's rooms prepared with care", caption: "Family" },
        { image: p.execConversation, alt: "Family office working room", caption: "The office that pays for it" },
      ],
    },
    {
      type: "principles",
      kicker: "Domestic method",
      title: "Private life, institutional hiring",
      principles: [
        { title: "Standing orders before interviews", copy: "We write how the house actually runs: hours, travel, dietary, security, and who the staff member reports to." },
        { title: "References that would survive a principal", copy: "Previous households named, gaps explained, and the reasons people left." },
        { title: "Trial as a designed week", copy: "Not a vague 'see how it goes'. A programme of work the principal can judge." },
      ],
    },
    {
      type: "questions",
      kicker: "Before a search",
      title: "Household questions that change the shortlist",
      questions: [
        { q: "Is this one residence or a circuit of houses and boats?", why: "Estate managers and villa teams are different crafts from a single-house keeper." },
        { q: "Who is the true principal — and who thinks they are?", why: "Split reporting is the usual reason good staff leave." },
        { q: "What must never be discussed outside the house?", why: "Discretion is a protocol, including devices, guests and staff rooms." },
      ],
    },
  ]),

  /* -------------------------------- REAL ESTATE INDEX -------------------------------- */
  brief("real-estate", [
    {
      type: "thesis",
      kicker: "Practice thesis",
      title: "A brokerage is a factory. Treat it like one.",
      lead: "Listings, leads, licences, commissions and brand are an operating system. We work on the people and the machinery together — because hiring another agent into a broken floor simply accelerates the leak.",
      image: s.reInvestment,
      imageAlt: "Waterfront towers — the market the practice serves",
    },
    {
      type: "map",
      kicker: "Practice map",
      title: "Nine ways we enter a real estate business",
      cells: [
        { region: "Talent", title: "Recruitment", copy: "Agents, leaders and the specialists who make a floor produce." },
        { region: "Talent", title: "Advisory", copy: "Standing counsel for owners who need judgement without a full-time executive." },
        { region: "Operations", title: "Brokerage solutions", copy: "Structure, desks, and the rules that stop commission wars." },
        { region: "Operations", title: "Sales & commercial", copy: "A funnel with stages, not a culture of heroics." },
        { region: "Operations", title: "Property management", copy: "Landlord returns protected by process, not personality." },
        { region: "Growth", title: "Management, brand, tech, training programs", copy: "The four levers that compound after the floor is stable." },
      ],
    },
    {
      type: "yield",
      kicker: "Value creation",
      title: "From listings to a firm that can be sold or scaled",
      steps: [
        { from: "Hero culture", to: "System", how: "Lead distribution, SLA, and a manager who can see the funnel." },
        { from: "System", to: "Capability", how: "Licences, training, and recruitment that matches the offer." },
        { from: "Capability", to: "Brand", how: "A reason to list with you that is not a single rainmaker." },
        { from: "Brand", to: "Enterprise", how: "Data, technology and governance an investor would recognise." },
      ],
    },
  ]),
];

const allBriefs: ExecBrief[] = [
  ...briefs,
  ...capabilityBriefs,
  ...realEstateBriefs,
  ...domesticBriefs,
];

export function getBrief(id: string): ExecBrief | undefined {
  return allBriefs.find((b) => b.id === id);
}

export function allBriefIds(): string[] {
  return allBriefs.map((b) => b.id);
}
