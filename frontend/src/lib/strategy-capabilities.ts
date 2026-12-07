import type { Capability } from "./capabilities";

export type CapStrategy = {
  principle: string;
  findings: { label: string; body: string }[];
  decisions: { heading: string; points: string[] }[];
  maturity: { stage: string; label: string; body: string }[];
  journey: { title: string; body: string }[];
  questions: { q: string; a: string }[];
  risks: { risk: string; opportunity: string }[];
  model: { layer: string; owner: string; body: string }[];
  chain: { label: string; body: string }[];
};

const bySlug: Record<string, CapStrategy> = {
  "international-recruitment": {
    principle: "Cross-border hiring is a mobilisation problem dressed up as a sourcing problem. The CV is the easy part.",
    findings: [
      { label: "Ethical sourcing", body: "We will not run volume international hiring that treats candidates as inventory. Documentation, cost transparency and right-to-work come first." },
      { label: "Family is the deal", body: "Many international offers fail on schooling, spouse work and housing — not on salary." },
      { label: "Time zones are a process", body: "Assessment that cannot run across geographies is not an international search. It is a local search with extra flights." },
    ],
    decisions: [
      { heading: "When to search internationally", points: ["Scarce skill in the local market", "A capability you are importing deliberately", "A leadership seat that needs a different context"] },
      { heading: "When not to", points: ["You have not priced visa, housing and schooling", "The role can be filled locally in a normal cycle", "The organisation cannot onboard a relocating family"] },
    ],
    maturity: [
      { stage: "01", label: "Ad hoc", body: "A friend of a friend relocates. No process, high regret risk." },
      { stage: "02", label: "Agency volume", body: "CVs arrive; compliance is someone else's problem until it is yours." },
      { stage: "03", label: "Governed", body: "Sourcing, assessment, visa and landing are one designed journey." },
      { stage: "04", label: "Institutional", body: "You know which roles you import, from where, and what it costs fully loaded." },
    ],
    journey: [
      { title: "Role & mobility brief", body: "Whether the hire must already hold a visa, and what the family package actually is." },
      { title: "Source ethically", body: "Named search and transparent cost — no informal 'processing fees' on the candidate." },
      { title: "Assess across borders", body: "Structured interviews that work asynchronously, plus local referencing." },
      { title: "Mobilise", body: "Offer, visa, housing guidance and a landing plan that includes the first thirty days of work." },
    ],
    questions: [
      { q: "Who pays what?", a: "We put relocation, visa, flights and temporary housing in the offer economics before anyone resigns. Surprises here destroy trust." },
      { q: "Can we hire remotely first?", a: "Sometimes. If the work is genuinely remote, say so. A 'relocate later' clause that never happens is a different contract." },
    ],
    risks: [
      { risk: "Offer accepted, visa delayed", opportunity: "A documented mobilisation plan with a named owner and a holding pattern for the start date." },
      { risk: "Family unhappy at day 40", opportunity: "Spouse and schooling conversations before the offer, not after landing." },
    ],
    model: [
      { layer: "Client", owner: "Hiring manager / HR", body: "Role, package and the authority to honour relocation commitments." },
      { layer: "Search", owner: "H-Hunters", body: "Sourcing, assessment and candidate care through resignation." },
      { layer: "Compliance", owner: "PRO / visa desk", body: "Right-to-work pathway executed against the offer letter." },
    ],
    chain: [
      { label: "Identify", body: "Where the skill actually sits globally." },
      { label: "Attract", body: "A brief that is honest about the city, the package and the work." },
      { label: "Verify", body: "Track record and references in the candidate's current market." },
      { label: "Land", body: "Visa, housing, day-one and the first review." },
    ],
  },
  "hr-outsourcing": {
    principle: "Outsourced HR only works when the operating model is explicit: what stays with line managers, what sits in the shared desk, and what still needs a named adviser.",
    findings: [
      { label: "Dumping is not outsourcing", body: "If managers still phone a founder for every warning letter, you have not outsourced HR. You have added a mailbox." },
      { label: "Policy must match practice", body: "A handbook that the floor ignores is a liability, not a control." },
      { label: "One stack", body: "Leave, payroll inputs and employee files in three tools is how deadlines are missed." },
    ],
    decisions: [
      { heading: "Keep inside", points: ["Culture and performance conversations", "Hiring decisions", "Sensitive exits the board must own"] },
      { heading: "Move to the desk", points: ["Contracts and letters", "Leave administration", "Onboarding checklists", "Routine queries"] },
    ],
    maturity: [
      { stage: "01", label: "Founder HR", body: "Everything sits with one person who also runs the business." },
      { stage: "02", label: "Coordinator", body: "A junior hire chasing documents. No design." },
      { stage: "03", label: "Managed desk", body: "SLAs, calendars and a named escalation path." },
      { stage: "04", label: "Partnered", body: "The desk runs operations; a senior adviser sits with leadership on the hard cases." },
    ],
    journey: [
      { title: "Scope", body: "What is in, what is out, and the systems we will use." },
      { title: "Migrate", body: "Files, calendars, templates and the first cycle run in parallel." },
      { title: "Run", body: "Monthly operating rhythm with a single report the CEO will read." },
      { title: "Review", body: "Quarterly: what to pull back in-house, what to deepen." },
    ],
    questions: [
      { q: "Will employees still have a human?", a: "Yes. The desk is named people, not a bot. Escalation to an adviser is part of the SLA." },
      { q: "What about unions or staff committees?", a: "We work inside your employee-relations framework. Outsourcing administration does not outsource the relationship." },
    ],
    risks: [
      { risk: "Knowledge walks out with the last HR generalist", opportunity: "Documented processes and a shared inbox from week one." },
      { risk: "Payroll and HR disagree on a leaver", opportunity: "One employee record and a joint calendar with payroll." },
    ],
    model: [
      { layer: "Leadership", owner: "CEO / COO", body: "Sets the people standard and owns high-stakes cases." },
      { layer: "Line", owner: "Managers", body: "Day-to-day performance and attendance facts." },
      { layer: "Desk", owner: "H-Hunters HR operations", body: "Transactions, files, letters and calendars." },
    ],
    chain: [
      { label: "Join", body: "Offer to day one without missing a statutory step." },
      { label: "Change", body: "Promotions, pay, location and visa status kept consistent." },
      { label: "Support", body: "Queries answered inside the SLA." },
      { label: "Leave", body: "Exit that is legally clean and operationally complete." },
    ],
  },
  "employee-relations": {
    principle: "Employee relations is the craft of being fair, fast and documented — so issues are resolved before they become disputes, and disputes are defensible if they do.",
    findings: [
      { label: "Speed is kindness", body: "A grievance that sits for six weeks becomes a narrative. We design response clocks." },
      { label: "Managers write the case", body: "HR can facilitate. Only the line manager has the facts of the work. We train them to write those facts." },
      { label: "Settlement is not always surrender", body: "A well-structured exit can be cheaper and cleaner than a performative process that everyone knows is theatre." },
    ],
    decisions: [
      { heading: "Informal first", points: ["Early conversation", "Mediation", "Workload or relationship reset"] },
      { heading: "Formal when required", points: ["Investigation", "Hearing", "Outcome letter", "Appeal"] },
    ],
    maturity: [
      { stage: "01", label: "Avoidant", body: "Problems are hoped away until someone resigns or sues." },
      { stage: "02", label: "Template", body: "Letters exist; judgement does not." },
      { stage: "03", label: "Disciplined", body: "A documented pathway, trained managers, consistent outcomes." },
      { stage: "04", label: "Preventive", body: "Patterns are read monthly; the same manager is not a surprise twice." },
    ],
    journey: [
      { title: "Triage", body: "Is this a conversation, a mediation, a formal grievance or a protected disclosure?" },
      { title: "Facts", body: "A file that a third party could read cold." },
      { title: "Process", body: "The correct procedure for the jurisdiction and the contract." },
      { title: "Outcome & learning", body: "The letter, the appeal window, and whether the organisation needs to change something." },
    ],
    questions: [
      { q: "Can you attend hearings?", a: "Yes, as adviser. We do not pretend to be the employer." },
      { q: "Do you handle MOHRE complaints?", a: "We prepare the file and the narrative with you. Representation follows the engagement terms." },
    ],
    risks: [
      { risk: "Inconsistent sanctions", opportunity: "A simple tariff and a second pair of eyes before any dismissal." },
      { risk: "WhatsApp evidence chaos", opportunity: "A preservation note and a single case file from the first complaint." },
    ],
    model: [
      { layer: "Line", owner: "Manager", body: "Facts, contemporaneous notes, the working relationship." },
      { layer: "ER", owner: "H-Hunters / HR", body: "Process integrity, letters, risk call." },
      { layer: "Counsel", owner: "Legal where needed", body: "Privilege and litigation strategy on the few cases that require it." },
    ],
    chain: [
      { label: "Detect", body: "Managers raise issues early because the process is usable." },
      { label: "Diagnose", body: "Informal versus formal, correctly." },
      { label: "Decide", body: "An outcome that matches the evidence." },
      { label: "Defend", body: "A file that survives scrutiny." },
    ],
  },
};

function fromCapability(cap: Capability): CapStrategy {
  return {
    principle: cap.blurb,
    findings: cap.offer.slice(0, 4).map((o) => ({ label: o.title, body: o.body })),
    decisions: [
      { heading: "Engage us when", points: cap.split.points.slice(0, 3) },
      { heading: "Prepare before we start", points: cap.outcomes.slice(0, 3) },
    ],
    maturity: cap.process.map((p, i) => ({
      stage: p.step,
      label: p.title,
      body: p.body,
    })),
    journey: cap.process.map((p) => ({ title: p.title, body: p.body })),
    questions: cap.faqs,
    risks: cap.split.points.slice(0, 4).map((p, i) => ({
      risk: p,
      opportunity: cap.outcomes[i] ?? cap.tagline,
    })),
    model: [
      { layer: "Client", owner: "Leadership", body: cap.tagline },
      { layer: "Delivery", owner: "H-Hunters", body: cap.blurb },
      { layer: "Embed", owner: "Line managers", body: "The work only counts when it is used without us in the room." },
    ],
    chain: cap.offer.slice(0, 4).map((o) => ({ label: o.title, body: o.body })),
  };
}

export function getCapStrategy(cap: Capability): CapStrategy {
  return bySlug[cap.slug] ?? fromCapability(cap);
}
