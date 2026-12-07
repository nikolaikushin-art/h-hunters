/**
 * Real-estate pillar copy — one voice per pillar for the secondary panels.
 * The hero owns `tagline`, the overview owns `blurb`; every other panel on a pillar page
 * draws from here so that no sentence appears twice on the same page.
 */
export type ReCopy = {
  /** Pull statement / perspective headline. */
  pull: string;
  /** Perspective body. */
  lede: string;
  /** Figure caption and image-led panel headline. */
  caption: string;
  /** Image-led panel body. */
  closing: string;
  /** Closing call-to-action body. */
  cta: string;
};

export const reCopy: Record<string, ReCopy> = {
  recruitment: {
    pull: "A brokerage is the sum of the people who stay past ninety days.",
    lede: "We read a candidate's deal history, their pipeline source and the reason they left before we read the CV.",
    caption: "Every introduction arrives with verified production, not a forwarded profile.",
    closing: "The brief names the desk, the territory and the commission structure first; the shortlist follows from it.",
    cta: "Tell us which desk is short and what it must bill. We return a calibrated shortlist.",
  },
  "brokerage-solutions": {
    pull: "A brokerage runs on rules that were written down before the first dispute.",
    lede: "Licensing, pod design and commission policy are set together, so growth does not rewrite the floor each quarter.",
    caption: "From licence to a floor that can double without a new rulebook.",
    closing: "We document the structure, then hand it to the people who will run it.",
    cta: "Send us the brokerage you are building or the one that has outgrown its first structure.",
  },
  "management-consultancy": {
    pull: "Property groups rarely lack effort; they lack a shared operating model.",
    lede: "We work with principals on strategy, structure and performance, sector by sector, with an owner for every recommendation.",
    caption: "Advice that ends in a named owner and a date on the calendar.",
    closing: "Engagements are scoped to a decision the board has to make, then measured against it.",
    cta: "Share the decision in front of the board. We propose the smallest engagement that settles it.",
  },
  "sales-consultancy": {
    pull: "Revenue leaks at the handoffs between enquiry, viewing and offer.",
    lede: "We map each stage a lead passes through, time it and assign it an owner, so conversion becomes a managed number.",
    caption: "A pipeline a manager can forecast on a Monday morning.",
    closing: "Scripts, follow-up rules and CRM stages are rebuilt with the team that will use them.",
    cta: "Bring your current funnel. We show where it leaks and what each stage should return.",
  },
  "property-management": {
    pull: "A managed portfolio is judged by how quietly it runs.",
    lede: "Tenant service, landlord reporting and maintenance sit on one calendar, so renewals are planned rather than rescued.",
    caption: "Operations a landlord can read in one page a month.",
    closing: "We staff and structure the desk, then set the service levels the owners will hold it to.",
    cta: "Tell us the size of the portfolio and where it strains. We design the desk around it.",
  },
  technology: {
    pull: "A CRM earns its licence only when the floor opens it before the phone.",
    lede: "We choose the system against the sales process, configure it with the people who will live in it and report on what they use.",
    caption: "Data entered once, reported everywhere it is needed.",
    closing: "Adoption is measured weekly for the first quarter, with a named owner for every field.",
    cta: "Describe the stack you have and the report you cannot yet produce.",
  },
  "marketing-brand": {
    pull: "Property marketing converts when the brand and the listing say the same thing.",
    lede: "Positioning, campaigns and lead generation are planned as one calendar tied to inventory and launch dates.",
    caption: "Campaigns sequenced to the inventory they must move.",
    closing: "We set the brand rules once, then build the campaign library the sales floor can reuse.",
    cta: "Share the project or the portfolio you need to move, and the audience you need to reach.",
  },
  "training-programs": {
    pull: "A licence makes an agent legal; a training program makes the agent productive.",
    lede: "Curriculum, assessment and certification are built around the first deal, the first listing and the first objection.",
    caption: "Cohorts that leave with a skill the floor can use on Monday.",
    closing: "Managers sit in the room, so the standard taught is the standard enforced.",
    cta: "Share the roles you train and the point where new agents stall. We return a program outline.",
  },
  "advisory-support": {
    pull: "Retained advice works when it arrives before the decision, not after it.",
    lede: "Business, HR and compliance advisers sit on one retainer, with a monthly rhythm the principal can plan around.",
    caption: "A standing adviser who already knows your file.",
    closing: "Market insight and compliance changes reach you with a recommendation attached.",
    cta: "Tell us what you decide most often and what you wish you had known sooner.",
  },
  "leasing-operations": {
    pull: "A leasing book stays full when renewal starts ninety days early.",
    lede: "Viewings, contracts and renewals follow one tenant journey, with each hand-off owned by a named person.",
    caption: "A renewal calendar that begins before the notice period does.",
    closing: "Administration is designed so a growing book adds capacity, not headcount at the same rate.",
    cta: "Send us the size of the book and your current vacancy days. We design the operation.",
  },
  "developer-sales": {
    pull: "A launch weekend is the result of eight weeks of preparation.",
    lede: "Suite design, inventory allocation and investor mathematics are settled before the first viewing is booked.",
    caption: "A suite that explains the building as clearly as it shows it.",
    closing: "We train the floor on the product, then audit the first month of sales against the plan.",
    cta: "Tell us the project, the launch date and the agents who will sell it.",
  },
  "sales-leadership": {
    pull: "A team follows the leader who has already built one.",
    lede: "We trace each candidate's hiring record, retention and the teams that stayed when they moved.",
    caption: "Leaders assessed on the teams they built, not the deals they closed alone.",
    closing: "Compensation is designed to reward team production, so the new leader recruits as well as sells.",
    cta: "Name the team that needs a leader and the standard it should reach.",
  },
  "board-executive": {
    pull: "The top seat sets the ceiling for every desk below it.",
    lede: "Retained mandates run discreetly, against a written profile agreed with the chair and the principal.",
    caption: "A confidential process from mandate to the first hundred days.",
    closing: "References are taken at board level, and the appointment plan is drafted with the shortlist.",
    cta: "Open a confidential conversation about the seat, the timing and the shape of the business.",
  },
  "property-support": {
    pull: "Deals close on the work nobody sees from the viewing room.",
    lede: "Coordinators, administrators and marketing executives are tested on accuracy and calm under a commission-driven floor.",
    caption: "A back office that makes the front office look effortless.",
    closing: "Roles are specified with a task list, a system and a reporting line before we search.",
    cta: "Tell us which support seat is slowing the floor down.",
  },
};
