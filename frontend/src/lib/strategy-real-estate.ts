import { photos } from "./photos";
import { studio } from "./studio";

export type ReStrategy = {
  thesis: string;
  audience: string;
  lifecycle: { label: string; body: string }[];
  criteria: { heading: string; points: string[] }[];
  valueCreation: { label: string; body: string }[];
  considerations: { q: string; a: string }[];
  findings: { label: string; body: string }[];
  mosaic: { image: string; alt: string; caption: string }[];
};

export const reStrategy: Record<string, ReStrategy> = {
  recruitment: {
    thesis:
      "Brokerage performance is a hiring system, not a motivational speech. The desk either self-sources, survives ninety days and bills — or it consumes management time.",
    audience: "Brokerage owners, sales directors and HR leads building or repairing a producing floor.",
    lifecycle: [
      { label: "Mandate", body: "Segment, community, price band and whether the hire must arrive with a book of business." },
      { label: "Market map", body: "Who is producing in the relevant communities today, and who is quietly movable." },
      { label: "Evidence", body: "Transaction history, portal discipline and CRM behaviour verified before shortlist." },
      { label: "Onboarding", body: "First-listing and first-viewing milestones that make the guarantee meaningful." },
    ],
    criteria: [
      { heading: "Producer signals", points: ["Verified closings, not claimed pipeline", "Self-sourced listing ratio", "Community fluency"] },
      { heading: "Leadership signals", points: ["Personal billing plus pod growth", "Churn of the people they led", "Forecast honesty"] },
      { heading: "Risk signals", points: ["Commission disputes", "Poaching pattern", "Portal or compliance issues"] },
    ],
    valueCreation: [
      { label: "Time-to-productivity", body: "A hire who bills in month one changes the economics of the desk. We recruit for that, not for occupancy." },
      { label: "Segment match", body: "Off-plan, secondary, leasing and commercial are different crafts. Mixing them on a shortlist wastes interviews." },
      { label: "Retention start", body: "The onboarding plan is part of the placement, not an afterthought emailed on day ninety." },
    ],
    considerations: [
      { q: "Should we hire hungry juniors or proven producers?", a: "It is a portfolio decision. A floor of only producers is expensive and hard to lead; a floor of only juniors does not forecast." },
      { q: "Do you recruit from competitors?", a: "We map the market. Approaches are discreet. We will not raid a client we currently serve in the same function." },
    ],
    findings: [
      { label: "CV inflation", body: "Claimed pipelines collapse under a request for named, dated transactions." },
      { label: "Team-leader myth", body: "Many 'team leaders' are senior agents with a title. We test whether anyone actually reports to them." },
    ],
    mosaic: [
      { image: photos.recInterviewTwo, alt: "Structured interview with a brokerage candidate", caption: "Interview" },
      { image: photos.recHiringPanel, alt: "Hiring managers calibrating an agent shortlist", caption: "Panel" },
      { image: photos.recInterviewNotes, alt: "Scorecard against verified deal history", caption: "Evidence" },
      { image: photos.recOfferSigning, alt: "Offer agreed for a producing desk", caption: "Appointment" },
    ],
  },
  "brokerage-solutions": {
    thesis:
      "A brokerage is an operating system: listing rights, lead distribution, commission, onboarding and exit. Agents are the throughput, not the design.",
    audience: "Founders licensing a new brokerage and owners whose floor has outgrown informal rules.",
    lifecycle: [
      { label: "License & structure", body: "Legal form, RERA pathway, office model and the first hiring sequence." },
      { label: "Floor design", body: "Pods, territories, listing ownership and how conflicts are written down." },
      { label: "Economics", body: "Commission, thresholds, clawbacks and the cost of a non-producing desk." },
      { label: "Rhythm", body: "Onboarding, pipeline reviews and the documented route to managing underperformance." },
    ],
    criteria: [
      { heading: "Must be written", points: ["Listing conflicts", "Lead ownership", "Commission disputes", "Exit of book"] },
      { heading: "Must be taught", points: ["First thirty days", "CRM hygiene", "Portal standards"] },
      { heading: "Must be measured", points: ["Listings live", "Viewings held", "Offers written", "Deals that stick"] },
    ],
    valueCreation: [
      { label: "Less heroics", body: "Structure is what lets a principal leave the country without the floor stalling." },
      { label: "Fairness as retention", body: "Agents leave over opaque lead allocation faster than they leave over headline commission." },
    ],
    considerations: [
      { q: "When is it too early for pods?", a: "Before you have more than one genuine player-coach. A pod without a leader is just a seating plan." },
    ],
    findings: [
      { label: "Commission is not culture", body: "A generous split on a chaotic floor still churns. Process is the retention product." },
    ],
    mosaic: [
      { image: photos.reTeamMeeting, alt: "Brokerage leadership planning the floor", caption: "Leadership" },
      { image: photos.reNegotiation, alt: "Sales conversation the structure has to hold", caption: "Pods" },
      { image: photos.reviewMeeting, alt: "Managers inspecting the operating rhythm", caption: "Floor" },
      { image: photos.reSigning, alt: "Contract signing", caption: "Governance" },
    ],
  },
  "management-consultancy": {
    thesis:
      "Property businesses fail in familiar ways: listing supply, agent churn, developer concentration and a principal who is still the operating system. The work is to make the business survive its owner.",
    audience: "Brokerage owners, property-company boards and sales directors who have outgrown instinct.",
    lifecycle: [
      { label: "Strategy", body: "Where the business plays — and where it will not." },
      { label: "Structure", body: "Roles, spans and the removal of duplicated accountability." },
      { label: "People", body: "Who can actually lead the next stage of headcount." },
      { label: "Process & performance", body: "The weekly numbers that predict revenue, not decorate a dashboard." },
      { label: "Growth", body: "Expansion sequenced against management capacity." },
    ],
    criteria: [
      { heading: "Diagnostic lens", points: ["Revenue mix", "Cost per hire", "Agent productivity", "Listing concentration"] },
      { heading: "Design lens", points: ["Operating model", "KPI cascade", "Management calendar"] },
    ],
    valueCreation: [
      { label: "Owner independence", body: "A business that only works when the founder is on the floor is not yet a firm." },
      { label: "Honest forecast", body: "Pipeline that cannot be reconciled to listings and appointments is fiction." },
    ],
    considerations: [
      { q: "Is this the same as general management consultancy?", a: "The discipline is the same. The content is property: commission economics, listing supply, RERA, developer allocation." },
    ],
    findings: [
      { label: "One number", body: "Most brokerages track too many metrics and manage none. We pick the few that actually move." },
    ],
    mosaic: [
      { image: studio.reAdvisory, alt: "Operating plan with the principal", caption: "Diagnostic" },
      { image: photos.boardroom, alt: "Board meeting", caption: "Governance" },
      { image: photos.reviewMeeting, alt: "Performance review", caption: "Operating model" },
      { image: photos.reTeamMeeting, alt: "Managers installing the cadence", caption: "Cadence" },
    ],
  },
  "sales-consultancy": {
    thesis:
      "Most brokerages do not have a lead problem. They have a conversion, follow-up and pipeline-hygiene problem that more spend makes more expensive.",
    audience: "Sales directors and owners who can see activity without seeing forecastable revenue.",
    lifecycle: [
      { label: "Source", body: "Portal, developer, referral, database and paid — costed to closed deal, not to enquiry." },
      { label: "Speed", body: "First touch standards measured in minutes, not 'same day'." },
      { label: "Stage", body: "Entry and exit criteria so a deal cannot sit in 'interested' for a quarter." },
      { label: "Forecast", body: "Weighted pipeline that a manager can argue with." },
    ],
    criteria: [
      { heading: "Funnel health", points: ["Speed to lead", "Viewing-to-offer", "Offer-to-SPA", "Stale-deal age"] },
      { heading: "CRM truth", points: ["Mandatory fields", "No private WhatsApp pipelines", "Duplicate control"] },
    ],
    valueCreation: [
      { label: "Less leakage", body: "The cheapest lead is the one you already paid for and failed to follow up." },
      { label: "Coaching object", body: "A scorecard turns a one-to-one from a mood into a conversation about the work." },
    ],
    considerations: [
      { q: "Do we need a new CRM?", a: "Often no. We fix the data model and the cadence first. Software cannot store a process that does not exist." },
    ],
    findings: [
      { label: "Activity theatre", body: "Calls made is not a leading indicator if the calls are to the same five warm names." },
    ],
    mosaic: [
      { image: photos.reCrmScreen, alt: "CRM analytics", caption: "Pipeline" },
      { image: photos.rePeopleHandshake, alt: "Agent with clients", caption: "Conversion" },
      { image: photos.crm, alt: "Team reviewing screens", caption: "Forecast" },
      { image: photos.handshake, alt: "Closing handshake", caption: "Client acquisition" },
    ],
  },
  "property-management": {
    thesis:
      "Property management is judged on net yield and the tenant's experience of getting something fixed. Both are operational problems before they are brand problems.",
    audience: "Landlords, property companies and management principals running multi-unit or multi-owner portfolios.",
    lifecycle: [
      { label: "Onboard", body: "Unit, documents, meters, keys and the first landlord report." },
      { label: "Occupy", body: "Enquiry, contract, Ejari, move-in and the first thirty days of defects." },
      { label: "Operate", body: "Inspections, maintenance SLAs, arrears and renewals." },
      { label: "Report", body: "Yield, occupancy, cost and exceptions — in a pack a landlord will actually read." },
    ],
    criteria: [
      { heading: "Landlord", points: ["Net yield", "Void days", "Arrears", "Capex advice"] },
      { heading: "Tenant", points: ["Response time", "First-time fix", "Renewal conversation quality"] },
    ],
    valueCreation: [
      { label: "Renewals over replacements", body: "A managed renewal is cheaper than a marketed void. The process should treat it that way." },
      { label: "Contractor panel", body: "An SLA without a panel is a wish. We design both." },
    ],
    considerations: [
      { q: "In-house team or outsource?", a: "A function of portfolio scale and whether you want the landlord relationship on your paper. We staff and design either model." },
    ],
    findings: [
      { label: "The WhatsApp estate", body: "If maintenance only lives in a manager's phone, the portfolio cannot be handed over and cannot be audited." },
    ],
    mosaic: [
      { image: photos.reApartment, alt: "Residential building", caption: "Portfolio" },
      { image: photos.reHouseModern, alt: "Managed residence", caption: "Units" },
      { image: photos.maintenance, alt: "Maintenance in a property", caption: "Works" },
      { image: photos.reVilla, alt: "Villa exterior", caption: "Landlord assets" },
    ],
  },
  technology: {
    thesis:
      "A brokerage with excellent agents and a badly configured CRM is running blind. Systems should make listing, lead and forecast truth visible — or they are decoration.",
    audience: "Owners and operations leads whose floor still runs on spreadsheets, phones and portal inboxes.",
    lifecycle: [
      { label: "Select", body: "Vendor-neutral fit to funnel, commission and reporting — not a demo of features." },
      { label: "Configure", body: "Fields, stages, permissions, duplicates and the automations that remove admin." },
      { label: "Adopt", body: "Floor training until the CRM is where work happens, not where work is copied later." },
      { label: "Report", body: "The five views leadership actually opens." },
    ],
    criteria: [
      { heading: "Must integrate", points: ["Portals", "Listings", "WhatsApp or call logging", "Accounting if claimed"] },
      { heading: "Must refuse", points: ["Shadow spreadsheets", "Optional stages", "Everyone-is-admin"] },
    ],
    valueCreation: [
      { label: "Management sight", body: "If a principal cannot see stale deals on Monday, they do not have a CRM. They have a filing cabinet." },
    ],
    considerations: [
      { q: "Build or buy?", a: "Buy the CRM. Build only the reporting or website layer that vendors cannot do well." },
    ],
    findings: [
      { label: "Implementation is the product", body: "The same platform succeeds or fails entirely on field design and whether managers inspect it weekly." },
    ],
    mosaic: [
      { image: photos.crm, alt: "Team adopting the system", caption: "Adoption" },
      { image: photos.laptopWork, alt: "Implementation work", caption: "Build" },
      { image: photos.developerDesk, alt: "Workflow before vendor", caption: "Selection" },
      { image: photos.dataCenter, alt: "Infrastructure", caption: "Stack" },
    ],
  },
  "marketing-brand": {
    thesis:
      "In a market of thousands of licensed brokerages, brand is why a landlord calls and why a producing agent answers. Campaigns that cannot be attributed to a closed deal are theatre.",
    audience: "Brokerages and developers who need listings, clients and agents — not just impressions.",
    lifecycle: [
      { label: "Position", body: "The segment you actually win, said in language that segment uses." },
      { label: "Identity", body: "Office, listing presentation, agent-facing kits — consistent enough to compound." },
      { label: "Demand", body: "Channel mix measured on cost per qualified lead into the CRM." },
      { label: "Launch", body: "Off-plan and community campaigns with a calendar the floor can keep." },
    ],
    criteria: [
      { heading: "Listing standard", points: ["Photography", "Floor plans", "Copy", "Portal hygiene"] },
      { heading: "Agent brand", points: ["Personal pages that still look like the firm", "Content they will actually post"] },
    ],
    valueCreation: [
      { label: "Closed-loop", body: "Creative that cannot be tied to a CRM record cannot be managed. We close the loop." },
    ],
    considerations: [
      { q: "Should every agent be a content creator?", a: "No. A few well-supported personal brands plus a firm channel beats a hundred neglected pages." },
    ],
    findings: [
      { label: "Pretty listings, dead leads", body: "Photography without speed-to-lead is a brochure, not a marketing system." },
    ],
    mosaic: [
      { image: photos.printBranding, alt: "Identity materials", caption: "Collateral" },
      { image: photos.rePeopleHandshake, alt: "Listing conversion", caption: "Outcome" },
      { image: photos.marketingTeam, alt: "Campaign workshop", caption: "Campaigns" },
      { image: photos.reBuyersHome, alt: "The buyer journey", caption: "Presence" },
    ],
  },
  "training-programs": {
    thesis:
      "Most new agents leave in the first six months because nobody taught a repeatable process before the savings ran out. A training program is a curriculum, a calendar and an assessment — not a motivational morning.",
    audience: "Brokerages tired of paying for licences that never produce, and leaders who want a bench rather than a revolving door.",
    lifecycle: [
      { label: "Curriculum", body: "Prospecting, listing, viewing, negotiation, compliance, CRM — sequenced." },
      { label: "Delivery", body: "Live sessions, observed practice and ride-alongs, not slide libraries." },
      { label: "Assessment", body: "You either can run the conversation or you cannot. Certification follows evidence." },
      { label: "Leadership track", body: "The jump from producer to player-coach is a different syllabus." },
    ],
    criteria: [
      { heading: "New agent 90 days", points: ["Week-by-week milestones", "First listing target", "Observed viewing"] },
      { heading: "Manager track", points: ["One-to-ones", "Forecast", "Recruiting into a pod"] },
    ],
    valueCreation: [
      { label: "Lower early churn", body: "Training is cheaper than replacing a desk that never billed." },
    ],
    considerations: [
      { q: "Run by you or handed over?", a: "Either. We can be the faculty, or we train your leaders to run the training program as a standing institution." },
    ],
    findings: [
      { label: "Licence ≠ producer", body: "Regulatory training teaches law. It does not teach how to take a listing." },
    ],
    mosaic: [
      { image: photos.mentoring, alt: "Faculty coaching a brokerage cohort", caption: "Curriculum" },
      { image: photos.trainingSeminar, alt: "Licensed agents in a live module", caption: "Workshops" },
      { image: studio.trainRoom, alt: "Working session on the method this firm sells", caption: "Practice" },
      { image: photos.coachingOneToOne, alt: "One-to-one craft after the classroom", caption: "Coaching" },
    ],
  },
  "advisory-support": {
    thesis:
      "Most brokerage owners do not need another project. They need someone credible to think with — every month, with the numbers in front of them.",
    audience: "Owners, boards and leadership teams who want a retained sounding board rather than a one-off deck.",
    lifecycle: [
      { label: "Monthly pack", body: "Revenue, productivity, listings, churn and cash — one pack, same definitions." },
      { label: "Decisions", body: "Pricing, headcount, expansion and people issues argued with evidence." },
      { label: "Compliance calendar", body: "The obligations that destroy value when they are remembered late." },
      { label: "Quarterly strategy", body: "The plan, revisited, not re-written from scratch each time." },
    ],
    criteria: [
      { heading: "What we will not do", points: ["Vanity reporting", "Attend every meeting", "Replace your management team"] },
      { heading: "What we will do", points: ["Tell you the uncomfortable number", "Hold the plan to account", "Be available for the ugly people issues"] },
    ],
    valueCreation: [
      { label: "Judgement on tap", body: "A retained adviser is cheaper than a strategy project you ignore, and faster than hiring a COO too early." },
    ],
    considerations: [
      { q: "Conflict with implementation work?", a: "We separate retained counsel from delivery projects so advice is not a sales channel for more fees." },
    ],
    findings: [
      { label: "Lonely owners", body: "The quality of decisions improves when there is one person who has seen the pattern before and is not on payroll." },
    ],
    mosaic: [
      { image: photos.execConversation, alt: "Advisory documents in a working conversation", caption: "Planning" },
      { image: photos.reTeamMeeting, alt: "Leadership review", caption: "Reviews" },
      { image: photos.reviewMeeting, alt: "Boardroom counsel", caption: "Governance" },
      { image: photos.execConversation, alt: "Confidential hour with the principal", caption: "Counsel" },
    ],
  },
  "leasing-operations": {
    thesis:
      "Occupancy is the residue of small disciplines. A viewing without follow-up and a renewal remembered in week eleven will empty a book faster than a bad listing photograph.",
    audience: "Landlords, leasing directors and property companies whose occupancy depends on a process, not a heroic agent.",
    lifecycle: [
      { label: "Qualify", body: "Enquiry standards so viewings are not a tour for the curious." },
      { label: "Show", body: "A viewing with feedback captured and an owner for the next step." },
      { label: "Contract", body: "Offer to move-in as a sequence, including Ejari and inventory." },
      { label: "Renew", body: "A calendar that starts before the tenant has started looking." },
    ],
    criteria: [
      { heading: "Commercial", points: ["Price band the book can actually defend", "Tenancy mix, not accidental occupancy", "Renewal cheaper than void — in the numbers"] },
      { heading: "Operational", points: ["One book owner", "Nothing only in WhatsApp", "Handover to management without dropping the tenant"] },
    ],
    valueCreation: [
      { label: "Void days designed down", body: "The calendar, not the charm of the last agent, determines whether a unit sits empty." },
      { label: "Landlord pack", body: "Occupancy, ageing and arrears in definitions that survive a change of manager." },
    ],
    considerations: [
      { q: "Is leasing the same as property management?", a: "No. Leasing fills the book. Management runs the asset. They must share a handover; they should not share a confused job description." },
      { q: "Should leasing be commissioned on the same desk as sales?", a: "Only if the incentives do not fight the landlord. We will say so if they do." },
    ],
    findings: [
      { label: "Renewals as an afterthought", body: "Most leakage is not lost viewings. It is tenants who were never asked in time, at a price someone had authority to offer." },
    ],
    mosaic: [
      { image: photos.reKeyHandover, alt: "Move-in", caption: "Start" },
      { image: photos.rePeopleViewing, alt: "Viewing", caption: "Show" },
      { image: photos.deskPhone, alt: "Enquiry desk", caption: "Qualify" },
      { image: photos.reHouseModern, alt: "Asset", caption: "Book" },
    ],
  },
  "developer-sales": {
    thesis:
      "A launch suite is a factory for reservations. If allocation, payment-plan fluency and after-sales are invented on the weekend, the building will spend the next two years explaining itself.",
    audience: "Developer principals, sales directors and launch teams who need the floor to tell the truth about inventory.",
    lifecycle: [
      { label: "Specify", body: "What is released, to whom, and what a consultant may claim." },
      { label: "Install", body: "Suite roles, CRM stages and the definition of a real reservation." },
      { label: "Launch", body: "Seventy-two hours that can be repeated as a Tuesday." },
      { label: "Hold", body: "After-sales that does not contradict the pitch when the building is late." },
    ],
    criteria: [
      { heading: "Inventory truth", points: ["Written allocation", "Payment-plan literacy on every desk", "Investor and end-user as two journeys"] },
      { heading: "Governance", points: ["Advertising that would survive a complaint", "External brokers who cannot undermine the floor", "A forecast a principal can read"] },
    ],
    valueCreation: [
      { label: "Fair allocation", body: "Conflicts written down before they are shouted. The weekend cannot invent a queue." },
      { label: "After-sales integrity", body: "What you told the buyer about delay is what operations must be able to keep." },
    ],
    considerations: [
      { q: "Is this the same as brokerage sales consultancy?", a: "No. Secondary is a listing and a buyer. Developer sales is a future, an allocation policy and a relationship that outlives the SPA." },
      { q: "Do you staff the suite or only design it?", a: "Both, when instructed. Design without people who can run it is a brochure." },
    ],
    findings: [
      { label: "Render versus building", body: "Consultants sell the weekend’s story. Buyers live in the Tuesday building. We make those two sentences meet before launch." },
    ],
    mosaic: [
      { image: photos.reLobbyAtrium, alt: "Atrium", caption: "Product" },
      { image: photos.rePenthouseView, alt: "View", caption: "Inventory" },
      { image: photos.reSigning, alt: "SPA", caption: "Close" },
      { image: photos.rePeopleHandshake, alt: "After-sales", caption: "Hold" },
    ],
  },
  "sales-leadership": {
    thesis:
      "A floor follows its middle layer. When pod leaders and sales managers can recruit, coach and forecast, the number is repeatable; when they cannot, the owner becomes the manager of last resort.",
    audience: "Brokerage owners and sales directors whose best agents were promoted into management without a method.",
    lifecycle: [
      { label: "Leadership brief", body: "The span of control, the number carried, and what the leader must fix in the first two quarters." },
      { label: "Calibration", body: "Personal billing, team growth and how previous teams fared after the leader moved." },
      { label: "Approach", body: "Discreet outreach to leaders with a record of building pods rather than inheriting them." },
      { label: "Landing", body: "A ninety-day plan that hands the leader a method, a cadence and an honest forecast." },
    ],
    criteria: [
      { heading: "Coaching signals", points: ["Agents promoted or retained under them", "A one-to-one cadence they can describe", "Forecast accuracy over several quarters"] },
      { heading: "Recruiting signals", points: ["Agents they brought in, not inherited", "Time to first deal for new hires", "References from people who left their team"] },
      { heading: "Risk signals", points: ["Team collapse after their departure", "Commission disputes with direct reports", "A title without direct reports"] },
    ],
    valueCreation: [
      { label: "Span of control", body: "A leader who coaches eight agents well is worth more than one who nominally manages thirty." },
      { label: "Pay for building", body: "Compensation that rewards team growth stops leaders hoarding their own deals." },
      { label: "Clean replacement", body: "When a leader must go, the floor hears about the successor before it hears about the exit." },
    ],
    considerations: [
      { q: "Promote from within or hire a leader from outside?", a: "Promote when a method already exists to hand over. Hire when the floor needs one it does not yet have." },
      { q: "Can a top producer be a good team leader?", a: "Sometimes. We test whether they recruit and coach, not whether they sell." },
    ],
    findings: [
      { label: "The title trap", body: "A senior agent with a title and no direct reports is not a leader. We ask who actually reports to them." },
      { label: "The exit pattern", body: "How a team performs after its leader leaves is the most honest reference there is." },
    ],
    mosaic: [
      { image: photos.leadershipTalk, alt: "A leader coaching to a scorecard", caption: "Coaching" },
      { image: photos.reTeamSofa, alt: "A pod being built deliberately", caption: "Pods" },
      { image: photos.reviewMeeting, alt: "Forecast conversation with the floor", caption: "Cadence" },
      { image: photos.reBoardTalk, alt: "Commercial leadership at the table", caption: "Direction" },
    ],
  },
  "property-support": {
    thesis:
      "A producing floor is only as fast as its back office. Late listings, missed clauses and an untended database are support failures that carry an agent's name.",
    audience: "Brokerage owners and operations leads whose agents spend their evenings on paperwork the business should own.",
    lifecycle: [
      { label: "Seat map", body: "Which support seats exist, which are informal, and which tasks agents are still doing themselves." },
      { label: "Accuracy screen", body: "Practical tests on listing data, SPA milestones and CRM hygiene before any interview." },
      { label: "Discretion check", body: "References on how the person handled commission-sensitive information." },
      { label: "Handover", body: "Written desk procedures so the seat survives its first holiday." },
    ],
    criteria: [
      { heading: "Accuracy signals", points: ["Error rate on a live listing test", "Comfort with RERA and Ejari documentation", "Reconciliation done without prompting"] },
      { heading: "Temperament signals", points: ["Calm while a commission floor is in a hurry", "Clear written communication", "Willingness to say no to an agent"] },
      { heading: "Risk signals", points: ["Gaps in transaction-admin history", "Informal handling of client data", "Dependence on one person’s memory"] },
    ],
    valueCreation: [
      { label: "Agent time returned", body: "Every task moved from the floor to a competent coordinator is selling time given back." },
      { label: "Compliance as routine", body: "Audits stop being events when documentation is kept by someone whose job it is." },
      { label: "First impression", body: "Reception and front-of-house set the tone before anyone meets an agent." },
    ],
    considerations: [
      { q: "Do we need a coordinator before a CRM manager?", a: "Usually the reverse. Clean data makes every later hire more productive." },
      { q: "Can one person cover listings and transactions?", a: "On a small floor, yes. Past a certain volume the two crafts need separate owners." },
    ],
    findings: [
      { label: "Hidden agent work", body: "Most floors under-count the admin their agents still do. A seat map usually reveals a full-time role." },
      { label: "Single point of failure", body: "A back office that lives in one person’s head is a risk the owner discovers on their day off." },
    ],
    mosaic: [
      { image: photos.reTeamTable, alt: "Coordinators keeping the pipeline honest", caption: "Coordination" },
      { image: photos.agencyDesk, alt: "Marketing execution behind the floor", caption: "Marketing" },
      { image: photos.deskPhone, alt: "Front of house as a sales role", caption: "Front desk" },
      { image: photos.documentsDesk, alt: "Transaction administration done properly", caption: "Compliance" },
    ],
  },
  "board-executive": {
    thesis:
      "At the top of a property business one appointment moves the whole enterprise. The search has to be private, retained and measured against the arc the firm is actually on.",
    audience: "Owners, chairs and boards of brokerages, developers and property investors preparing a succession or a step-change.",
    lifecycle: [
      { label: "Board brief", body: "The arc of the business, the remit of the seat and the questions the owner would rather not ask." },
      { label: "Private map", body: "Operators who exist at the right scale, whether or not they are looking." },
      { label: "Assessment", body: "Structured evaluation against the specific arc, with references beyond the names offered." },
      { label: "First hundred days", body: "A written mandate so a senior hire lands with authority rather than a mystery." },
    ],
    criteria: [
      { heading: "Operator signals", points: ["Scale of business actually run", "Performance across a cycle, not one market", "Decisions that survived a downturn"] },
      { heading: "Governance signals", points: ["Comfort reporting to a family owner", "Independence in a non-executive seat", "Record on conflicts and disclosure"] },
      { heading: "Risk signals", points: ["A single hot-market success", "Exits that left a team behind", "Reluctance to be referenced off-list"] },
    ],
    valueCreation: [
      { label: "The right arc", body: "A growth operator and a turnaround operator are different people. The brief decides which you need." },
      { label: "Discretion", body: "Replacing an incumbent without the market hearing is worth more than speed." },
      { label: "Board quality", body: "A credible independent director changes the questions management expects to answer." },
    ],
    considerations: [
      { q: "Why retained rather than contingent?", a: "The seat is too sensitive to advertise and too important to share across several firms." },
      { q: "Can you search for non-executive directors?", a: "Yes, with the same discipline: independence, sector credibility and willingness to challenge." },
    ],
    findings: [
      { label: "One cycle is not a record", body: "An executive who has only worked in a rising market has not yet been tested." },
      { label: "Off-list references", body: "The most useful references are rarely the ones a candidate offers first." },
    ],
    mosaic: [
      { image: photos.reBoardTalk, alt: "Board-level conversation about the firm", caption: "Board" },
      { image: photos.execConversation, alt: "A confidential executive approach", caption: "Search" },
      { image: photos.reBuildingNight, alt: "The business an appointment has to match", caption: "Mandate" },
      { image: photos.reSigning, alt: "The appointment that moves the enterprise", caption: "Appointment" },
    ],
  },
};

export function getReStrategy(slug: string): ReStrategy {
  return reStrategy[slug] ?? reStrategy["recruitment"]!;
}
