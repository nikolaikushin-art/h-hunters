/**
 * Hybrid human editorial briefs — core pages.
 * Unsplash carries people and rooms; studio/AI is used only for specific compositions.
 */
import { photos } from "./photos";
import { studio } from "./studio";
import type { HumanBrief } from "./human-types";
import { capabilityHumanBriefs } from "./human-briefs-capabilities";
import { realEstateHumanBriefs } from "./human-briefs-real-estate";
import { domesticHumanBriefs } from "./human-briefs-domestic";

const p = photos;
const s = studio;

export const coreHumanBriefs: HumanBrief[] = [
  {
    id: "home",
    placement: "wrap",
    open: {
      layout: "inhabited",
      kicker: "Executive perspective",
      title: "The work is done with people, in rooms, under time pressure.",
      lead: "A mandate is not a product page. It is a conversation between a decision-maker who cannot afford a miss and a consultant who will put a name on the table. The firm is judged in that room — not on a capability list.",
      image: p.execConversation,
      alt: "Partners and clients working a live brief around a table",
      observations: [
        { mark: "01", title: "Judgement is personal", copy: "Models and maps help. Someone still has to say which candidate, which household appointment, which operating change is the one to make." },
        { mark: "02", title: "Trust precedes process", copy: "Clients instruct us because a named partner will own the outcome. Process is how we protect that trust, not a substitute for it." },
        { mark: "03", title: "The market is inhabited", copy: "Leaders, agents, chefs, chauffeurs and HR directors already hold the work. We reach them as people, not as records." },
      ],
    },
    close: {
      layout: "pair",
      kicker: "Where value is created",
      title: "Strategy only counts when it changes who is in the chair.",
      left: {
        image: p.reviewMeeting,
        alt: "Leadership meeting reviewing a people decision",
        title: "The appointment",
        copy: "Search, household staffing and brokerage talent are the same problem in different clothes: specify the work, map who can do it, test them, and stay until the first hundred days hold.",
      },
      right: {
        image: s.aiColonnade,
        alt: "Institutional colonnade — the architecture of a lasting firm",
        title: "The institution",
        copy: "Operating models, payroll, training and real-estate systems are how appointments compound. We build the spine so the next hire is easier than the last.",
      },
    },
  },
  {
    id: "about",
    placement: "open",
    open: {
      layout: "faces",
      kicker: "The people who do the work",
      title: "A professional-services firm is a set of relationships that can be named.",
      lead: "Partners who will take a difficult brief. Consultants who have sat in the industries they hire for. Researchers who would rather leave a seat empty than fill it with the available.",
      scenes: [
        { image: p.portraitWomanOffice, alt: "Consultant preparing a confidential briefing", caption: "Counsel", copy: "The first hour is diagnosis. We ask who decides, what would constitute a miss, and which names must never appear on a list." },
        { image: p.portraitManOffice, alt: "Partner reviewing a market map", caption: "Ownership", copy: "Every mandate has a named owner. Research supports judgement; it does not replace the person who will defend the recommendation." },
        { image: p.handshake, alt: "Client and consultant closing an instruction", caption: "Instruction", copy: "We start when the brief is written down. Implied criteria produce implied results — and we will not pretend otherwise." },
      ],
    },
    close: {
      layout: "table",
      kicker: "What clients need to consider",
      title: "Questions we ask before we agree to be instructed.",
      lead: "Not every search, household or operating brief should be accepted. The cost of a bad instruction is paid by the client, the candidate and the firm.",
      image: p.clientMeeting,
      alt: "Client meeting in a quiet professional setting",
      questions: [
        { q: "Is there a decision-maker in the room?", why: "Work without an appointing authority becomes theatre. We need the person who can say yes." },
        { q: "Can success be written in a page?", why: "If the outcome cannot be specified, the first week is spent on the brief — not the market." },
        { q: "Will we be allowed to tell you no?", why: "A firm that cannot decline a name is a CV shop. We will walk away from a shortlist we cannot defend." },
      ],
    },
  },
  {
    id: "contact",
    placement: "after",
    open: {
      layout: "dispatch",
      kicker: "How to instruct us",
      title: "A confidential conversation, not a ticket in a queue.",
      lead: "Write as you would to a partner. The brief, the constraint, the date. A human with the right practice will answer.",
      image: p.deskPhone,
      alt: "A working desk prepared for a confidential enquiry",
      items: [
        { mark: "01", copy: "Name the problem in one paragraph. Role, household, operating issue — and what happens if it is still unsolved in ninety days." },
        { mark: "02", copy: "Say who decides. We will not begin a search that has three unofficial owners and no appointing authority." },
        { mark: "03", copy: "Tell us the constraint we must not violate: incumbent still in post, family not yet informed, board not yet aligned." },
      ],
    },
    close: {
      layout: "good",
      kicker: "What good looks like",
      title: "The first reply should feel like counsel, not a form letter.",
      lead: "You should know, within a working day, whether we are the right firm — and if we are not, who would be.",
      image: p.portraitWomanPro,
      alt: "Consultant preparing a considered written reply",
      standards: [
        { title: "Named owner", copy: "The reply comes from a person who will own the work, not a generic inbox." },
        { title: "A first reading", copy: "We restate the problem as we heard it, so you can correct us before anyone is called." },
        { title: "A next step", copy: "A call, a written brief, or a polite decline. Drift is not a service." },
        { title: "Discretion from line one", copy: "Nothing you send is used as a recruiting tool or a case study." },
      ],
    },
  },
  {
    id: "services",
    placement: "interleave",
    open: {
      layout: "room",
      kicker: "The market in focus",
      title: "Hiring is a capital allocation made under incomplete information.",
      lead: "Every search is a bet on a person in a specific context. We run that bet as diligence: market map, evidence, referencing, and a first-hundred-days plan.",
      image: p.boardroom,
      alt: "Leadership team working through a hiring decision",
      notes: [
        { title: "Specify", copy: "A written success profile the client signs before the market is touched." },
        { title: "Map", copy: "Who holds the work today, who is movable, who must not be approached." },
        { title: "Test", copy: "Scorecards and off-list references. Chemistry is noted; it is not the decision." },
      ],
    },
    close: {
      layout: "inhabited",
      kicker: "How we work",
      title: "One file, whichever hiring model you choose.",
      lead: "Recruitment, consultancy, real estate and private households look different in a photograph. They are the same in the file: a named owner, a written brief, and a recommendation we can defend.",
      image: p.teamTable,
      alt: "Consultants comparing notes across practices",
      observations: [
        { mark: "A", title: "Talent", copy: "Retained search, permanent, contract and volume — each with a method matched to the risk of a miss." },
        { mark: "B", title: "Organisation", copy: "HR, leadership, payroll and transformation work that changes how the enterprise actually runs." },
        { mark: "C", title: "Place", copy: "Brokerage floors, assets and households are operating systems. We staff and design them as such." },
      ],
    },
  },
  {
    id: "consultancy",
    placement: "wrap",
    open: {
      layout: "table",
      kicker: "Client journey",
      title: "Advisory that still has a person at the other end of the table.",
      lead: "Strategy work fails when it is a deck. It holds when a named adviser sits with the executive who has to live with the decision.",
      image: p.consultancy,
      alt: "Consultant and client working through papers together",
      questions: [
        { q: "What will be true in twelve months if this works?", why: "If the outcome cannot be described, we are decorating the present." },
        { q: "Who will own the operating change on a Monday morning?", why: "A model without an owner is a slide. We name the desk before we design it." },
        { q: "What must not be disturbed?", why: "Every organisation has a load-bearing relationship. We need to know which one before we move walls." },
      ],
    },
    close: {
      layout: "faces",
      kicker: "The executive view",
      title: "Three conversations that usually precede useful work.",
      lead: "We do not start with a catalogue of modules. We start with the tension the leadership team cannot resolve internally.",
      scenes: [
        { image: p.portraitManGlasses, alt: "Finance leader in a working portrait", caption: "Cost of people", copy: "Headcount is often the largest unmanaged P&L line. We make it discussable without turning it into a purge." },
        { image: p.womanPresenting, alt: "Adviser presenting a people plan", caption: "The plan", copy: "A people strategy the CFO can price: outcomes, owners, cost and a date." },
        { image: p.smallTeamTalk, alt: "Small leadership group in discussion", caption: "The room", copy: "The work is done with the people who will run it — not only with HR." },
      ],
    },
  },
  {
    id: "hospitality",
    placement: "before",
    open: {
      layout: "pair",
      kicker: "Service is a human craft",
      title: "A hotel is judged in the first ninety seconds and remembered in the last.",
      left: {
        image: p.hostSmiling,
        alt: "Hospitality host receiving a guest",
        title: "The front of house",
        copy: "General managers, directors of rooms, F&B leaders and the people who actually run the floor. We recruit them as operators, not as CVs with star ratings attached.",
      },
      right: {
        image: s.aiDining,
        alt: "Pre-service briefing in an empty dining room",
        title: "The standard before service",
        copy: "The brief that happens when the room is empty is the one that shows. We look for leaders who can run that briefing without raising their voice.",
      },
    },
    close: {
      layout: "room",
      kicker: "What is changing",
      title: "Labour is tight. Guests are not more patient.",
      lead: "Volume hiring without a service standard produces a full roster and an empty dining room. We sequence leadership, then the floor.",
      image: p.restaurantInterior,
      alt: "Fine restaurant interior before guests arrive",
      notes: [
        { title: "Leadership first", copy: "A GM who can hold a standard will staff a floor. The reverse is rarely true." },
        { title: "Kitchen as a system", copy: "Chefs are appointed against the menu, the covers, and the brigade they will inherit." },
        { title: "The guest journey", copy: "We map which roles actually touch the guest — and hire those as if they were commercial appointments." },
      ],
    },
  },
  {
    id: "employers",
    placement: "wrap",
    open: {
      layout: "inhabited",
      kicker: "How employers actually instruct us",
      title: "You are not buying CVs. You are buying a judgement you can defend internally.",
      lead: "The hiring manager who has already seen forty profiles does not need forty-one. They need a shortlist with a reason, a risk, and a person who will take the reference calls.",
      image: p.execConversation,
      alt: "Employer and consultant in a working conversation",
      observations: [
        { mark: "01", title: "Write the success profile", copy: "If it is not on paper, it will be renegotiated after every interview — usually downward." },
        { mark: "02", title: "Protect the incumbent", copy: "Many of our searches replace someone still in post. Discretion is a sequence, not a mood." },
        { mark: "03", title: "Stay for the landing", copy: "The appointment is the start of the work. Onboarding is specified with the same care as the search." },
      ],
    },
    close: {
      layout: "table",
      kicker: "Strategic questions",
      title: "What to settle before a consultant calls the market.",
      lead: "Unsettled briefs waste the only resource that cannot be recovered: the confidence of the people we would have approached.",
      image: p.laptopMeeting,
      alt: "Hiring panel reviewing a shortlist",
      questions: [
        { q: "Who can say no to a favoured internal candidate?", why: "If nobody can, the search is a ratification exercise. We should price and staff it as such." },
        { q: "What does a miss cost in the next two quarters?", why: "That number tells us whether this is retained search or a well-run permanent brief." },
        { q: "Will line managers live with the scorecard?", why: "Criteria invented after the first interview are how bias re-enters a process that claimed to have left it." },
      ],
    },
  },
  {
    id: "job-seekers",
    placement: "open",
    open: {
      layout: "faces",
      kicker: "For candidates",
      title: "The best people are already in a role they are doing well.",
      lead: "We do not ask you to apply into a void. When we call, there is a brief, a reason you specifically, and a consultant who has already done the map.",
      scenes: [
        { image: p.candidateProfessional, alt: "Professional considering a confidential approach", caption: "The approach", copy: "You hear the brief before you hear the employer. Your name is not a recruiting tool." },
        { image: p.interviewPair, alt: "Structured interview between consultant and candidate", caption: "The conversation", copy: "We test against a scorecard the client signed. You should know how you will be judged." },
        { image: p.recCandidateWalk, alt: "Candidate walking into a new organisation", caption: "The move", copy: "Resignation support and a first-hundred-days plan are part of the work, not a courtesy." },
      ],
    },
    close: {
      layout: "good",
      kicker: "What good looks like",
      title: "A process that treats your reputation as an asset.",
      lead: "You should never discover from the market that you were on a list. If we cannot protect that, we should not have your file.",
      image: p.portraitWomanElegant,
      alt: "Candidate in a considered professional portrait",
      standards: [
        { title: "Consent before names", copy: "Your identity travels only with permission, and only as far as the brief requires." },
        { title: "Feedback with content", copy: "If you are not taken forward, you hear why against the scorecard — not a vague ‘fit’." },
        { title: "No spray", copy: "We do not send you to six clients to see what sticks. Mandates are exclusive for a reason." },
        { title: "A human owner", copy: "One consultant you can call. Not a portal, not a junior rotating off the desk." },
      ],
    },
  },
  {
    id: "management-consultancy",
    placement: "interleave",
    open: {
      layout: "dispatch",
      kicker: "Operating model",
      title: "Most organisations do not have a strategy problem. They have an ownership problem.",
      lead: "The work is to make accountability visible: who decides, who does, who checks — and what happens on Tuesday when it fails.",
      image: p.planningBoard,
      alt: "Leadership workshop mapping an operating model",
      items: [
        { mark: "I", copy: "Name the decisions that currently bounce. Those are the load-bearing joints of the model." },
        { mark: "II", copy: "Draw the spans of control as they are, not as the org chart claims. Reality is the design input." },
        { mark: "III", copy: "Install a cadence: which meeting exists to decide, which exists to inform, which should not exist." },
      ],
    },
    close: {
      layout: "inhabited",
      kicker: "From insight to action",
      title: "A model that cannot be explained by a line manager is not finished.",
      lead: "We stay until the people who run the work can describe the new shape without a consultant in the room.",
      image: s.orgWorkshop,
      alt: "Managers working through a new operating design",
      observations: [
        { mark: "01", title: "Design with the operators", copy: "The people who will live in the model help draw it. That is slower. It is also the only version that holds." },
        { mark: "02", title: "Paper before software", copy: "Roles, SLAs and decision rights on a page. Systems come after the work is named." },
        { mark: "03", title: "A 90-day proof", copy: "One process, one metric, one owner. Then we scale what survived contact with Monday." },
      ],
    },
  },
  {
    id: "digital-transformation",
    placement: "after",
    open: {
      layout: "pair",
      kicker: "People, then platforms",
      title: "Technology fails in the handover, not in the architecture diagram.",
      left: {
        image: p.screensTeam,
        alt: "Team working through a digital operating change",
        title: "The users",
        copy: "A system that the floor will not use is a write-off. We map who touches the work before we map the stack.",
      },
      right: {
        image: s.digInfrastructure,
        alt: "Quiet infrastructure — the unseen layer of a transformation",
        title: "The spine",
        copy: "Data, access, and the few integrations that actually matter. We are not here to decorate a landscape with tools.",
      },
    },
    close: {
      layout: "dispatch",
      kicker: "Critical success factors",
      title: "Transformation is a sequence of human commitments.",
      lead: "Budgets buy software. Only named owners buy change. We write those names into the plan before a vendor is chosen.",
      image: p.developerDesk,
      alt: "Specialist working through a systems brief",
      items: [
        { mark: "01", copy: "A single accountable executive — not a steering group that meets to share status." },
        { mark: "02", copy: "The process as it is run today, observed, not as it is documented." },
        { mark: "03", copy: "A cutover plan that names who is on the floor at 7am the morning after." },
      ],
    },
  },
  {
    id: "brand-development",
    placement: "wrap",
    open: {
      layout: "faces",
      kicker: "Brand as behaviour",
      title: "A brand is what your people do when nobody from marketing is in the room.",
      lead: "Identity systems matter. They fail when the service, the hire and the hallway do not match the page.",
      scenes: [
        { image: p.marketingTeam, alt: "Brand and commercial team in discussion", caption: "The story", copy: "Positioning that a managing director can say out loud without embarrassment — and that a new hire can act on." },
        { image: p.printBranding, alt: "Printed brand materials on a working table", caption: "The artefacts", copy: "Materials that survive a client meeting, not only a launch event." },
        { image: p.clientMeeting, alt: "The brand tested in a client meeting", caption: "The proof", copy: "The brand is tested in hiring, in hospitality, and in how a complaint is handled." },
      ],
    },
    close: {
      layout: "pair",
      kicker: "Opportunity areas",
      title: "Where brand work actually pays for itself.",
      left: {
        image: p.agencyDesk,
        alt: "Working brand desk with campaign materials",
        title: "Employer brand",
        copy: "The people you want to hire already have a view of you. We make that view accurate — and then liveable for the people already inside.",
      },
      right: {
        image: s.brandMaterials,
        alt: "Art-directed brand materials in a studio setting",
        title: "The system",
        copy: "A kit the business can use without calling the agency every Thursday. Consistency is an operating problem.",
      },
    },
  },
  {
    id: "training-programs",
    placement: "open",
    open: {
      layout: "good",
      kicker: "Capability architecture",
      title: "Training that does not change Tuesday morning is entertainment.",
      lead: "We design training programs as operating systems: who is in the room, what they must be able to do, and who checks that they can.",
      image: s.trainRoom,
      alt: "Professionals in a serious learning setting",
      standards: [
        { title: "Named skill", copy: "Each module ends in a behaviour a manager can observe — not a certificate on a wall." },
        { title: "The right cohort", copy: "Mixing first-line supervisors with ExCo in one room is how nobody learns." },
        { title: "Line-manager follow-through", copy: "The manager who sent them is briefed on what to watch for in the fortnight after." },
        { title: "A second pass", copy: "We return. One-off events are how training budgets disappear without a trace." },
      ],
    },
    close: {
      layout: "room",
      kicker: "The client journey",
      title: "From a catalogue of courses to a curriculum the business owns.",
      lead: "We start with the performance problem, not the course list. Then we build the smallest training program that would actually move it.",
      image: p.coachingOneToOne,
      alt: "Seminar in progress with professionals around tables",
      notes: [
        { title: "Diagnose", copy: "Which roles, which failures, which managers are already teaching informally." },
        { title: "Design", copy: "Faculty, cases from your own operation, and assessment that is not a multiple-choice souvenir." },
        { title: "Transfer", copy: "Materials, trainers and a cadence the L&D team can run when we have left." },
      ],
    },
  },
  {
    id: "people-hr-technology",
    placement: "before",
    open: {
      layout: "dispatch",
      kicker: "People work as an operating problem",
      title: "A careers site is a reputation surface. An HRIS is a working day.",
      lead: "We treat both with the same discipline: who is the user, what decision are they trying to make, and what happens when a leaver still has access on a Thursday.",
      image: p.smallTeamTalk,
      alt: "HR and operations reviewing a people-systems brief",
      items: [
        { mark: "01", copy: "Name the user who pays the cost of a bad journey — candidate, manager, payroll, the person leaving." },
        { mark: "02", copy: "Strip the stack to what operations will actually maintain." },
        { mark: "03", copy: "Write the joiner and leaver path before the vendor statement of work." },
      ],
    },
    close: {
      layout: "table",
      kicker: "Strategic decision points",
      title: "Choices that should be made before a licence is signed.",
      lead: "Most people-technology waste is a decision delayed until it becomes an expensive default.",
      image: p.analytics,
      alt: "People data reviewed as an operating record, not a dashboard souvenir",
      questions: [
        { q: "Who owns the people record after go-live?", why: "An orphaned HRIS is worse than a spreadsheet. We will not configure what nobody will tend." },
        { q: "What must integrate, and what must not?", why: "Every integration is a marriage. We keep the list short enough to survive a person leaving." },
        { q: "What is the fallback when the system is down?", why: "If there is no analogue path for pay or access, you have designed an outage into the business." },
      ],
    },
  },
  {
    id: "solutions",
    placement: "interleave",
    open: {
      layout: "inhabited",
      kicker: "A map of the firm",
      title: "Solutions are how clients buy. Practices are how we deliver.",
      lead: "Use this page as a briefing tool: find the problem, then the practice that owns it. A named consultant will take it from there.",
      image: p.teamCollaboration,
      alt: "Cross-practice team reviewing a client problem",
      observations: [
        { mark: "01", title: "People problems", copy: "Search, hiring, leadership, payroll, visas — the human system of the enterprise." },
        { mark: "02", title: "Place problems", copy: "Brokerage, assets, households — operating environments that look like property and run like organisations." },
        { mark: "03", title: "Change problems", copy: "Operating model, digital, brand, training programs — the work of making a new shape hold." },
      ],
    },
    close: {
      layout: "faces",
      kicker: "Next conversation",
      title: "Bring the problem, not a shopping list.",
      lead: "If you already know the module, we will still start with the outcome. If you do not, that is a normal first meeting.",
      scenes: [
        { image: p.portraitManSmiling, alt: "Consultant ready for a first meeting", caption: "Counsel", copy: "A first conversation that produces a written reading of the problem." },
        { image: p.handsTeam, alt: "Team aligning on a joint brief", caption: "Alignment", copy: "The right practice in the room — search, HR, real estate or household — not a generalist rotating through." },
        { image: p.contractSigning, alt: "Instruction being confirmed", caption: "Instruction", copy: "A scope, an owner, a date. Then the market or the operating work begins." },
      ],
    },
  },
  {
    id: "domestic-staffing",
    placement: "wrap",
    open: {
      layout: "pair",
      kicker: "Private residences, institutional method",
      title: "A household is a small organisation with a family in it.",
      left: {
        image: p.livingRoomLuxe,
        alt: "Private residence interior prepared for daily life",
        title: "The house",
        copy: "Estate managers, chefs, nannies, security and crew are appointed against the actual rhythm of the house — not a generic domestic CV.",
      },
      right: {
        image: p.portraitWomanWarm,
        alt: "Household professional in a considered portrait",
        title: "The people",
        copy: "We recruit with the same referencing discipline as a C-suite search. A household cannot absorb a miss the way a corporation can.",
      },
    },
    close: {
      layout: "good",
      kicker: "What good looks like",
      title: "Discretion you can feel in the driveway.",
      lead: "The right household team is invisible to guests and indispensable to principals. That is a hiring standard, not a personality type.",
      image: p.estateLawn,
      alt: "Private estate grounds at a quiet hour",
      standards: [
        { title: "Written standing orders", copy: "Who does what, who is on call, what happens when the principal travels. Implied duties produce implied conflict." },
        { title: "Off-list references", copy: "We speak to people not supplied by the candidate. Households are too small for a surprise." },
        { title: "A trial that is a trial", copy: "Paid, specified, and judged against the standing orders — not a vague ‘see how they fit’." },
        { title: "A named consultant", copy: "One person the family office can call at an inconvenient hour." },
      ],
    },
  },
  {
    id: "real-estate",
    placement: "open",
    open: {
      layout: "room",
      kicker: "The market in focus",
      title: "A brokerage is a people business wearing a property costume.",
      lead: "Listings, leads and licences matter. The firm still lives or dies on who sits on the floor, who manages them, and whether the operating spine can survive a rainmaker leaving.",
      image: p.rePeopleHandshake,
      alt: "Property professionals in a working meeting",
      notes: [
        { title: "Talent", copy: "The desks that actually produce: sales, leasing, management, development advisory." },
        { title: "The floor", copy: "Lead distribution, commission rules and a manager who can see the funnel." },
        { title: "The asset view", copy: "Owners and investors need a different conversation — capital, not just keys." },
      ],
    },
    close: {
      layout: "pair",
      kicker: "People and architecture",
      title: "The photograph of the tower is not the business.",
      left: {
        image: p.reViewing,
        alt: "A considered viewing in a residential interior",
        title: "The human transaction",
        copy: "A viewing, a negotiation, a handover. We staff and train the people who make those hours feel inevitable rather than lucky.",
      },
      right: {
        image: s.aiTerrace,
        alt: "Luxury terrace briefing over a development model",
        title: "The asset",
        copy: "Development, investment and advisory work needs a different visual and a different consultant — the ones who can read a model and a market.",
      },
    },
  },
];

const allHuman: HumanBrief[] = [
  ...coreHumanBriefs,
  ...capabilityHumanBriefs,
  ...realEstateHumanBriefs,
  ...domesticHumanBriefs,
];

export function getHuman(id: string): HumanBrief | undefined {
  return allHuman.find((b) => b.id === id);
}

export function allHumanIds(): string[] {
  return allHuman.map((b) => b.id);
}
