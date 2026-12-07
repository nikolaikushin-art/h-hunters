import { studio as s } from "./studio";
import { photos as p } from "./photos";
import type { ExecBrief, ExecBlock } from "./briefs-types";

function brief(id: string, blocks: ExecBlock[]): ExecBrief {
  return { id, blocks };
}

export const realEstateBriefs: ExecBrief[] = [
  brief("re-recruitment", [
    {
      type: "film",
      kicker: "The floor as a talent market",
      title: "Real estate hiring is a production problem",
      frames: [
        { image: p.recHiringPanel, alt: "Hiring panel scoring agent candidates", caption: "The panel" },
        { image: p.interviewPair, alt: "Structured interview for an agent leader", caption: "The test" },
        { image: p.recInterviewNotes, alt: "Scorecard against verified deal history", caption: "The evidence" },
        { image: p.recInterviewTwo, alt: "Leadership conversation about the desk", caption: "The managers" },
      ],
    },
    {
      type: "weights",
      kicker: "Agent and leader scorecard",
      title: "What we actually weight in a real estate hire",
      rows: [
        { criterion: "Proven production in a comparable market", weight: "30%", reading: "Volume without quality is a liability. We want verified closings and a reputation landlords would recognise." },
        { criterion: "Licence and compliance reality", weight: "15%", reading: "Can they legally do the work here, on the timeline you need — not 'in progress'." },
        { criterion: "Team effect", weight: "20%", reading: "Will they raise the floor or raid it. Leaders are hired for the second-line they create." },
        { criterion: "Listing gravity", weight: "20%", reading: "Ability to win and keep mandates — not only to farm a personal database." },
        { criterion: "Cultural load", weight: "15%", reading: "Commission culture, desk rules, and whether they will live inside a system." },
      ],
    },
    {
      type: "map",
      kicker: "Role map",
      title: "The seats that actually move a brokerage",
      cells: [
        { region: "Revenue", title: "Producers", copy: "Agents who can win listings and close — assessed on evidence, not swagger." },
        { region: "Revenue", title: "Sales leadership", copy: "A floor manager who can run a funnel, not a top agent with a new title." },
        { region: "Stock", title: "Listings / landlord", copy: "The people who make inventory exist." },
        { region: "Machine", title: "Ops, marketing, CRM", copy: "Without these, producers invent their own firm inside yours." },
      ],
    },
  ]),

  brief("re-brokerage-solutions", [
    {
      type: "layers",
      kicker: "Brokerage operating model",
      title: "The firm underneath the desks",
      layers: [
        { band: "Rules", name: "Lead and listing rights", copy: "Who owns an enquiry, for how long, and what happens on expiry. Ambiguity is a civil war." },
        { band: "Rhythm", name: "The floor cadence", copy: "Pipeline meetings that inspect stages, not motivational speeches." },
        { band: "Economics", name: "Commission architecture", copy: "Splits, house deals, and the incentives that currently reward hiding clients." },
        { band: "Control", name: "Compliance and brand", copy: "Advertising, trust accounts, and the way a rogue WhatsApp becomes your reputation." },
      ],
    },
    {
      type: "drivers",
      kicker: "Why brokerages stall",
      title: "Four operating failures we see repeatedly",
      drivers: [
        { mark: "01", label: "Hero culture", copy: "The firm is three people. When they leave, so does the P&L." },
        { mark: "02", label: "Lead leakage", copy: "Portal spend that dies in private phones." },
        { mark: "03", label: "Manager as super-agent", copy: "The person paid to coach is competing for the same deals." },
        { mark: "04", label: "No single view of stock", copy: "Listings live in heads. The brand cannot be operated." },
      ],
    },
    {
      type: "yield",
      kicker: "Value creation",
      title: "From a collection of agents to a brokerage",
      steps: [
        { from: "Private books", to: "Shared stock", how: "A listing system with rules people actually follow." },
        { from: "Shared stock", to: "Managed funnel", how: "Stages, SLAs, and a manager who can see stuck deals." },
        { from: "Managed funnel", to: "Repeatable hire", how: "A desk a new agent can occupy without inventing the firm." },
      ],
    },
  ]),

  brief("re-management-consultancy", [
    {
      type: "thesis",
      kicker: "Property-only advisory",
      title: "Real estate management is a P&L design problem.",
      lead: "Owners ask for 'professionalism'. What they need is an operating model: which functions exist, who holds landlord and tenant relationships, how capital expenditure is decided, and which numbers the board sees monthly. We advise on that machine — not on a generic transformation slogan.",
      image: s.reAdvisory,
      imageAlt: "Advisory table overlooking the city",
    },
    {
      type: "questions",
      kicker: "Owner questions",
      title: "What we ask before we redraw a property business",
      questions: [
        { q: "Are you a developer, an owner-operator, or a capital partner pretending to be both?", why: "The org chart follows the answer. Mixing them without naming it creates shadow CEOs." },
        { q: "Which decisions are reserved for the family / fund, and which belong on the floor?", why: "Unclear reserves produce either paralysis or rogue commitments." },
        { q: "What would an institutional buyer diligence in year three?", why: "We design toward that file: contracts, data, people, and controls." },
      ],
    },
    {
      type: "layers",
      kicker: "Advisory stack",
      title: "The layers of a property operating model",
      layers: [
        { band: "Portfolio", name: "What you hold and why", copy: "Asset strategy in language an IC would recognise." },
        { band: "Platform", name: "The functions that serve the assets", copy: "Leasing, PM, finance, development — interfaces specified." },
        { band: "People", name: "The seats that are scarce", copy: "Which roles you must hire versus which you can buy." },
        { band: "Governance", name: "The meeting that matters", copy: "One operating review with the numbers that change behaviour." },
      ],
    },
  ]),

  brief("re-sales-consultancy", [
    {
      type: "yield",
      kicker: "Commercial value chain",
      title: "From enquiry to a close that can be repeated",
      steps: [
        { from: "Demand", to: "Qualified", how: "A definition of a real buyer — budget, timeline, decision rights — not a name in a CRM." },
        { from: "Qualified", to: "Advised", how: "A viewing and a recommendation against a brief, not a tour of whatever is nearest." },
        { from: "Advised", to: "Negotiated", how: "A process with an owner, not a WhatsApp auction." },
        { from: "Negotiated", to: "Closed", how: "Handover to legal and after-sales so the brand survives the moment of truth." },
      ],
    },
    {
      type: "split",
      kicker: "The war room",
      title: "Sales is a managed system or it is folklore.",
      lead: "We design stages, conversion questions, and the manager behaviours that inspect the funnel weekly. Training without a funnel is motivational content.",
      image: p.rePeopleDesk,
      imageAlt: "Sales war room with neighbourhood maps",
      items: [
        { title: "Stage definitions", copy: "What 'qualified' means in this brokerage — written, trained, audited." },
        { title: "Stuck-deal protocol", copy: "When a file has not moved, who acts, and when it is recycled." },
        { title: "Incentive alignment", copy: "If the split rewards hiding, the CRM will be empty. We say so." },
      ],
    },
    {
      type: "heat",
      kicker: "Commercial heat",
      title: "Where conversion actually dies",
      rows: [
        { axis: "Portal leads unanswered past the hour", level: "high" },
        { axis: "Viewings without a written buyer brief", level: "high" },
        { axis: "Discounting as the only close technique", level: "mid" },
        { axis: "Handover to after-sales", level: "mid" },
        { axis: "Manager competing with the team", level: "high" },
      ],
    },
  ]),

  brief("re-property-management", [
    {
      type: "gates",
      kicker: "PM control points",
      title: "Landlord returns are protected at the gates",
      gates: [
        { name: "Take-on", copy: "Inventory, contracts, keys, and the truth about arrears — before you inherit a problem as if it were a mandate.", test: "Take-on file complete" },
        { name: "Let", copy: "Tenant quality versus void cost, written as a rule the owner signed.", test: "Lettings policy" },
        { name: "Collect", copy: "Arrears protocol with dates, not personality. Late rent is a process failure first." },
        { name: "Maintain", copy: "Capex versus opex, approved vendors, and a standard the tenant can see." },
        { name: "Report", copy: "A pack an owner can read in ten minutes — cash, occupancy, issues, decisions needed." },
      ],
    },
    {
      type: "split",
      kicker: "Handover",
      title: "Keys are a control. Treat them as one.",
      lead: "Property management fails as informal hospitality: favours, unlogged access, contractors who 'know the building'. We install the unglamorous system that keeps the asset and the relationship.",
      image: s.pmHandover,
      imageAlt: "Keys and inspection file at handover",
      flip: true,
      items: [
        { title: "Access log", copy: "Who entered, why, and who authorised it." },
        { title: "Vendor panel", copy: "Price, insurance, and response times — not a cousin with a van." },
        { title: "Owner decisions", copy: "A list of what the manager may not decide alone." },
      ],
    },
    {
      type: "horizon",
      kicker: "Asset horizon",
      title: "PM across the life of the hold",
      near: { title: "Stabilise", copy: "Arrears, compliance, and the files that do not exist yet." },
      mid: { title: "Yield", copy: "Lettings quality, cost of service charge, and tenant mix." },
      far: { title: "Exit or hold", copy: "A data room an investor would not be embarrassed by." },
    },
  ]),

  brief("re-technology", [
    {
      type: "layers",
      kicker: "Proptech stack",
      title: "Technology follows the brokerage operating model",
      layers: [
        { band: "Record", name: "Listings and people as objects", copy: "One source of truth for stock, clients, and commissions — or you do not have a firm, you have phones." },
        { band: "Flow", name: "The funnel in software", copy: "Stages that match how you actually sell, not a generic CRM template." },
        { band: "Signal", name: "What managers see on Monday", copy: "Stuck deals, ageing listings, and marketing spend that did not convert." },
        { band: "Change", name: "An owner of the stack", copy: "Without a product owner, vendors run your operations." },
      ],
    },
    {
      type: "map",
      kicker: "Systems map",
      title: "What we typically find, and what we install",
      cells: [
        { region: "Now", title: "WhatsApp as CRM", copy: "The real system of record. We name it so we can replace it." },
        { region: "Now", title: "Portal as strategy", copy: "Spend without a capture-to-owner path." },
        { region: "Next", title: "Listing integrity", copy: "Photos, permissions, and expiry — brand risk lives here." },
        { region: "Next", title: "Commission engine", copy: "If the split cannot be computed, the culture will invent one." },
      ],
    },
    {
      type: "gates",
      kicker: "Build gates",
      title: "We will not implement decoration",
      gates: [
        { name: "Process first", copy: "Lead rights and listing rules exist on paper.", test: "Operating rules signed" },
        { name: "Adoption design", copy: "The old WhatsApp path has an end date.", test: "Decommission plan" },
        { name: "Data quality owner", copy: "Someone is accountable for garbage in.", test: "Named owner" },
      ],
    },
  ]),

  brief("re-marketing-brand", [
    {
      type: "film",
      kicker: "Brand as listing gravity",
      title: "Marketing that does not win mandates is decoration",
      frames: [
        { image: s.reGallery, alt: "Gallery-quality property presentation", caption: "The asset, seen properly" },
        { image: s.reFacade, alt: "Architectural facade", caption: "The street presence" },
        { image: s.brandMaterials, alt: "Brand system on the table", caption: "The rules" },
        { image: s.reListing, alt: "Listing pack", caption: "The working artefact" },
      ],
    },
    {
      type: "drivers",
      kicker: "Brand drivers in this market",
      title: "Why landlords and buyers choose a firm",
      drivers: [
        { mark: "01", label: "Proof of sale", copy: "Evidence in the same neighbourhood and price band — not a skyline stock image." },
        { mark: "02", label: "Presentation standard", copy: "Photography, copy, and floorplans that would not embarrass the asset." },
        { mark: "03", label: "A human who answers", copy: "Brand dies in an unanswered portal lead." },
        { mark: "04", label: "A story beyond the agent", copy: "If the brand is one rainmaker, you do not have a brand." },
      ],
    },
    {
      type: "yield",
      kicker: "From identity to inventory",
      title: "How brand work should pay for itself",
      steps: [
        { from: "Position", to: "Proof", how: "What you claim, in which districts, with which evidence." },
        { from: "Proof", to: "System", how: "Templates agents cannot casually destroy." },
        { from: "System", to: "Listings", how: "A standard that wins landlord conversations." },
      ],
    },
  ]),

  brief("re-training-programs", [
    {
      type: "ladder",
      kicker: "From licence to producer",
      title: "A training program that the floor will respect",
      rungs: [
        { stage: "Licence", title: "Legal competence", copy: "The card on the wall. Necessary. Nowhere near sufficient." },
        { stage: "Craft", title: "How this firm sells", copy: "Scripts, listing wins, viewing standards — the local method, not a generic property course." },
        { stage: "Pipeline", title: "A desk they can run", copy: "CRM hygiene, follow-up SLA, and a manager who inspects." },
        { stage: "Leadership", title: "The few who will run teams", copy: "A different curriculum. Promoting your best agent without this step is how floors die." },
      ],
    },
    {
      type: "film",
      kicker: "The rooms",
      title: "Training that looks like the work",
      frames: [
        { image: p.mentoring, alt: "Agents in a live training cohort", caption: "Cohort" },
        { image: p.trainingSeminar, alt: "Faculty delivering a module to licensed agents", caption: "Rehearsal" },
        { image: p.workshopWall, alt: "Working session on the method this firm sells", caption: "Transfer" },
        { image: p.coachingOneToOne, alt: "One-to-one craft after the classroom", caption: "Coach" },
      ],
    },
    {
      type: "ledger",
      kicker: "What we will not certify",
      title: "Signals a property training program actually uses",
      items: [
        { mark: "View", label: "Observed viewing", copy: "Attendance is not competence. A viewing to standard is the exam." },
        { mark: "Mgr", label: "Manager as faculty", copy: "If the floor manager will not reinforce it, cancel the module." },
        { mark: "1st", label: "Time to first listing", copy: "New licences are a pipeline, not a PR story." },
        { mark: "Win", label: "Time to first close", copy: "The training program is judged on production, not certificates." },
      ],
    },
  ]),

  brief("re-advisory-support", [
    {
      type: "questions",
      kicker: "Standing counsel",
      title: "Questions owners usually postpone",
      questions: [
        { q: "Who is actually running the company when you are travelling?", why: "Informal deputies create informal commitments." },
        { q: "Which decisions require you, and which only feel like they do?", why: "We write a reserve list so the business can move." },
        { q: "If you sold in thirty-six months, what would a buyer punish?", why: "That list is the advisory agenda." },
      ],
    },
    {
      type: "tension",
      kicker: "The owner's bind",
      title: "Control versus a company that can run",
      pairs: [
        { left: "Founder instinct", right: "Institutional process", resolution: "We keep the instinct on strategy and capital; we put process on lettings, pay, and brand risk." },
        { left: "Speed", right: "A second pair of eyes", resolution: "A short list of decisions that always get a call — not a committee on everything." },
      ],
    },
    {
      type: "horizon",
      kicker: "Advisory horizon",
      title: "How the relationship typically deepens",
      near: { title: "Stabilise the obvious", copy: "People issues, a leaking floor, a missing number." },
      mid: { title: "Install a rhythm", copy: "A monthly pack and a decision log the owner actually uses." },
      far: { title: "A firm that can be left or sold", copy: "Deputies, data, and a brand that is not a single name." },
    },
  ]),
  brief("re-leasing-operations", [
    {
      type: "ladder",
      kicker: "Occupancy as a weekly rhythm",
      title: "Enquiry to renewal, owned",
      rungs: [
        { stage: "Qualify", title: "Not a tour for the curious", copy: "Response standards and use-case filters so viewings are work, not hospitality." },
        { stage: "Show", title: "Feedback captured, next step owned", copy: "If it lives in a phone, it is not an operation." },
        { stage: "Start", title: "Move-in as a designed moment", copy: "Ejari, deposit, inventory — the first week predicts whether a tenant stays." },
        { stage: "Renew", title: "The calendar starts before they look", copy: "Pricing logic a landlord will sign, offered in time." },
      ],
    },
    {
      type: "weights",
      kicker: "What a leasing book is actually judged on",
      title: "Void days, not viewing volume",
      rows: [
        { criterion: "Time-to-qualified viewing", weight: "20%", reading: "Speed without qualification fills diaries and empties conversion." },
        { criterion: "Offer-to-move-in integrity", weight: "25%", reading: "Administration that surprises the tenant is how month-two exits are made." },
        { criterion: "Renewal calendar ownership", weight: "30%", reading: "Most leakage is tenants who were never asked in time." },
        { criterion: "Landlord pack", weight: "25%", reading: "Occupancy, ageing, arrears — definitions that survive a change of manager." },
      ],
    },
    {
      type: "questions",
      kicker: "Leasing versus management",
      title: "Two desks that must talk",
      questions: [
        { q: "Who owns the book?", why: "Shared inboxes produce shared voids." },
        { q: "Does commission fight the landlord’s interest?", why: "If yes, occupancy will lose. We will say so." },
        { q: "When does a signed tenancy become an asset to be run?", why: "Handover without dropping the tenant is the test." },
      ],
    },
  ]),
  brief("re-developer-sales", [
    {
      type: "film",
      kicker: "The launch as an operation",
      title: "A launch that can be repeated on a Tuesday",
      frames: [
        { image: p.reLobbyAtrium, alt: "The building the pitch must survive", caption: "Product" },
        { image: p.rePenthouseView, alt: "What is actually released", caption: "Inventory" },
        { image: p.reSigning, alt: "Reservation becoming a contract", caption: "SPA" },
        { image: p.rePeopleHandshake, alt: "After-sales that matches the weekend", caption: "Hold" },
      ],
    },
    {
      type: "gates",
      kicker: "Launch gates",
      title: "What must be true before the first weekend",
      gates: [
        { name: "Allocation", copy: "What is released, to whom, and how conflicts are written down.", test: "Can the floor explain the queue without embarrassment?" },
        { name: "Maths", copy: "Every consultant can explain the payment plan without improvising.", test: "Investor and end-user as two journeys." },
        { name: "Reservation", copy: "A definition of real versus theatre.", test: "Does the CRM have an SPA stage?" },
        { name: "After-sales", copy: "What you will say when the building is late.", test: "Would operations keep the sentence?" },
      ],
    },
    {
      type: "principles",
      kicker: "Developer sales principles",
      title: "How we keep a suite from inventing a method",
      principles: [
        { title: "Inventory truth", copy: "Renders are not the product. Consultants sell a future; buyers live in a Tuesday building." },
        { title: "External brokers on a leash", copy: "They cannot undermine the in-house floor. Enablement is a system, not a PDF." },
        { title: "Compliance is a sales constraint", copy: "Claims a market would remember. Permits before the weekend, not after a complaint." },
      ],
    },
  ]),
];
