import { photos } from "./photos";

export type FirmKind = "about" | "contact";

export type FirmCategory = {
  id: string;
  numeral: string;
  title: string;
  blurb: string;
  to: string;
  params?: Record<string, string>;
};

export type FirmMeasure = { value: string; label: string; note: string };
export type FirmRegisterItem = { title: string; body: string };

export type FirmBriefingData = {
  slug: string;
  label: string;
  category: string;
  desc: string;
  hub?: false;
  eyebrow: string;
  title: string;
  standfirst: string;
  image: string;
  imageAlt: string;
  thesisKicker: string;
  thesisTitle: string;
  thesisLeft: string;
  thesisRight: string;
  registerKicker: string;
  registerTitle: string;
  register: FirmRegisterItem[];
  plateKicker: string;
  plateTitle: string;
  plateBody: string;
  plateImage: string;
  plateAlt: string;
  measuresKicker: string;
  measuresTitle: string;
  measures: FirmMeasure[];
  essayKicker: string;
  essayTitle: string;
  essayBody: string;
  essayPoints: string[];
  closeTitle: string;
  closeBody: string;
  closeCta: string;
  closeTo: string;
  closeParams?: Record<string, string>;
  form?: boolean;
};

export type FirmHub = {
  slug: string;
  label: string;
  category: string;
  desc: string;
  hub: true;
};

export type FirmPage = FirmBriefingData | FirmHub;

export function isBriefing(page: FirmPage): page is FirmBriefingData {
  return page.hub !== true;
}

export const aboutCategories: FirmCategory[] = [
  {
    id: "firm",
    numeral: "01",
    title: "Our Firm",
    blurb: "The house, the story and the method behind every appointment we will still defend.",
    to: "/about",
  },
  {
    id: "leadership",
    numeral: "02",
    title: "Leadership & Organisation",
    blurb: "Who judges the work, how the firm is held, and the rooms in which decisions sit.",
    to: "/about/$slug",
    params: { slug: "leadership" },
  },
  {
    id: "expertise",
    numeral: "03",
    title: "Expertise & Intelligence",
    blurb: "Capabilities, industries and the research that precedes a shortlist — not a brochure.",
    to: "/about/$slug",
    params: { slug: "our-capabilities" },
  },
  {
    id: "impact",
    numeral: "04",
    title: "Our Impact",
    blurb:
      "What remains after the appointment: clients, partners, the market, and the people who join us.",
    to: "/about/$slug",
    params: { slug: "client-impact" },
  },
];

export const contactCategories: FirmCategory[] = [
  {
    id: "connect",
    numeral: "01",
    title: "Connect With Us",
    blurb: "Choose the correspondence desk. A named consultant answers within one business day.",
    to: "/contact",
  },
  {
    id: "offices",
    numeral: "02",
    title: "Our Offices",
    blurb:
      "Dubai at the centre, London beside it, and the international rooms the work actually uses.",
    to: "/contact/$slug",
    params: { slug: "dubai" },
  },
  {
    id: "conversation",
    numeral: "03",
    title: "Start a Conversation",
    blurb: "Hire, search, advise or partner — each mandate begins with a brief, not a form letter.",
    to: "/contact/$slug",
    params: { slug: "hire-talent" },
  },
  {
    id: "support",
    numeral: "04",
    title: "Client & Candidate Support",
    blurb:
      "The desks that keep an appointment honest after the handshake — CV, consultation, questions.",
    to: "/contact/$slug",
    params: { slug: "candidate-enquiries" },
  },
];

function briefing(page: FirmBriefingData): FirmBriefingData {
  return page;
}

export const aboutPages: FirmPage[] = [
  {
    slug: "about-us",
    label: "About Us",
    category: "firm",
    desc: "The house and how it is judged",
    hub: true,
  },
  briefing({
    slug: "our-story",
    label: "Our Story",
    category: "firm",
    desc: "How the firm was built, and why",
    eyebrow: "Our Firm · 01",
    title: "The firm was built to refuse a careless shortlist.",
    standfirst:
      "H-Hunters began in Dubai as a recruitment house that would not forward a name it could not defend. The story is not a founding myth. It is the sequence of rooms, markets and refusals that still govern how we work.",
    image: photos.londonWestminster,
    imageAlt: "Westminster — the institutional standard the house is judged against",
    thesisKicker: "Origin",
    thesisTitle: "A professional-services house, not a database with a brand.",
    thesisLeft:
      "The first mandates were hospitality and private households — rooms in which a wrong appointment is felt immediately, and cannot be hidden behind a process slide. That pressure taught the firm to write a brief, take evidence, and decline work it could not finish well. The same discipline now sits across executive search, consultancy, real estate talent and domestic staffing.",
    thesisRight:
      "Growth did not change the unit of work. A consultant still owns the conversation from the first call to day one hundred. We opened adjacent practices because clients asked us to stay in the room after the hire — structure, compliance, brand, the floor. The story is a widening of responsibility, not a change of character.",
    registerKicker: "Chapters",
    registerTitle: "What the history still requires of us",
    register: [
      {
        title: "A written brief",
        body: "Every search begins as a document someone will still recognise in six months — not a forwarded job advertisement.",
      },
      {
        title: "Evidence before charm",
        body: "Track record is taken off-list and on the work itself. Presentation is never accepted as proof.",
      },
      {
        title: "The right to decline",
        body: "The firm’s earliest discipline remains: if we cannot staff it properly, we say so before the clock starts.",
      },
      {
        title: "One owner",
        body: "A named consultant carries the mandate. Handoffs are briefed, not abandoned.",
      },
      {
        title: "The work after the hire",
        body: "Onboarding, guarantee and the first hundred days are part of the story — not an afterthought.",
      },
    ],
    plateKicker: "The room",
    plateTitle: "Dubai as headquarters, not as a backdrop.",
    plateBody:
      "The firm is headquartered where the mandates actually sit: Port Saeed, Dubai, with the GCC as the first theatre and London and the wider international market as working rooms. The city is not a logo. It is the jurisdiction, the clock and the standard.",
    plateImage: photos.heroSkyline,
    plateAlt: "Dubai skyline — the firm’s headquarters city",
    measuresKicker: "The house in figures",
    measuresTitle: "What the story has become",
    measures: [
      { value: "Dubai", label: "Headquarters", note: "Port Saeed. The principal desk." },
      { value: "4", label: "Practices", note: "Recruitment, consultancy, real estate, domestic." },
      { value: "GCC+", label: "Theatre", note: "UAE, KSA, Qatar, and international search." },
      { value: "100", label: "Day mark", note: "The appointment is judged after it starts." },
    ],
    essayKicker: "Continuity",
    essayTitle: "We do not reinvent the firm every season.",
    essayBody:
      "Clients return because the method is stable. New sectors, new offices and new products are added only when they can be staffed with the same standard of evidence. The story is a constraint: it tells us what we will not become.",
    essayPoints: [
      "Hospitality and households remain a proving ground — they punish vagueness.",
      "Consultancy exists because a hire without a system is an expensive gesture.",
      "Real estate is treated as an operating business, not a listing desk.",
      "International work is ethical sourcing, not a volume channel.",
    ],
    closeTitle: "Read the rest of the house.",
    closeBody: "Purpose, values and the approach that still governs a shortlist.",
    closeCta: "Our purpose",
    closeTo: "/about/$slug",
    closeParams: { slug: "our-purpose" },
  }),
  briefing({
    slug: "our-purpose",
    label: "Our Purpose",
    category: "firm",
    desc: "Why the firm exists",
    eyebrow: "Our Firm · 02",
    title: "Put a name on the table that someone will still defend.",
    standfirst:
      "Purpose, here, is not a wall sentence. It is the test applied to every brief: will this appointment still be defensible when the first difficult quarter arrives? If we cannot answer that, we do not begin.",
    image: photos.boardChairs,
    imageAlt: "An empty board table prepared for a decision",
    thesisKicker: "Purpose",
    thesisTitle: "The firm exists to reduce the cost of being wrong.",
    thesisLeft:
      "A careless hire is not a line on a dashboard. It is a team that loses a year, a household that loses its calm, a floor that misses a launch. We exist to make that less likely — by writing the brief honestly, taking evidence that would survive a partner’s question, and staying in the room after the offer is signed.",
    thesisRight:
      "That purpose travels across practices. Recruitment, consultancy, real estate talent and domestic staffing are different products. They are the same obligation: do not put a name forward that we would be unwilling to discuss in twelve months. Revenue that requires us to forget that sentence is not taken.",
    registerKicker: "Tests",
    registerTitle: "How purpose is applied to a live brief",
    register: [
      {
        title: "The cost of error",
        body: "We ask what happens if this appointment fails — commercially, culturally, and in the room that has to live with it.",
      },
      {
        title: "Who can close",
        body: "A purpose-led search needs an owner on the client side. If nobody can decide, we wait.",
      },
      {
        title: "What ‘good’ looks like",
        body: "The brief names the work, not the adjectives. Seniority is a duty, not a title.",
      },
      {
        title: "The evidence we will accept",
        body: "Off-list referencing, work samples, and the questions a polished CV cannot answer.",
      },
      {
        title: "The exit we will take",
        body: "If the market cannot supply the brief, we say so. Purpose includes the right to stop.",
      },
    ],
    plateKicker: "In practice",
    plateTitle: "Purpose is visible in what we decline.",
    plateBody:
      "The firm’s reputation is made as much by the mandates we return as by the ones we close. A purpose that never costs a fee is a slogan. Ours has a price, and we pay it in public — with the client in the room.",
    plateImage: photos.execConversation,
    plateAlt: "A confidential conversation at the table",
    measuresKicker: "The obligation",
    measuresTitle: "What we hold ourselves to",
    measures: [
      { value: "1", label: "Owner", note: "A named consultant on every mandate." },
      { value: "Day 100", label: "Judgement", note: "The hire is reviewed after it starts." },
      { value: "Written", label: "Brief", note: "Nothing proceeds on a verbal sketch." },
      { value: "Decline", label: "Right", note: "Used when the work cannot be done well." },
    ],
    essayKicker: "Why this holds",
    essayTitle: "Purpose without method is decoration.",
    essayBody:
      "We do not separate the sentence from the operating system. Assessment, referencing, onboarding and the guarantee are how purpose becomes a practice. Clients who want speed without evidence are asking us to abandon the reason we exist.",
    essayPoints: [
      "The brief is a contract with the future, not a marketing paragraph.",
      "Candidates are represented as honestly as clients — or not at all.",
      "Consultancy exists to make the appointment survivable.",
      "Discretion is a duty to both sides of the table.",
    ],
    closeTitle: "See the values that keep purpose honest.",
    closeBody: "Discretion, precision, integrity and the craft of a shortlist.",
    closeCta: "Our values",
    closeTo: "/about/$slug",
    closeParams: { slug: "our-values" },
  }),
  briefing({
    slug: "our-values",
    label: "Our Values",
    category: "firm",
    desc: "The standards we will not trade",
    eyebrow: "Our Firm · 03",
    title: "Values are the refusals we will still make under pressure.",
    standfirst:
      "We do not publish values as a set of nouns for a careers page. Each one is a constraint on a live search: what we will not trade when the client is impatient, the candidate is polished, or the fee is large.",
    image: photos.lawLibrary,
    imageAlt: "A European institutional library — standards kept in writing",
    thesisKicker: "Standards",
    thesisTitle: "Six constraints. No seasonal rewrite.",
    thesisLeft:
      "Discretion, precision, integrity, craftsmanship, partnership, and a global perspective with regional depth. They sound familiar because professional services has worn them thin. We keep them because they still decide the work: what is written down, what is said in the room, and what is returned unspent.",
    thesisRight:
      "A value that cannot survive a rushed close is not a value. The test is operational. Can a consultant cite it when declining a candidate the client already likes? Can a partner cite it when a mandate should not have been taken? If the answer is no, it does not belong on this page.",
    registerKicker: "The six",
    registerTitle: "How each value governs a mandate",
    register: [
      {
        title: "Discretion",
        body: "Confidentiality is the foundation — boardroom mandates and private households alike. Nothing is traded for visibility.",
      },
      {
        title: "Precision",
        body: "We match on verified skill, cultural fit and long-term intent. A polished CV is a starting document, not a conclusion.",
      },
      {
        title: "Integrity",
        body: "We represent both sides honestly, including the moment that means declining a mandate we cannot fulfil well.",
      },
      {
        title: "Craftsmanship",
        body: "Recruitment is a craft. Structured process, not volume, is how a placement is made to last.",
      },
      {
        title: "Partnership",
        body: "Success is measured in relationships that survive the first difficult quarter — not in a single transaction.",
      },
    ],
    plateKicker: "The sixth",
    plateTitle: "Global reach, regional depth — held together.",
    plateBody:
      "International sourcing is useless without someone who knows the licence, the calendar and the room. We combine a wide market with on-the-ground knowledge of the GCC. The value is the combination, not the mileage.",
    plateImage: photos.networkGlobe,
    plateAlt: "A working view of international reach",
    measuresKicker: "Held in the work",
    measuresTitle: "Where values are visible",
    measures: [
      { value: "Off-list", label: "Evidence", note: "Referencing beyond the names supplied." },
      { value: "Named", label: "Consultant", note: "No anonymous bench on a live search." },
      { value: "Written", label: "Advice", note: "Recommendations someone can still read." },
      { value: "Quiet", label: "Households", note: "Private residences, institutional method." },
    ],
    essayKicker: "Enforcement",
    essayTitle: "Values that cannot be audited are branding.",
    essayBody:
      "Partners review live mandates against these constraints. If a search has drifted into volume, charm or haste, it is pulled back or returned. The values page is not a culture poster. It is the checklist behind a decline.",
    essayPoints: [
      "A candidate is never sold past the evidence.",
      "A client is never promised a market we have not tested.",
      "A household is never staffed as if it were a hotel rota.",
      "A fee is never a reason to forget the brief.",
    ],
    closeTitle: "See how the values become a method.",
    closeBody: "The approach — from written brief to day one hundred.",
    closeCta: "Our approach",
    closeTo: "/about/$slug",
    closeParams: { slug: "our-approach" },
  }),
  briefing({
    slug: "our-approach",
    label: "Our Approach",
    category: "firm",
    desc: "From brief to day 100",
    eyebrow: "Our Firm · 04",
    title: "A method that can be inspected, not performed.",
    standfirst:
      "The approach is the same across practices: write the brief, take the market properly, assess against the work, and stay through the first hundred days. Speed is a by-product of clarity. It is never the product.",
    image: photos.strategySession,
    imageAlt: "A working session on a live brief",
    thesisKicker: "Method",
    thesisTitle: "Five movements. One owner.",
    thesisLeft:
      "We do not run a different ‘process’ for every product name. Search, volume, interim, domestic and advisory all begin with a document and an owner. The movements change weight — a household search spends longer on discretion; a mobilisation spends longer on licence and arrival — but the spine does not change.",
    thesisRight:
      "Clients who want a black box are asking us to hide the work. We show the scorecard, the questions, the referencing plan and the risks. The approach is designed so a sceptical chair can audit it without a translation layer.",
    registerKicker: "The spine",
    registerTitle: "How a mandate actually moves",
    register: [
      {
        title: "Brief",
        body: "The work, the cost of being wrong, who can close, and the evidence we will accept — written, not sketched.",
      },
      {
        title: "Map",
        body: "Named markets and off-list routes. Job boards are a last channel, never the method.",
      },
      {
        title: "Assess",
        body: "Structured interviews, work evidence and referencing that would survive a partner’s question.",
      },
      {
        title: "Appoint",
        body: "Offer, sponsorship and the first-week design. The close is an operating event, not a handshake.",
      },
      {
        title: "Hold",
        body: "Day 100 is a scheduled judgement. Guarantees are the commercial expression of this step.",
      },
    ],
    plateKicker: "Inspection",
    plateTitle: "If it cannot be shown, it is not our approach.",
    plateBody:
      "Scorecards, interview notes and the referencing plan are part of the delivery, not internal folklore. A client who cannot see the method cannot govern the risk. We would rather lose a hurried mandate than perform one.",
    plateImage: photos.planningBoard,
    plateAlt: "A working board used to hold a live mandate",
    measuresKicker: "Cadence",
    measuresTitle: "The marks we keep",
    measures: [
      { value: "T+1", label: "Response", note: "A consultant answers within a business day." },
      { value: "Written", label: "Brief", note: "No search opens on a paragraph in a chat." },
      { value: "Off-list", label: "Evidence", note: "Referencing beyond the supplied names." },
      { value: "100", label: "Days", note: "The appointment is reviewed in the work." },
    ],
    essayKicker: "Why this is slow enough",
    essayTitle: "Haste is how a shortlist becomes a guess.",
    essayBody:
      "The approach looks deliberate because the cost of a wrong name is larger than a week. We compress time by removing theatre — fewer unprepared interviews, fewer forwarded CVs, fewer ‘chemistry’ meetings that decide nothing. What remains is the work.",
    essayPoints: [
      "A mobilisation still writes a brief. Scale is not an excuse for vagueness.",
      "A household search is slower on discretion, not weaker on evidence.",
      "Consultancy uses the same owner model: advice with a date and a name.",
      "Real estate talent is assessed on the floor, not on the listing photograph.",
    ],
    closeTitle: "Meet the people who apply the method.",
    closeBody: "Leadership, judgement and the rooms in which the firm is held.",
    closeCta: "Leadership",
    closeTo: "/about/$slug",
    closeParams: { slug: "leadership" },
  }),
  briefing({
    slug: "leadership",
    label: "Leadership",
    category: "leadership",
    desc: "Who judges the work",
    eyebrow: "Leadership · 01",
    title: "Judgement sits with people who still take a brief.",
    standfirst:
      "Leadership at H-Hunters is not a gallery of titles. It is the small group that still reads a difficult mandate, still declines one, and still sits with a client when the first quarter is harder than the offer letter suggested.",
    image: photos.execBoardroomSenior,
    imageAlt: "A senior working room prepared for judgement",
    thesisKicker: "Judgement",
    thesisTitle: "Partners who have not left the work.",
    thesisLeft:
      "The firm is led by people who can still write a scorecard and still take a referencing call. That is not romance. It is how standards survive growth. When leadership becomes a communications function, shortlists become theatre. We keep the two in the same room.",
    thesisRight:
      "Leadership reviews the mandates that sit on the edge: a market that cannot supply the brief, a client who wants speed without evidence, a household that needs more discretion than a process slide allows. Those conversations are the job. Everything else is administration.",
    registerKicker: "Duties",
    registerTitle: "What leadership is for",
    register: [
      {
        title: "The decline",
        body: "A partner will still say no — to a mandate, a candidate, or a fee that requires us to forget the brief.",
      },
      {
        title: "The difficult close",
        body: "When an appointment is politically expensive, leadership stays in the conversation.",
      },
      {
        title: "The standard",
        body: "Scorecards, referencing plans and day-100 reviews are inspected, not assumed.",
      },
      {
        title: "The rooms",
        body: "Board, household, floor and ministry — leadership knows which room it is in.",
      },
      {
        title: "The succession of the craft",
        body: "Consultants are taught the method, not a script. Leadership is how that teaching is held.",
      },
    ],
    plateKicker: "The table",
    plateTitle: "A leadership that can still be interrupted by a live search.",
    plateBody:
      "If a partner cannot be reached on a mandate that is about to go wrong, the firm has already failed its own definition of leadership. Accessibility is not a slogan. It is a diary that still has space for the work.",
    plateImage: photos.civicBuilding,
    plateAlt: "Leadership in a working conversation",
    measuresKicker: "How it is held",
    measuresTitle: "The marks of the leadership desk",
    measures: [
      { value: "Live", label: "Mandates", note: "Partners still sit on edge cases." },
      { value: "Named", label: "Owners", note: "No leadership by committee on a search." },
      { value: "Written", label: "Decisions", note: "Declines and exceptions are recorded." },
      { value: "Day 100", label: "Review", note: "Leadership reads what happened after the hire." },
    ],
    essayKicker: "Accountability",
    essayTitle: "Leadership is the last signature on a shortlist.",
    essayBody:
      "When a name is put on the table, it is because someone in this firm will still discuss it. That is the difference between a house and a forwarding service. Leadership exists to keep that signature expensive.",
    essayPoints: [
      "A partner can explain every live retained search in a single sitting.",
      "Exceptions to the method are rare, written and time-bound.",
      "New practices open only when leadership can staff the standard.",
      "Public claims are limited to work we can show.",
    ],
    closeTitle: "See the people who carry the work.",
    closeBody: "Consultants, researchers and the craft behind a shortlist.",
    closeCta: "Our people",
    closeTo: "/about/$slug",
    closeParams: { slug: "our-people" },
  }),
  briefing({
    slug: "our-people",
    label: "Our People",
    category: "leadership",
    desc: "The craft behind a shortlist",
    eyebrow: "Leadership · 02",
    title: "The firm is the people who will still put a name on the table.",
    standfirst:
      "Researchers, consultants and coordinators — not a bench of anonymous ‘resources’. Each person who touches a mandate can explain the brief, the evidence and the risk. That is the hiring standard we apply to ourselves.",
    image: photos.europeanEmptyBoard,
    imageAlt: "A European boardroom — the people who will still put a name on the table",
    thesisKicker: "Craft",
    thesisTitle: "We recruit ourselves the way we recruit for clients.",
    thesisLeft:
      "A consultant who cannot write a brief cannot run one. A researcher who cannot take a referencing call cannot map a market. We hire for judgement under time, for discretion, and for the willingness to be boring about evidence. Charm is plentiful. Craft is not.",
    thesisRight:
      "The people page is not a mosaic of headshots. It is a statement of how work is divided: research that is not decorative, consulting that is not a slide, coordination that is not an afterthought. Clients meet the person who will still be there on day one hundred.",
    registerKicker: "Roles",
    registerTitle: "How the work is actually held",
    register: [
      {
        title: "Consultants",
        body: "Own the brief, the client conversation and the close. They do not vanish after the offer.",
      },
      {
        title: "Researchers",
        body: "Build named maps and off-list routes. They are judged on evidence, not on the length of a longlist.",
      },
      {
        title: "Coordinators",
        body: "Hold visas, diaries, arrivals and the unglamorous machinery that makes an appointment real.",
      },
      {
        title: "Practice leads",
        body: "Hospitality, households, real estate, corporate — each has someone who still knows the room.",
      },
      {
        title: "Partners",
        body: "Take the edge cases, the declines, and the conversations that cannot be delegated.",
      },
    ],
    plateKicker: "How we hire us",
    plateTitle: "The same scorecard we sell.",
    plateBody:
      "We do not ask clients to accept a standard we will not apply internally. People join H-Hunters through a written brief, structured assessment and referencing. If that feels slow, it is because a careless colleague is as expensive as a careless placement.",
    plateImage: photos.meetingGlass,
    plateAlt: "A small working conversation",
    measuresKicker: "The bench",
    measuresTitle: "What we will not pretend",
    measures: [
      { value: "Named", label: "Contact", note: "You will know who owns your mandate." },
      { value: "One", label: "Owner", note: "Handoffs are briefed, not silent." },
      { value: "Craft", label: "Test", note: "Writing and judgement before theatre." },
      { value: "Stay", label: "Duty", note: "The people you meet remain in the work." },
    ],
    essayKicker: "Culture",
    essayTitle: "A quiet firm is not an empty one.",
    essayBody:
      "We do not perform energy. The culture is the quality of the notes, the honesty of a decline, and the calm of a household search that never becomes a story. People who need a stage find a different house.",
    essayPoints: [
      "Discretion is trained, not hoped for.",
      "Researchers present to clients — they are not a back office.",
      "Consultants are measured on appointments that last, not on CVs sent.",
      "New joiners learn the method before they learn the market slogans.",
    ],
    closeTitle: "See how the firm sits in the world.",
    closeBody: "Dubai, London and the rooms the work actually uses.",
    closeCta: "Global network",
    closeTo: "/about/$slug",
    closeParams: { slug: "global-network" },
  }),
  briefing({
    slug: "global-network",
    label: "Global Network",
    category: "leadership",
    desc: "Where the work actually sits",
    eyebrow: "Leadership · 03",
    title: "A network is only as serious as the room it can enter.",
    standfirst:
      "H-Hunters works from Dubai across the GCC, with London and the wider international market as working rooms — not flags on a map. The network is the set of licences, researchers and analogue relationships that can produce a name we will still defend.",
    image: photos.londonSkyline,
    imageAlt: "London on the skyline — the rooms the network can actually enter",
    thesisKicker: "Reach",
    thesisTitle: "Sourcing is a discipline. Geography is a tool.",
    thesisLeft:
      "We do not confuse a list of cities with a network. A market is open when we can take evidence in it, move a person through it ethically, and still own the appointment after arrival. That is a higher bar than a ‘global presence’ paragraph.",
    thesisRight:
      "The GCC remains the first theatre: UAE, Saudi Arabia, Qatar, and the corridors that connect them. London is the second desk for international search and for clients who sit between Europe and the Gulf. Further rooms open when a mandate requires them — not before.",
    registerKicker: "Rooms",
    registerTitle: "How the network is actually used",
    register: [
      {
        title: "Dubai headquarters",
        body: "The principal desk. Briefs are written here. Judgement sits here.",
      },
      {
        title: "GCC theatre",
        body: "On-the-ground knowledge of licence, calendar, Emiratisation and the rooms that decide.",
      },
      {
        title: "London desk",
        body: "International search, European candidates, and clients who need both clocks.",
      },
      {
        title: "Ethical corridors",
        body: "International recruitment is sponsored, documented and refused when it cannot be done cleanly.",
      },
      {
        title: "Partner rooms",
        body: "Counsel, auditors and local advisors — used as specialists, never as a disguise for our work.",
      },
    ],
    plateKicker: "The map",
    plateTitle: "We will not draw a world we cannot staff.",
    plateBody:
      "If a city appears in a conversation, it is because we can work it. Decorative maps are a professional-services habit we declined. Clients receive a market they can inspect, not a poster.",
    plateImage: photos.airportTravel,
    plateAlt: "International movement as part of the work",
    measuresKicker: "Theatre",
    measuresTitle: "Where the firm is present",
    measures: [
      { value: "DXB", label: "Headquarters", note: "Port Saeed. The owning desk." },
      { value: "LON", label: "International", note: "The second clock on retained search." },
      { value: "GCC", label: "First theatre", note: "UAE, KSA, Qatar and the connecting work." },
      { value: "Ethical", label: "Sourcing", note: "Every route into the Gulf can be explained." },
    ],
    essayKicker: "Governance of reach",
    essayTitle: "Distance is not an excuse for a weaker shortlist.",
    essayBody:
      "An international name is held to the same evidence as a local one. Referencing, sponsorship and the first hundred days do not become optional because the flight is longer. The network exists to raise the standard, not to dilute it.",
    essayPoints: [
      "A researcher in another city still writes to the same scorecard.",
      "Visa and arrival are part of the search, not a surprise at the end.",
      "Time zones are managed; ownership is not split into nobody.",
      "If we cannot visit the work, we say so before we take the fee.",
    ],
    closeTitle: "See how the house is held.",
    closeBody: "Governance — the rules that keep a growing firm honest.",
    closeCta: "Governance",
    closeTo: "/about/$slug",
    closeParams: { slug: "governance" },
  }),
  briefing({
    slug: "governance",
    label: "Governance",
    category: "leadership",
    desc: "How the firm is held",
    eyebrow: "Leadership · 04",
    title: "A firm that cannot govern itself cannot govern a shortlist.",
    standfirst:
      "Governance is the unglamorous machinery: who may accept a mandate, who may put a name on the table, how conflicts are recorded, and what happens when a search has drifted. Clients never see all of it. They feel it when the work stays clean.",
    image: photos.documentsDesk,
    imageAlt: "The documents that hold a professional-services house",
    thesisKicker: "Control",
    thesisTitle: "Rules that are used, not framed.",
    thesisLeft:
      "Acceptance of a retained search is a partner decision when the brief is political, the market is thin, or the household requires a higher duty of care. Conflicts of interest are written down. Candidate data is handled as if it will be read in a courtroom. That is not paranoia. It is the price of discretion.",
    thesisRight:
      "We do not hide behind a quality policy. Governance is a set of named owners: who signs a guarantee, who approves an exception, who reviews day one hundred. If those names are unclear, the firm is already improvising. Improvisation is how reputations end.",
    registerKicker: "Controls",
    registerTitle: "What is actually governed",
    register: [
      {
        title: "Mandate acceptance",
        body: "Edge-case briefs are accepted by a partner, not by a target. Some work is returned.",
      },
      {
        title: "Conflicts",
        body: "Competing clients, prior candidates, and household sensitivities are recorded before work starts.",
      },
      {
        title: "Evidence",
        body: "A name does not leave the building without the referencing plan the scorecard promised.",
      },
      {
        title: "Data",
        body: "CVs, notes and household details are treated as confidential assets, not as a marketing list.",
      },
      {
        title: "Exceptions",
        body: "Any departure from the method is written, time-bound and owned. Informal exceptions are forbidden.",
      },
    ],
    plateKicker: "Audit",
    plateTitle: "We would rather be inspectable than impressive.",
    plateBody:
      "A chair, a family office or a ministry that asks how we work will be shown the method. Governance that cannot survive a question is theatre. Ours is designed to be walked through without a translator.",
    plateImage: photos.hrPaperwork,
    plateAlt: "The paperwork of a governed search",
    measuresKicker: "The hold",
    measuresTitle: "How control is expressed",
    measures: [
      { value: "Partner", label: "Edge cases", note: "Acceptance is not a sales decision." },
      { value: "Written", label: "Conflicts", note: "Recorded before the clock starts." },
      { value: "Named", label: "Exceptions", note: "No silent departures from method." },
      { value: "Closed", label: "Files", note: "Discretion has an owner and a lock." },
    ],
    essayKicker: "Why this exists",
    essayTitle: "Growth without governance is a louder version of the same risk.",
    essayBody:
      "The firm will not add offices, products or headcount faster than it can hold the standard. Governance is the brake. Clients who have watched a search firm become a volume shop will recognise why we keep it on.",
    essayPoints: [
      "Guarantees are commercial governance — they price our own error.",
      "Household work has a higher duty of care, written as such.",
      "International corridors are refused when they cannot be explained.",
      "Marketing claims are limited to work we can show a sceptical reader.",
    ],
    closeTitle: "Meet the counsel that sits beside the firm.",
    closeBody: "The advisory board — judgement from outside the fee.",
    closeCta: "Advisory board",
    closeTo: "/about/$slug",
    closeParams: { slug: "advisory-board" },
  }),
  briefing({
    slug: "advisory-board",
    label: "Advisory Board",
    category: "leadership",
    desc: "Judgement from outside the fee",
    eyebrow: "Leadership · 05",
    title: "Counsel that does not live on the fee.",
    standfirst:
      "An advisory board exists so the firm can be argued with by people who are not paid to agree. Hospitality, capital, households and public life — the rooms that teach us what a careless appointment actually costs.",
    image: photos.boardroom,
    imageAlt: "A boardroom used for counsel, not performance",
    thesisKicker: "Counsel",
    thesisTitle: "We invite the questions we would rather not write ourselves.",
    thesisLeft:
      "Advisors are not a decorative masthead. They are asked to pressure-test a new practice, a market we do not yet know well, and the moments when a fee is tempting us to forget the brief. If an advisor only praises, they are in the wrong room.",
    thesisRight:
      "The board does not run searches. It keeps the house honest about what it does not know. That distinction matters. Clients deserve a firm that can still hear an external no — especially when the internal answer has become too smooth.",
    registerKicker: "Remit",
    registerTitle: "What the advisory board is for",
    register: [
      {
        title: "Market challenge",
        body: "When we enter a sector or a city, advisors ask what we have not yet earned the right to claim.",
      },
      {
        title: "Duty of care",
        body: "Households, minors, and politically exposed rooms receive a higher external test.",
      },
      {
        title: "Reputation",
        body: "Public claims, thought leadership and the line between intelligence and advertising.",
      },
      {
        title: "Succession of craft",
        body: "Whether the next generation of consultants is being taught the method or a script.",
      },
      {
        title: "The difficult no",
        body: "Advisors are free to tell us a mandate should not have been taken.",
      },
    ],
    plateKicker: "Independence",
    plateTitle: "Advice that can still embarrass us.",
    plateBody:
      "If counsel cannot cost us a comfortable opinion, it is not counsel. The advisory board is structured so that a dissenting view can be recorded. We would rather write the dissent down than discover it in a failed appointment.",
    plateImage: photos.meetingGlass,
    plateAlt: "A glass room prepared for counsel",
    measuresKicker: "The board",
    measuresTitle: "How counsel is held",
    measures: [
      { value: "Outside", label: "Fee", note: "Advisors are not paid to close a search." },
      { value: "Written", label: "Challenge", note: "Dissent is recorded, not smoothed." },
      { value: "Rooms", label: "Coverage", note: "Hospitality, capital, households, public life." },
      { value: "No ops", label: "Line", note: "They do not run mandates. They test the house." },
    ],
    essayKicker: "Use",
    essayTitle: "An advisory board is a luxury unless it is used.",
    essayBody:
      "We convene it on the decisions that will still matter in three years: a new office, a new product, a public position, a sector we might be flattering ourselves about. Routine work does not need a board. Vanity does not get one.",
    essayPoints: [
      "Advisors see the method, not a summarised brochure.",
      "Conflicts are as tightly held as client conflicts.",
      "No advisor is used as a implied endorsement of a live search.",
      "The firm remains responsible for every name on the table.",
    ],
    closeTitle: "See the expertise the board is asked to test.",
    closeBody: "Capabilities — the work we will actually take.",
    closeCta: "Our capabilities",
    closeTo: "/about/$slug",
    closeParams: { slug: "our-capabilities" },
  }),
  briefing({
    slug: "our-capabilities",
    label: "Our Capabilities",
    category: "expertise",
    desc: "The work we will actually take",
    eyebrow: "Expertise · 01",
    title: "Capabilities are the work we will still sign.",
    standfirst:
      "A capability, here, is not a menu item. It is a practice we can staff with an owner, a method and a day-100 review. If we cannot do that, it does not appear on this page — however fashionable the heading.",
    image: photos.consultancy,
    imageAlt: "Advisory work on a live operating question",
    thesisKicker: "Practices",
    thesisTitle: "Four houses. One standard of evidence.",
    thesisLeft:
      "Recruitment — retained search, permanent, contract, volume, international, RPO and interim. Consultancy — people systems, leadership, payroll, compliance and transformation. Real estate — the talent and advisory behind the asset. Domestic — private residences staffed with institutional method.",
    thesisRight:
      "Clients do not buy a taxonomy. They buy a named consultant who can move between these rooms without lowering the brief. The capability page exists so a sceptical reader can see what we will take — and what we will send back.",
    registerKicker: "The four",
    registerTitle: "What we will put a name on",
    register: [
      {
        title: "Search & selection",
        body: "Board, C-suite, permanent and contract — evidence, not a forwarded inbox.",
      },
      {
        title: "Scale & reach",
        body: "Volume, international, workforce planning, RPO and interim leadership that can start.",
      },
      {
        title: "People systems",
        body: "Structure, relations, payroll, visa, WPS, EOSB and the labour law that must hold.",
      },
      {
        title: "Transformation",
        body: "Management consultancy, digital, brand, training programs and the operating model after advice.",
      },
      {
        title: "Specialist rooms",
        body: "Hospitality, real estate talent, and private households — the proving grounds.",
      },
    ],
    plateKicker: "The line",
    plateTitle: "We will not list a capability we cannot staff on Monday.",
    plateBody:
      "A website can promise anything. A live search cannot. Capabilities are opened when a practice lead, a method and a guarantee can sit behind them. That is why this page is shorter than a generic consultancy index — and more expensive to keep honest.",
    plateImage: photos.strategyGlassBoard,
    plateAlt: "A capability being worked, not announced",
    measuresKicker: "Scope",
    measuresTitle: "The work, bounded",
    measures: [
      { value: "4", label: "Practices", note: "Recruitment, consultancy, property, households." },
      { value: "Owner", label: "Each", note: "A capability without an owner is a heading." },
      { value: "Method", label: "Shared", note: "Brief, map, assess, appoint, hold." },
      { value: "No", label: "Theatre", note: "If we cannot show it, we do not sell it." },
    ],
    essayKicker: "Use",
    essayTitle: "Capabilities are chosen to finish a problem, not to fill a grid.",
    essayBody:
      "A client may need a single retained search. Another may need a mobilisation, a structure, and a household team in the same quarter. We sequence the work. We do not throw the catalogue on the table and wait for a tick.",
    essayPoints: [
      "Recruitment remains the first language of the firm.",
      "Consultancy is taken when the hire will fail without a system.",
      "Real estate is talent and the business behind the listing.",
      "Domestic work is discreet, institutional, and never casual.",
    ],
    closeTitle: "See the industries those capabilities serve.",
    closeBody: "Industry expertise — written as intelligence, not a job-title list.",
    closeCta: "Industry expertise",
    closeTo: "/about/$slug",
    closeParams: { slug: "industry-expertise" },
  }),
  briefing({
    slug: "industry-expertise",
    label: "Industry Expertise",
    category: "expertise",
    desc: "Sectors we can actually work",
    eyebrow: "Expertise · 02",
    title: "An industry is a set of rooms, not a hashtag.",
    standfirst:
      "We work sectors we can enter: hospitality, property, construction, financial and professional services, consumer and technology, health, education, energy and the essential systems that cannot pause. If we cannot take evidence in the room, we do not claim the industry.",
    image: photos.cityAerial,
    imageAlt: "A working city — industries as they actually sit",
    thesisKicker: "Sectors",
    thesisTitle: "Depth is a function of the last twenty briefs, not the homepage.",
    thesisLeft:
      "Hospitality and private households taught the firm what a wrong appointment feels like. Property and construction taught it programme, licence and the site. Financial and professional services taught it discretion under transaction pressure. Those lessons travel. They are not interchangeable slogans.",
    thesisRight:
      "The sectors register is published as intelligence — what the industry is deciding, what talent it cannot fake, and what we will actually do. It is not a list of job titles waiting for a CV. Readers who want the full map should open the Sectors briefing.",
    registerKicker: "Theatres",
    registerTitle: "Where we will take a brief",
    register: [
      {
        title: "Built environment",
        body: "Property, construction, engineering, hotels and aviation — assets, sites and guest economies.",
      },
      {
        title: "Financial & professional",
        body: "Capital, risk, counsel and the firms that sit beside every major transaction.",
      },
      {
        title: "Consumer, technology & industry",
        body: "How goods, brands, data and industrial systems move — from the floor to the screen.",
      },
      {
        title: "Essential services",
        body: "Health, education, energy, transport, government and climate — systems that cannot pause.",
      },
      {
        title: "Private residences",
        body: "Households and family offices — institutional method, absolute discretion.",
      },
    ],
    plateKicker: "The test",
    plateTitle: "We will not staff an industry from a headline.",
    plateBody:
      "A new sector is opened the way a new office is opened: with a practice lead, a set of recent rooms, and the honesty to say what we do not yet know. Fashionable industries without that preparation are declined.",
    plateImage: photos.hotelLobby,
    plateAlt: "A hospitality room — one of the firm’s proving grounds",
    measuresKicker: "Coverage",
    measuresTitle: "How industry work is held",
    measures: [
      { value: "Briefed", label: "Sectors", note: "Published as intelligence, not a directory." },
      { value: "Lead", label: "Each theatre", note: "Someone who still knows the room." },
      { value: "Recent", label: "Evidence", note: "The last mandates, not a 2014 case study." },
      { value: "Open", label: "Register", note: "The Sectors mega menu is the map." },
    ],
    essayKicker: "How to read us",
    essayTitle: "Industry expertise is a claim we expect to be checked.",
    essayBody:
      "Ask for the last three rooms. Ask what we declined. Ask who owns the sector when the consultant is on leave. If those answers are vague, the expertise is a paragraph. Ours is designed to survive that conversation.",
    essayPoints: [
      "Hospitality remains a flagship proving ground.",
      "Property is recruited and advised as one system.",
      "Financial services is worked with transaction-grade discretion.",
      "Essential services are staffed as operations, not as campaigns.",
    ],
    closeTitle: "See the intelligence behind a sector claim.",
    closeBody: "Market intelligence — what the brief is actually deciding.",
    closeCta: "Market intelligence",
    closeTo: "/about/$slug",
    closeParams: { slug: "market-intelligence" },
  }),
  briefing({
    slug: "market-intelligence",
    label: "Market Intelligence",
    category: "expertise",
    desc: "What the brief is deciding",
    eyebrow: "Expertise · 03",
    title: "Intelligence is what a shortlist knows before it is written.",
    standfirst:
      "Compensation, licence, mobility, Emiratisation, seasonality, and the names that will not move — the facts that turn a brief from a wish into a plan. We do not sell a newsletter. We sell the intelligence that precedes a name.",
    image: photos.analytics,
    imageAlt: "Market evidence on a working desk",
    thesisKicker: "Facts",
    thesisTitle: "A map is not a mood.",
    thesisLeft:
      "Every retained search begins with what the market will actually supply. That includes the unpleasant facts: a title that does not exist in this city, a package that will not move the person you want, a visa path that will not clear before the opening. Intelligence is the decision to write those facts down early.",
    thesisRight:
      "We gather it from the work — off-list conversations, recent closes, the last mobilisation, the last household that failed because nobody asked about the calendar. It is not scraped. It is not a purchased list. It is the residue of mandates we still own.",
    registerKicker: "Inputs",
    registerTitle: "What intelligence is made of",
    register: [
      {
        title: "Compensation reality",
        body: "What actually moves a person in this city, this quarter — not a global survey average.",
      },
      {
        title: "Licence and quota",
        body: "MOHRE, free-zone and Nafis constraints that decide whether a name can start.",
      },
      {
        title: "Mobility",
        body: "Who will relocate, who will not, and the ethical corridors that can carry them.",
      },
      {
        title: "Seasonality",
        body: "Ramadan, summer, launch calendars, occupancy — the clocks that punish a naïve brief.",
      },
      {
        title: "The names that will not move",
        body: "A map that pretends everyone is available is a brochure. Ours includes the locked.",
      },
    ],
    plateKicker: "Use",
    plateTitle: "Intelligence changes the brief, or it was decoration.",
    plateBody:
      "If the facts do not alter the scorecard, the timeline or the package, we did not do the work. Clients receive the implication, not a pack of charts. The purpose of intelligence is a better decision, not a thicker appendix.",
    plateImage: photos.laptopReport,
    plateAlt: "A report used to change a brief",
    measuresKicker: "The product",
    measuresTitle: "What you actually receive",
    measures: [
      { value: "Written", label: "Implications", note: "What the facts do to the brief." },
      { value: "Named", label: "Markets", note: "People and rooms, not categories." },
      { value: "Dated", label: "Evidence", note: "This quarter, not a recycled deck." },
      { value: "Owned", label: "Advice", note: "A consultant will still defend the note." },
    ],
    essayKicker: "Limits",
    essayTitle: "We will not invent a market to keep a conversation pleasant.",
    essayBody:
      "Sometimes the intelligence is that the hire cannot be made on the terms proposed. That is a successful piece of work. It saves a year. Clients who want confirmation rather than intelligence should not open this page.",
    essayPoints: [
      "Talent maps are sold as maps, not as implied shortlists.",
      "Compensation advice is local and current, or it is withheld.",
      "Household intelligence includes discretion as a hard constraint.",
      "Public ‘insights’ never burn a live search.",
    ],
    closeTitle: "See how intelligence becomes a publication.",
    closeBody: "Research and insights — written for a sceptical reader.",
    closeCta: "Research & insights",
    closeTo: "/about/$slug",
    closeParams: { slug: "research-insights" },
  }),
  briefing({
    slug: "research-insights",
    label: "Research & Insights",
    category: "expertise",
    desc: "Notes a sceptical reader can use",
    eyebrow: "Expertise · 04",
    title: "Research is a note someone can still use in a meeting.",
    standfirst:
      "We publish the implications of the work — not a content calendar. If a piece cannot change how a chair, a family office or a GM decides, it does not leave the building. Insights are a by-product of mandates, not a substitute for them.",
    image: photos.writingNotes,
    imageAlt: "Research being written from the work",
    thesisKicker: "Publication",
    thesisTitle: "Fewer pieces. Higher duty.",
    thesisLeft:
      "The firm writes when the market has moved, when a licence has changed the brief, or when a pattern has appeared across enough rooms to be more than an anecdote. We do not write to stay visible. Visibility that costs discretion is a bad trade.",
    thesisRight:
      "Readers should expect named industries, dated evidence and a point of view that can be disagreed with. We will not flatten a finding into a listicle. The research page is a register of notes, not a magazine pretending to be a search firm.",
    registerKicker: "The standard",
    registerTitle: "What a piece must survive",
    register: [
      {
        title: "A decision",
        body: "The reader should know what they might do differently on Monday.",
      },
      {
        title: "A date",
        body: "If it is not current, it is an archive. We say so.",
      },
      {
        title: "A room",
        body: "Hospitality, property, a household, a ministry — the finding sits somewhere.",
      },
      {
        title: "A limit",
        body: "What the note does not know is written down. Certainty is a tell.",
      },
      {
        title: "Discretion",
        body: "No live search is burned for a paragraph. Clients can recognise themselves only if they choose to.",
      },
    ],
    plateKicker: "Form",
    plateTitle: "Briefings, not banners.",
    plateBody:
      "The site’s featured briefing, sector dossiers and this register are the same family: paper, photography, a point of view. We do not run a blog. We run a publication desk that is allowed to be quiet.",
    plateImage: photos.agencyDesk,
    plateAlt: "An editorial desk used for firm research",
    measuresKicker: "The desk",
    measuresTitle: "How research is held",
    measures: [
      { value: "Sparse", label: "Cadence", note: "Silence is preferable to filler." },
      { value: "Owned", label: "Byline", note: "A consultant will still discuss the note." },
      { value: "Dated", label: "Claim", note: "Old findings are labelled as such." },
      { value: "Quiet", label: "Sources", note: "Mandates are never the anecdote." },
    ],
    essayKicker: "Readers",
    essayTitle: "These notes are written for people who already have too much content.",
    essayBody:
      "If you want a weekly digest, this is the wrong house. If you want the implication of a market we have just worked, stay. The research desk is a service to the brief, and only then a public page.",
    essayPoints: [
      "Sector briefings carry the industry map.",
      "Capability pages carry the method.",
      "This register carries the argument.",
      "Contact carries the conversation that follows a note.",
    ],
    closeTitle: "See the public voice of the firm.",
    closeBody: "Thought leadership — the arguments we are willing to sign.",
    closeCta: "Thought leadership",
    closeTo: "/about/$slug",
    closeParams: { slug: "thought-leadership" },
  }),
  briefing({
    slug: "thought-leadership",
    label: "Thought Leadership",
    category: "expertise",
    desc: "Arguments we will still sign",
    eyebrow: "Expertise · 05",
    title: "A point of view is a liability. We take it anyway.",
    standfirst:
      "Thought leadership, if the phrase must be used, is an argument a partner will still make in a room that can punish them for it. We do not publish takes. We publish the sentences we are prepared to defend when a chair asks what we meant.",
    image: photos.libraryStacks,
    imageAlt: "A European library — arguments we will still sign",
    thesisKicker: "Argument",
    thesisTitle: "We would rather be precise than prolific.",
    thesisLeft:
      "The firm’s public voice is restrained because our private work is confidential. When we speak — on hospitality labour, on household staffing, on the difference between a listing business and an operating one — it is because the market is making a mistake we have just paid to watch.",
    thesisRight:
      "We will not perform certainty we do not have. A signed argument includes its limit. Readers who want a daily opinion will be disappointed. Readers who want a position they can test against their own board will find the register useful.",
    registerKicker: "Positions",
    registerTitle: "Arguments the firm is willing to keep",
    register: [
      {
        title: "A shortlist is a judgement",
        body: "Process protects it. Process does not replace it. Models help; someone still has to sign.",
      },
      {
        title: "Households are institutions",
        body: "Private residences deserve the same method as a board search — and more discretion.",
      },
      {
        title: "Property is an operating system",
        body: "Talent, floor, occupancy and launch are one problem. The listing is a surface.",
      },
      {
        title: "Speed without evidence is theatre",
        body: "A week saved at the cost of a year is not a service.",
      },
      {
        title: "Decline is a product",
        body: "Telling a client the hire cannot be made on these terms is part of the work.",
      },
    ],
    plateKicker: "Voice",
    plateTitle: "No neon. No borrowed certainty.",
    plateBody:
      "The visual and verbal standard of the firm is the same: burgundy, paper, photography, a sentence that can be read aloud. Thought leadership that needs a trend colour to land is not leadership. It is a campaign.",
    plateImage: photos.speakerStage,
    plateAlt: "A stage used sparingly",
    measuresKicker: "The voice",
    measuresTitle: "How public argument is governed",
    measures: [
      { value: "Signed", label: "Claim", note: "A partner will still discuss it." },
      { value: "Limited", label: "Scope", note: "What we do not know is included." },
      { value: "Quiet", label: "Cadence", note: "No calendar of empty positions." },
      { value: "Safe", label: "Clients", note: "Live work is never the example." },
    ],
    essayKicker: "Use",
    essayTitle: "Read us, then argue with us.",
    essayBody:
      "The point of a public position is a better private conversation. If a piece does not change the brief you were about to send, it failed. Contact the desk. Bring the disagreement. That is the use of thought leadership in a search firm.",
    essayPoints: [
      "We speak less than the market’s content machines.",
      "We do not comment on competitors’ live mandates.",
      "We do not turn a household into a case study.",
      "We will retract a position that the work has disproved.",
    ],
    closeTitle: "See what the arguments are for.",
    closeBody: "Client impact — what remains after the appointment.",
    closeCta: "Client impact",
    closeTo: "/about/$slug",
    closeParams: { slug: "client-impact" },
  }),
  briefing({
    slug: "client-impact",
    label: "Client Impact",
    category: "impact",
    desc: "What remains after the appointment",
    eyebrow: "Impact · 01",
    title: "Impact is the appointment that is still in the chair.",
    standfirst:
      "We do not measure ourselves in CVs sent. We measure the name that is still doing the work, the household that is still calm, the floor that still opened on the date. Impact is residual. It is inspected at day one hundred, not at the handshake.",
    image: photos.londonCanary,
    imageAlt: "Canary Wharf — residual impact judged in the work, not at the handshake",
    thesisKicker: "Residue",
    thesisTitle: "A placement is a beginning. Impact is what follows.",
    thesisLeft:
      "The firm’s commercial guarantee is the honest version of this page. If we did not believe the appointment could last, we would not price our own error. Impact stories that cannot survive a day-100 review are advertising. We do not publish those.",
    thesisRight:
      "Clients feel impact as fewer surprises: a visa that cleared, a team that did not lose a year, a GM who did not have to rebuild a kitchen, a family office that did not have to explain a departure. That is quieter than a trophy wall. It is the work.",
    registerKicker: "Marks",
    registerTitle: "How impact is actually judged",
    register: [
      {
        title: "Still in post",
        body: "The simplest measure. A name that has left is not an impact story.",
      },
      {
        title: "The work itself",
        body: "Did the floor, the book, the household or the function move as the brief required?",
      },
      {
        title: "The room’s verdict",
        body: "The people who have to live with the appointment — not the people who announced it.",
      },
      {
        title: "The second brief",
        body: "A client who returns is a harder metric than a testimonial paragraph.",
      },
      {
        title: "The decline that saved a year",
        body: "Impact includes the hire we refused to make on impossible terms.",
      },
    ],
    plateKicker: "Evidence",
    plateTitle: "We will not invent a case study from a handshake.",
    plateBody:
      "When we describe impact, we describe the brief, the constraint, the decision and the residue. Names are withheld unless a client asks to be named. Households are never turned into content. That is the standard.",
    plateImage: photos.lawLibrary,
    plateAlt: "A review of work after the appointment",
    measuresKicker: "The score",
    measuresTitle: "What we will cite",
    measures: [
      { value: "100", label: "Days", note: "The first formal judgement of impact." },
      { value: "Return", label: "Client", note: "The second brief is the harder proof." },
      { value: "Quiet", label: "Households", note: "Never a public case." },
      { value: "Owned", label: "Outcome", note: "A consultant still discusses the residue." },
    ],
    essayKicker: "Honesty",
    essayTitle: "Not every appointment is a triumph. We still own it.",
    essayBody:
      "Impact includes the searches that taught us a market was thinner than we hoped, and the hires that needed more onboarding than the brief admitted. A firm that only tells winning stories is not a partner. It is a brochure.",
    essayPoints: [
      "Guarantees are the commercial record of our error rate.",
      "Day-100 notes are written even when the news is mixed.",
      "Consultancy impact is a system that still runs, not a slide.",
      "Real estate impact is occupancy, launch and the team that held.",
    ],
    closeTitle: "See who we do the work with.",
    closeBody: "Partnerships — the rooms beside the firm.",
    closeCta: "Partnerships",
    closeTo: "/about/$slug",
    closeParams: { slug: "partnerships" },
  }),
  briefing({
    slug: "partnerships",
    label: "Partnerships",
    category: "impact",
    desc: "The rooms beside the firm",
    eyebrow: "Impact · 02",
    title: "A partner is someone whose standard we can survive.",
    standfirst:
      "Counsel, auditors, free-zone specialists, hospitality groups, family offices and the occasional peer firm — we work with people who will not ask us to lower a brief. A partnership that requires theatre is not taken.",
    image: photos.parisArchitecture,
    imageAlt: "European institutional architecture — partners who can survive the standard",
    thesisKicker: "Beside",
    thesisTitle: "We do not outsource judgement. We borrow specialised rooms.",
    thesisLeft:
      "H-Hunters remains the owner of every name it puts on the table. Partners are used for what they uniquely hold: a jurisdiction, a technical licence, a kitchen brigade we do not pretend to run, a capital conversation that is not our product. The client always knows who is responsible.",
    thesisRight:
      "We decline ‘ecosystems’ that are actually referral machines. If a partner needs us to send volume in exchange for volume, the conversation is over. Partnership is a duty of care shared, not a pipeline swapped.",
    registerKicker: "Kinds",
    registerTitle: "The partnerships we will hold",
    register: [
      {
        title: "Counsel and compliance",
        body: "Labour, immigration and the documents that must be true.",
      },
      {
        title: "Operating groups",
        body: "Hotels, developers and family offices that already know what a wrong hire costs.",
      },
      {
        title: "Specialist search",
        body: "Peer firms in rooms we do not staff — used rarely, named always.",
      },
      {
        title: "Knowledge",
        body: "Research and academic rooms that keep our public notes honest.",
      },
      {
        title: "None of the above",
        body: "A logo wall is not a partnership. We will not publish one.",
      },
    ],
    plateKicker: "Line",
    plateTitle: "The client never has to guess who owns the appointment.",
    plateBody:
      "If another house is in the work, it is introduced. If a specialist is in the work, their remit is written. Ambiguous partnerships are how a search becomes nobody’s. We do not allow that shape.",
    plateImage: photos.parisArchitecture,
    plateAlt: "A clear handover between responsible parties",
    measuresKicker: "The hold",
    measuresTitle: "How partners are governed",
    measures: [
      { value: "Named", label: "Remit", note: "Every partner has a written edge." },
      { value: "Ours", label: "Judgement", note: "The shortlist remains our signature." },
      { value: "Rare", label: "Peers", note: "No exchange of candidates for candidates." },
      { value: "Quiet", label: "Households", note: "No partner is briefed past necessity." },
    ],
    essayKicker: "Invitation",
    essayTitle: "If your standard can survive ours, write.",
    essayBody:
      "We are open to partnerships that make a brief more true — not more crowded. Bring a jurisdiction, a craft or a room we do not have. Do not bring a slide about synergy. The partnership enquiry desk exists for the former.",
    essayPoints: [
      "A partner can be declined after a first conversation.",
      "Exclusivity is rare and written.",
      "No partner uses the H-Hunters name without a live reason.",
      "Household partners are held to a higher silence.",
    ],
    closeTitle: "See the duty that sits beside the work.",
    closeBody: "Sustainability — how the firm intends to remain worth inheriting.",
    closeCta: "Sustainability",
    closeTo: "/about/$slug",
    closeParams: { slug: "sustainability" },
  }),
  briefing({
    slug: "sustainability",
    label: "Sustainability",
    category: "impact",
    desc: "How the firm remains worth inheriting",
    eyebrow: "Impact · 03",
    title: "Sustainability is whether the house will still be honest in ten years.",
    standfirst:
      "We use the word carefully. For a search firm, the first sustainability question is not a carbon footnote. It is whether the method can be inherited — whether the next consultant will still decline a careless brief, and whether the people we move are moved ethically.",
    image: photos.windFarm,
    imageAlt: "A long-horizon system — the standard we apply to the house",
    thesisKicker: "Horizon",
    thesisTitle: "A firm that burns people or corridors is not a going concern.",
    thesisLeft:
      "International recruitment that cannot explain its corridor is not a service. Household staffing that treats people as interchangeable is not a craft. We hold those lines because they are how a reputation compounds — or collapses. The rest of the sustainability conversation is real, and secondary to that duty.",
    thesisRight:
      "We reduce unnecessary travel, we do not print theatre, and we do not run a conference circuit for its own sake. We also will not publish a sustainability report that is longer than our actual controls. Clients may ask what we do. They will receive an operational answer, not a campaign.",
    registerKicker: "Duties",
    registerTitle: "What we will actually hold",
    register: [
      {
        title: "Ethical corridors",
        body: "International movement is documented, sponsored and refused when it cannot be clean.",
      },
      {
        title: "People as the product we do not own",
        body: "Candidates and household staff are represented, not extracted.",
      },
      {
        title: "A method that can be taught",
        body: "If the craft dies with a partner, the firm was never sustainable.",
      },
      {
        title: "Honest claims",
        body: "We will not buy a rating we have not earned in order to look contemporary.",
      },
      {
        title: "Restraint",
        body: "Fewer flights, fewer events, fewer pages of unearned virtue.",
      },
    ],
    plateKicker: "Proportion",
    plateTitle: "We will not out-shout operators who run real assets.",
    plateBody:
      "Energy, transport and industrial clients already live inside a harder sustainability conversation than a professional-services house. We do not lecture them. We staff the people who have to make those systems run — and we keep our own house proportionate.",
    plateImage: photos.solarField,
    plateAlt: "Infrastructure that must actually run",
    measuresKicker: "The hold",
    measuresTitle: "How the duty is expressed",
    measures: [
      { value: "Ethical", label: "Sourcing", note: "Corridors we can explain, or none." },
      { value: "Taught", label: "Method", note: "Craft that can be inherited." },
      { value: "Quiet", label: "Claims", note: "No purchased virtue." },
      { value: "Long", label: "Relationships", note: "The first sustainability metric." },
    ],
    essayKicker: "The sentence",
    essayTitle: "A sustainable firm is one a child of this house could still respect.",
    essayBody:
      "That is the test we use when a fee, a corridor or a public claim is tempting. If the next generation would have to apologise for this decision, it is not taken. Everything else is commentary.",
    essayPoints: [
      "Household dignity is non-negotiable.",
      "International recruitment is not a volume channel.",
      "We do not greenwash a search.",
      "Clients who need a specialist ESG house will be told so.",
    ],
    closeTitle: "See who will inherit the method.",
    closeBody: "Careers — how people join the house.",
    closeCta: "Careers",
    closeTo: "/about/$slug",
    closeParams: { slug: "careers" },
  }),
  briefing({
    slug: "careers",
    label: "Careers",
    category: "impact",
    desc: "How people join the house",
    eyebrow: "Impact · 04",
    title: "Join a house that still expects you to sign a shortlist.",
    standfirst:
      "We hire researchers, consultants and coordinators who can write, judge and stay. If you need a stage, a title factory or a volume target dressed as a culture, this is the wrong firm. If you want the craft, write.",
    image: photos.universityCampus,
    imageAlt: "A European campus — joining a house that still expects a signature",
    thesisKicker: "Join",
    thesisTitle: "We apply our own scorecard to ourselves.",
    thesisLeft:
      "A career here begins with a written brief — yours and ours. We will tell you the work, the rooms, and the refusals. You will tell us the evidence of judgement, not a list of tools. The process is structured because a careless colleague is as expensive as a careless placement.",
    thesisRight:
      "Progression is the widening of the rooms you can be trusted with: a harder brief, a household, a retained board search, a practice. It is not a ladder of adjectives. People who want to be left alone with a book of business and no method will be disappointed.",
    registerKicker: "The work",
    registerTitle: "What you would actually do",
    register: [
      {
        title: "Write",
        body: "Briefs, scorecards, notes a partner can read without a translation.",
      },
      {
        title: "Map",
        body: "Named markets, off-list routes, the people who will not move.",
      },
      {
        title: "Judge",
        body: "Evidence before charm. The courage to decline a name the room already likes.",
      },
      {
        title: "Hold",
        body: "Visas, arrivals, day one hundred — the unglamorous machinery.",
      },
      {
        title: "Stay quiet",
        body: "Discretion is a skill. Household and board work will test it.",
      },
    ],
    plateKicker: "How to arrive",
    plateTitle: "A CV is a starting document. A conversation is the work.",
    plateBody:
      "Register as a candidate if you want a role in the market. Write to the firm if you want to join the house. Those are different desks. We keep them separate so that neither conversation is cheapened.",
    plateImage: photos.interviewPair,
    plateAlt: "An interview conducted as a craft",
    measuresKicker: "The offer",
    measuresTitle: "What we will and will not promise",
    measures: [
      { value: "Craft", label: "Taught", note: "The method before the market slogans." },
      { value: "Rooms", label: "Earned", note: "Harder briefs, not faster titles." },
      { value: "Quiet", label: "Culture", note: "No performance of energy." },
      { value: "Named", label: "Work", note: "You will own something that can fail." },
    ],
    essayKicker: "A note",
    essayTitle: "We are not always hiring. We are always reading.",
    essayBody:
      "If there is no open seat, a serious note is still kept. If there is a seat, you will meet the people you would work beside — not a recruiting theatre. Candidates for roles in the market should use the jobs desk. This page is the house.",
    essayPoints: [
      "Researchers are visible to clients.",
      "Consultants are measured on appointments that last.",
      "Coordinators are not an afterthought.",
      "Partners still take a brief — you will see that in the first month.",
    ],
    closeTitle: "Write to the house, or register for the market.",
    closeBody: "Two desks. Choose the one that matches the conversation you want.",
    closeCta: "Contact the firm",
    closeTo: "/contact",
  }),
];

export const contactPages: FirmPage[] = [
  {
    slug: "general-enquiries",
    label: "General Enquiries",
    category: "connect",
    desc: "The principal correspondence desk",
    hub: true,
  },
  briefing({
    slug: "business-enquiries",
    label: "Business Enquiries",
    category: "connect",
    desc: "New commercial conversations",
    form: true,
    eyebrow: "Connect · 02",
    title: "A business conversation, routed to someone who can close.",
    standfirst:
      "Use this desk when the subject is commercial and not yet a live vacancy, a household, or a press request. A consultant answers within one business day. If the brief is already a hire, use the hiring desk instead — we will not make you repeat yourself.",
    image: photos.agencyDesk,
    imageAlt: "The commercial desk at working hour",
    thesisKicker: "Correspondence",
    thesisTitle: "Tell us the decision, not the biography of the firm you have already read.",
    thesisLeft:
      "Business enquiries are for partnerships, multi-practice work, a relationship that does not yet have a job title, or a chair who wants to know whether we are the right house. Write the decision in front of you. We will tell you which practice owns it, or that none of them should.",
    thesisRight:
      "We do not run a general inbox that evaporates. Your note is assigned. If it is a hiring brief, we move it to Employers. If it is a candidate, we move it to registration. If it is press, it goes to Media. This page exists so the first sorting is honest.",
    registerKicker: "Bring",
    registerTitle: "What makes a business note useful",
    register: [
      {
        title: "The decision",
        body: "What you are trying to settle in the next quarter — not a list of services.",
      },
      { title: "The room", body: "Board, household, floor, ministry, or a combination. Name it." },
      {
        title: "Who can close",
        body: "If nobody can decide, say so. We will wait rather than perform.",
      },
      {
        title: "The constraint",
        body: "Time, licence, discretion, politics. The fact that will punish a naïve reply.",
      },
      {
        title: "The ask",
        body: "A conversation, a map, a retained search, or a decline. Be specific.",
      },
    ],
    plateKicker: "Routing",
    plateTitle: "One note. The correct desk. No theatre.",
    plateBody:
      "If you are unsure which mega-menu item you need, this is the right page. We would rather sort a well-written note than receive five copies of a vague one. The form below is read by a person.",
    plateImage: photos.deskPhone,
    plateAlt: "A desk that still answers",
    measuresKicker: "The desk",
    measuresTitle: "How a business enquiry is held",
    measures: [
      { value: "T+1", label: "Reply", note: "A consultant within one business day." },
      { value: "Named", label: "Owner", note: "You will know who has the note." },
      { value: "Routed", label: "Practice", note: "Moved once, not circulated as gossip." },
      { value: "Quiet", label: "File", note: "Commercial notes are not marketing fuel." },
    ],
    essayKicker: "What we will not do",
    essayTitle: "A business enquiry is not a licence to pitch the catalogue.",
    essayBody:
      "You will not receive a generic capabilities deck in return for a serious sentence. You will receive a view on whether we should meet, and which partner should be in the room. If the answer is no, it will be written as a no.",
    essayPoints: [
      "Hiring briefs should use Hire Talent or Employers.",
      "Candidates should use Submit a CV or Jobs.",
      "Press should use Media Enquiries.",
      "Partnership proposals should use Partnership Enquiries.",
    ],
    closeTitle: "Prefer a live vacancy?",
    closeBody: "Take the hiring desk. Do not put a role in a general note.",
    closeCta: "Hire talent",
    closeTo: "/contact/$slug",
    closeParams: { slug: "hire-talent" },
  }),
  briefing({
    slug: "client-enquiries",
    label: "Client Enquiries",
    category: "connect",
    desc: "Existing and prospective clients",
    form: true,
    eyebrow: "Connect · 03",
    title: "If you are already a client, say so. The file will find you.",
    standfirst:
      "This desk is for organisations we work with — or are about to. Live mandates, day-100 notes, a second brief, a household that has changed. Prospective clients may write here when the conversation is already a working relationship in all but name.",
    image: photos.europeanEmptyBoard,
    imageAlt: "A quiet European boardroom — the file will find you",
    thesisKicker: "Clients",
    thesisTitle: "The consultant you already know should still be the first name.",
    thesisLeft:
      "If you have an owner, write to them. Use this page when you cannot, or when the subject has outgrown the original brief — a new country, a new practice, a problem that is no longer a vacancy. We will not make you restart the relationship with a stranger if we can avoid it.",
    thesisRight:
      "New clients should still write. Tell us the cost of being wrong and who can close. We will tell you whether we take the work, and under what method. A client enquiry is a professional letter, not a web form in spirit — even when it travels through one.",
    registerKicker: "Subjects",
    registerTitle: "What the media desk handles",
    register: [
      {
        title: "A live mandate",
        body: "A change to the brief, the timeline, or the people who can decide.",
      },
      {
        title: "Day 100",
        body: "The review we already owe you — or the one you want to bring forward.",
      },
      {
        title: "A second brief",
        body: "The next room. We would rather hear it here than through a new sales path.",
      },
      {
        title: "A household change",
        body: "Staffing, discretion, a family movement. Higher duty of care.",
      },
      {
        title: "A prospective relationship",
        body: "When you already know the method and want to begin.",
      },
    ],
    plateKicker: "Continuity",
    plateTitle: "We do not reset a client to zero because the website has a form.",
    plateBody:
      "Your history is the point. Mention the last appointment, the last decline, the last mobilisation. The person who reads this note will look for the file before they look for a template reply.",
    plateImage: photos.lawLibrary,
    plateAlt: "A review of an existing relationship",
    measuresKicker: "The hold",
    measuresTitle: "How client notes are treated",
    measures: [
      { value: "File", label: "First", note: "We look for the relationship before the template." },
      { value: "Owner", label: "Restored", note: "The original consultant whenever possible." },
      { value: "T+1", label: "Reply", note: "Faster when a live search is at risk." },
      { value: "Quiet", label: "Households", note: "A higher lock on the file." },
    ],
    essayKicker: "If you are new",
    essayTitle: "A first client letter should still read like a brief.",
    essayBody:
      "Who you are, what must be true, what happens if we are wrong, and when you can meet. That is enough. We do not need a novel. We need a decision we can accept or return.",
    essayPoints: [
      "Support issues after an appointment also belong here or on Client Support.",
      "Invoices and administration can be named plainly.",
      "Do not copy five people in the firm. We will route.",
      "If it is urgent, say why — not in capital letters, in a fact.",
    ],
    closeTitle: "Need operational help on a live file?",
    closeBody: "Client Support is the desk for the machinery after the handshake.",
    closeCta: "Client support",
    closeTo: "/contact/$slug",
    closeParams: { slug: "client-support" },
  }),
  briefing({
    slug: "media-enquiries",
    label: "Media Enquiries",
    category: "connect",
    desc: "Press, briefings and public voice",
    form: true,
    eyebrow: "Connect · 04",
    title: "Press is a duty of accuracy, not a hunger for mention.",
    standfirst:
      "Journalists, researchers and conference desks should write here. We will help when we can speak without burning a client, a household or a live search. We will decline when the only useful sentence would be a betrayal.",
    image: photos.civicBuilding,
    imageAlt: "A European civic room the firm enters carefully",
    thesisKicker: "Press",
    thesisTitle: "We are a quiet house. That is not a no. It is a standard.",
    thesisLeft:
      "H-Hunters will comment on markets we have just worked, on method, and on the difference between a listing business and an operating one. We will not provide ‘a candidate’ as colour. We will not turn a family into a anecdote. If your piece requires that, we are the wrong source.",
    thesisRight:
      "A useful media note includes the outlet, the deadline, the angle, and the question you actually need answered. We respond faster to a precise question than to a request for ‘thought leadership’. Partners speak. Marketing does not invent a voice for them.",
    registerKicker: "We will",
    registerTitle: "What we can usefully do",
    register: [
      {
        title: "On-the-record method",
        body: "How a brief is written, how evidence is taken, why we decline.",
      },
      {
        title: "Market colour",
        body: "Hospitality, property, GCC mobility — dated, limited, signed.",
      },
      { title: "Background", body: "When a piece needs a correction and cannot name the firm." },
      { title: "A decline", body: "Written quickly when we cannot help. Silence is not a tactic." },
      { title: "No households", body: "Private residences are never available as case studies." },
    ],
    plateKicker: "The line",
    plateTitle: "A mention that costs a client is not publicity. It is a failure.",
    plateBody:
      "If you have already seen our public notes, start from there. If you need a partner for an interview, say when and how long. We will not perform energy for a camera. We will answer a serious question.",
    plateImage: photos.lanyardEvent,
    plateAlt: "A professional gathering the firm attends with care",
    measuresKicker: "The desk",
    measuresTitle: "How media notes are held",
    measures: [
      { value: "Partner", label: "Voice", note: "No invented spokesperson." },
      { value: "Deadline", label: "Honoured", note: "Or a written no before it." },
      { value: "No", label: "Households", note: "A hard rule, not a preference." },
      { value: "Dated", label: "Claims", note: "We will not recycle an old market." },
    ],
    essayKicker: "Conferences",
    essayTitle: "We speak rarely. When we do, it is the same voice as the brief.",
    essayBody:
      "Panels that require a slogan will be declined. Rooms that want a working argument about appointments, labour or the Gulf market will be considered. Send the brief for the session, not a save-the-date.",
    essayPoints: [
      "No live search will be used as an example.",
      "No candidate will be offered as a quote.",
      "Embargoes are kept.",
      "Corrections are made in public if we were wrong in public.",
    ],
    closeTitle: "Not press — a commercial conversation?",
    closeBody: "Use Business Enquiries. Do not put a mandate in a media note.",
    closeCta: "Business enquiries",
    closeTo: "/contact/$slug",
    closeParams: { slug: "business-enquiries" },
  }),
  briefing({
    slug: "partnership-enquiries",
    label: "Partnership Enquiries",
    category: "connect",
    desc: "Houses that can survive our standard",
    form: true,
    eyebrow: "Connect · 05",
    title: "Write if your standard can survive ours.",
    standfirst:
      "Counsel, specialists, operating groups and the occasional peer firm — this desk is for a partnership that makes a brief more true, not more crowded. Bring a jurisdiction, a craft or a room. Do not bring a slide about synergy.",
    image: photos.londonTerrace,
    imageAlt: "A London terrace — a partnership with a written edge",
    thesisKicker: "Partners",
    thesisTitle: "We do not swap volume for volume.",
    thesisLeft:
      "H-Hunters remains the owner of every name it puts on the table. A partner is used for what they uniquely hold. If the proposal is a reciprocal CV pipe, the conversation is already over. If the proposal is a specialist we cannot honestly staff, continue.",
    thesisRight:
      "Tell us the remit’s edge, the conflicts you already carry, and the duty of care you apply to households or to international corridors. We will tell you whether there is a room beside us, or whether you should remain a respected stranger.",
    registerKicker: "Bring",
    registerTitle: "What a partnership note must contain",
    register: [
      {
        title: "The unique hold",
        body: "A jurisdiction, a craft, a licence — not a list of shared adjectives.",
      },
      { title: "The edge", body: "Where your work stops and ours must remain ours." },
      { title: "Conflicts", body: "Who you already serve that we would have to walk around." },
      { title: "Discretion", body: "How you treat a household, a board, a ministry." },
      { title: "The ask", body: "A meeting, a trial mandate, or a written no. Name it." },
    ],
    plateKicker: "Line",
    plateTitle: "The client always knows who owns the appointment.",
    plateBody:
      "Ambiguous partnerships are how a search becomes nobody’s. If we proceed, the remit is written. If we do not, you will receive a sentence, not a slow fade. That is a form of respect.",
    plateImage: photos.parisArchitecture,
    plateAlt: "A clear line between responsible parties",
    measuresKicker: "The hold",
    measuresTitle: "How partnership notes are treated",
    measures: [
      { value: "Rare", label: "Yes", note: "Most proposals are a polite no." },
      { value: "Written", label: "Remit", note: "If we proceed, the edge is documented." },
      { value: "Ours", label: "Judgement", note: "The shortlist remains our signature." },
      { value: "Quiet", label: "Name", note: "No implied endorsement of a live search." },
    ],
    essayKicker: "After a yes",
    essayTitle: "A partnership is a duty, not a logo.",
    essayBody:
      "You will not appear on a wall. You will appear in a brief when the client needs to know you are in the room. That is the only publicity we consider decent.",
    essayPoints: [
      "Peer search firms are used rarely and named always.",
      "Household partners are held to a higher silence.",
      "Exclusivity is rare and written.",
      "A first conversation can still end the file.",
    ],
    closeTitle: "Read how the firm holds partners.",
    closeBody: "The About register states the standard before we meet.",
    closeCta: "Partnerships",
    closeTo: "/about/$slug",
    closeParams: { slug: "partnerships" },
  }),
  briefing({
    slug: "dubai",
    label: "Dubai",
    category: "offices",
    desc: "Headquarters — Port Saeed",
    form: true,
    eyebrow: "Offices · 01",
    title: "Dubai is the owning desk, not a backdrop.",
    standfirst:
      "Headquarters sit in Port Saeed. Briefs are written here. Judgement sits here. The city is the jurisdiction, the clock and the first theatre — UAE, the GCC, and the international work that still reports to this room.",
    image: photos.dubaiDistrict,
    imageAlt: "Dubai at working hour — the principal desk",
    thesisKicker: "Headquarters",
    thesisTitle: "If you need the firm, you need this clock.",
    thesisLeft:
      "Sun–Thursday, 09:00–18:00 GST, is the working week of the house. Partners can be reached outside it when a live search is at risk. Visitors are received by appointment. We are not a walk-in showroom. We are a professional-services desk in a city that rewards people who book the room.",
    thesisRight:
      "Write before you travel. Tell us the decision, the time you have, and whether the conversation is a hire, a household, a consultancy or a partnership. We will tell you who will be at the table — and whether the table should wait until we have a brief.",
    registerKicker: "The desk",
    registerTitle: "What Dubai holds",
    register: [
      { title: "Acceptance", body: "Edge-case mandates are accepted or returned from this room." },
      { title: "GCC theatre", body: "Licence, calendar, Emiratisation and the rooms that decide." },
      {
        title: "All four practices",
        body: "Recruitment, consultancy, real estate, domestic — owned here.",
      },
      {
        title: "International reporting",
        body: "London and further rooms still report to this judgement.",
      },
      {
        title: "Correspondence",
        body: "The principal inbox. Other desks are specialisations, not escapes.",
      },
    ],
    plateKicker: "Arrival",
    plateTitle: "Port Saeed. By appointment.",
    plateBody:
      "Address and access are confirmed when a meeting is set. We do not publish a floor as a marketing device. Clients who have sat with us already know the way. New visitors receive it with the diary.",
    plateImage: photos.heroSkyline,
    plateAlt: "Dubai skyline — headquarters city",
    measuresKicker: "The clock",
    measuresTitle: "How the Dubai desk runs",
    measures: [
      { value: "GST", label: "Clock", note: "09:00–18:00. Sun–Thu." },
      { value: "+971 4", label: "Telephone", note: "582 0202 — the principal line." },
      { value: "Port Saeed", label: "Seat", note: "By appointment, not as a showroom." },
      { value: "T+1", label: "Notes", note: "Written enquiries answered in a business day." },
    ],
    essayKicker: "Use",
    essayTitle: "Come for a decision, not for a tour.",
    essayBody:
      "The most useful Dubai meeting is ninety minutes with a brief already written. The least useful is a capabilities walk-through with nobody who can close. We will protect the first and politely decline the second.",
    essayPoints: [
      "WhatsApp is used for logistics, not for a retained brief.",
      "info@h-hunters.com remains the written record.",
      "Household clients may request a quieter arrival.",
      "If you are already in DIFC or the Marina, say so — we will come to you when the brief warrants it.",
    ],
    closeTitle: "Need the second clock?",
    closeBody: "London sits beside Dubai for international search.",
    closeCta: "London",
    closeTo: "/contact/$slug",
    closeParams: { slug: "london" },
  }),
  briefing({
    slug: "london",
    label: "London",
    category: "offices",
    desc: "The international desk",
    form: true,
    eyebrow: "Offices · 02",
    title: "London is the second clock on a retained search.",
    standfirst:
      "The London desk exists for international candidates, European clients, and the conversations that sit between Gulf time and a UK diary. It is a working room of the house — not a flag, not a franchise, not a different method.",
    image: photos.londonStreet,
    imageAlt: "London — the firm’s international desk",
    thesisKicker: "International",
    thesisTitle: "Same scorecard. Different dawn.",
    thesisLeft:
      "A name taken in London is held to the same evidence as a name taken in Dubai. Referencing, sponsorship and day one hundred do not become optional because the flight is longer. The desk exists to raise the standard of international work, not to dilute it.",
    thesisRight:
      "Write here when your decision sits in Europe, when the candidate market is UK or EU, or when you need both clocks in one conversation. Dubai remains the owning headquarters. London does not invent a second firm.",
    registerKicker: "Use",
    registerTitle: "When London is the right desk",
    register: [
      {
        title: "European candidates",
        body: "Mapped, referenced and moved only through corridors we can explain.",
      },
      {
        title: "UK clients",
        body: "Who need Gulf execution without losing a London conversation.",
      },
      { title: "Dual clocks", body: "A search that must live in GST and GMT at once." },
      {
        title: "Not a second brand",
        body: "The method, the guarantee and the owner model do not change.",
      },
      { title: "By appointment", body: "We do not operate a drop-in Mayfair theatre." },
    ],
    plateKicker: "Arrival",
    plateTitle: "Meetings are set, not performed.",
    plateBody:
      "London conversations are booked against a brief. We will come to your office when the work warrants it. We will not rent a room to look larger than the mandate. Write first.",
    plateImage: photos.glassTower,
    plateAlt: "An international working district",
    measuresKicker: "The clock",
    measuresTitle: "How the London desk runs",
    measures: [
      { value: "GMT/BST", label: "Clock", note: "Aligned to the client’s diary, owned by Dubai." },
      { value: "Same", label: "Method", note: "Brief, map, assess, appoint, hold." },
      { value: "Ethical", label: "Corridors", note: "No movement we cannot explain." },
      { value: "T+1", label: "Reply", note: "A consultant, not an autoresponder." },
    ],
    essayKicker: "Line",
    essayTitle: "Distance is not an excuse for a weaker shortlist.",
    essayBody:
      "If we cannot visit the work, we say so before we take the fee. If a UK-only firm would serve you better, we will say that too. The London desk is an instrument, not a vanity plate.",
    essayPoints: [
      "Immigration advice is specialist — we coordinate, we do not impersonate counsel.",
      "Compensation advice is local to the receiving city.",
      "Household clients in London receive the same discretion as Dubai.",
      "Press in the UK uses the Media desk, not this page.",
    ],
    closeTitle: "The work may sit in neither city.",
    closeBody: "International and regional rooms — when the mandate requires them.",
    closeCta: "International",
    closeTo: "/contact/$slug",
    closeParams: { slug: "international" },
  }),
  briefing({
    slug: "international",
    label: "International",
    category: "offices",
    desc: "Mandates beyond the two clocks",
    form: true,
    eyebrow: "Offices · 03",
    title: "International work is a corridor we can explain — or it is a no.",
    standfirst:
      "Beyond Dubai and London, we open a room when a mandate requires it: a candidate market, a project site, a family movement. We do not draw a world map we cannot staff. Write the city. We will tell you whether we can work it.",
    image: photos.networkGlobe,
    imageAlt: "International reach as a working system",
    thesisKicker: "Corridors",
    thesisTitle: "A corridor is a decision, not a postcode.",
    thesisLeft:
      "We open a corridor only when we can take evidence in it, move a person through it lawfully and still own the appointment after arrival. If we cannot meet that bar, the page ends with a decline — which is a successful piece of advice.",
    thesisRight:
      "Tell us the origin city, the receiving city, the licence, and the date the person must start. We will not pretend a visa is a detail. International work that hides the corridor is how reputations end. Ours will not.",
    registerKicker: "The test",
    registerTitle: "What international work must survive",
    register: [
      {
        title: "Evidence in situ",
        body: "Someone who can take a referencing call in that market.",
      },
      {
        title: "A clean corridor",
        body: "Sponsorship, documentation, and a refusal when it cannot be clean.",
      },
      { title: "Arrival as part of the search", body: "Not a surprise in week twelve." },
      {
        title: "Day 100 at a distance",
        body: "Ownership does not dissolve because the flight is long.",
      },
      { title: "A written no", body: "When the city is decorative and the work cannot be done." },
    ],
    plateKicker: "Honesty",
    plateTitle: "We will not staff a flag.",
    plateBody:
      "If your brief needs Nairobi, Singapore, or a city we have not earned, say so. We will answer with a method or with a referral. We will not invent a local office overnight to win a sentence.",
    plateImage: photos.airportTravel,
    plateAlt: "International movement as part of the work",
    measuresKicker: "The hold",
    measuresTitle: "How international notes are treated",
    measures: [
      { value: "Named", label: "Cities", note: "Origin and receiving — both written." },
      { value: "Ethical", label: "Move", note: "No mobilisation route we cannot defend." },
      { value: "Owned", label: "After", note: "Day 100 still has a consultant." },
      { value: "Decline", label: "Ready", note: "A map is not a promise." },
    ],
    essayKicker: "Use",
    essayTitle: "Start with the receiving room, not with the atlas.",
    essayBody:
      "Where will the work be done, under which licence, for whom? Those three facts decide more than a list of countries. The form below is enough if you write them plainly.",
    essayPoints: [
      "Regional Offices covers GCC cities that are not Dubai.",
      "London covers the UK and the European candidate market.",
      "Dubai remains the owning headquarters.",
      "Global Network on the About register explains the philosophy.",
    ],
    closeTitle: "A GCC city that is not Dubai?",
    closeBody: "Regional offices — the rooms beside headquarters.",
    closeCta: "Regional offices",
    closeTo: "/contact/$slug",
    closeParams: { slug: "regional-offices" },
  }),
  briefing({
    slug: "regional-offices",
    label: "Regional Offices",
    category: "offices",
    desc: "GCC rooms beside headquarters",
    form: true,
    eyebrow: "Offices · 04",
    title: "The region is a theatre, not a collection of plaques.",
    standfirst:
      "Abu Dhabi, Riyadh, Jeddah, Doha and the free zones — we work them as rooms of the same house. Some have a standing diary. All of them have the same method. Write the city. We will tell you who travels, and when a local conversation is already enough.",
    image: photos.skylineDay,
    imageAlt: "A Gulf city at working hour",
    thesisKicker: "Region",
    thesisTitle: "On-the-ground knowledge without a circus of branches.",
    thesisLeft:
      "The GCC is the first theatre: licence, calendar, Nafis, the ministries and the family offices that do not sit on a map pin. We do not need a brass plate in every city to know the room. We do need a consultant who has been in it recently.",
    thesisRight:
      "Tell us whether the conversation must happen in-country, whether the hire is mainland or free zone, and whether the decision-maker will travel to Dubai. We will not invent a ‘KSA office launch’ to make a proposal prettier. We will put the right person on the next flight when the brief warrants it.",
    registerKicker: "Rooms",
    registerTitle: "How regional work is actually held",
    register: [
      {
        title: "Abu Dhabi",
        body: "Government-adjacent, capital, and households that expect a quieter arrival.",
      },
      {
        title: "Riyadh & Jeddah",
        body: "Vision-scale programmes, hospitality, and the patience a serious KSA brief requires.",
      },
      { title: "Doha", body: "Asset, hospitality and the calendar after the mega-event years." },
      { title: "Free zones", body: "Licence and quota are part of the brief, not a footnote." },
      { title: "Travel", body: "We come when the room cannot come to Port Saeed." },
    ],
    plateKicker: "Presence",
    plateTitle: "A standing diary is not the same as a marketing office.",
    plateBody:
      "If we have a regular room in your city, we will say so when we set the meeting. If we do not, we will still work the brief from Dubai with travel. Pretending otherwise is how search firms become cartoon maps.",
    plateImage: photos.desertRoad,
    plateAlt: "The region as a working distance",
    measuresKicker: "The theatre",
    measuresTitle: "How regional notes are treated",
    measures: [
      { value: "City", label: "Named", note: "We do not file GCC as a blur." },
      { value: "Licence", label: "First", note: "Mainland, free zone, Nafis — written." },
      { value: "Travel", label: "When needed", note: "The brief decides the ticket." },
      { value: "Same", label: "Method", note: "No lighter scorecard for a shorter flight." },
    ],
    essayKicker: "Write",
    essayTitle: "Name the city in the first sentence.",
    essayBody:
      "It changes the consultant, the calendar and the documents. A regional enquiry that says ‘the Gulf’ is a note we will have to return with a question. Save the exchange. Be specific.",
    essayPoints: [
      "Saudi briefs should name the city and the sector.",
      "Households should say whether the family moves with the seasons.",
      "Government-adjacent work should say what can be written down.",
      "Dubai headquarters still owns the judgement.",
    ],
    closeTitle: "See the philosophy behind the map.",
    closeBody: "Global Network — reach as a discipline, not a poster.",
    closeCta: "Global network",
    closeTo: "/contact/$slug",
    closeParams: { slug: "global-network" },
  }),
  briefing({
    slug: "global-network",
    label: "Global Network",
    category: "offices",
    desc: "Reach as a working system",
    form: true,
    eyebrow: "Offices · 05",
    title: "A network is the set of rooms that can still produce a name.",
    standfirst:
      "This page is the correspondence version of the About register. Use it when you need to know which clock, which city, and which consultant will own an international conversation — and to write that conversation down.",
    image: photos.londonThames,
    imageAlt: "The Thames — clocks and corridors, not flags on a map",
    thesisKicker: "System",
    thesisTitle: "Dubai owns. London sits beside. The rest is earned.",
    thesisLeft:
      "Headquarters, the second clock, the GCC theatre, and the corridors we will actually explain — that is the network. Write here if your question is ‘where will this live?’ rather than ‘please hire this title’. We will answer with a desk, not with a map illustration.",
    thesisRight:
      "If you have already read the About page on the global network, you do not need a second philosophy. You need a diary. Use the form. Name the cities. Name the decision. We will assign an owner.",
    registerKicker: "Desks",
    registerTitle: "Where a note should go",
    register: [
      { title: "Dubai", body: "Headquarters, acceptance, GCC ownership." },
      { title: "London", body: "International candidates and the UK diary." },
      { title: "International", body: "Cities beyond the two clocks — earned, not drawn." },
      { title: "Regional", body: "Abu Dhabi, Riyadh, Jeddah, Doha, free zones." },
      { title: "This page", body: "When the question is the network itself." },
    ],
    plateKicker: "Assignment",
    plateTitle: "You will not be passed around the atlas.",
    plateBody:
      "One owner. If the work moves city, the owner remains until a written handover. That is the only network that matters to a client.",
    plateImage: photos.cityAerial,
    plateAlt: "Cities as they actually sit",
    measuresKicker: "The hold",
    measuresTitle: "How network notes are treated",
    measures: [
      { value: "One", label: "Owner", note: "Geography does not split accountability." },
      { value: "Written", label: "Cities", note: "Origin and receiving, both named." },
      { value: "Ethical", label: "Move", note: "Corridors we can explain." },
      { value: "T+1", label: "Reply", note: "A consultant, not a routing bot." },
    ],
    essayKicker: "Read first",
    essayTitle: "The About register is the philosophy. This is the letter.",
    essayBody:
      "If you want the argument, open Global Network under About. If you want a meeting in a named city, stay on this page and write. Mixing the two is how notes become essays and essays become delays.",
    essayPoints: [
      "About / Global Network states the standard.",
      "Contact / Dubai is the owning diary.",
      "Contact / London is the second clock.",
      "Contact / International is the earned rest.",
    ],
    closeTitle: "Ready to open a mandate?",
    closeBody: "Start a conversation — hire, search, advise or partner.",
    closeCta: "Hire talent",
    closeTo: "/contact/$slug",
    closeParams: { slug: "hire-talent" },
  }),
  briefing({
    slug: "hire-talent",
    label: "Hire Talent",
    category: "conversation",
    desc: "Open a recruitment brief",
    form: true,
    eyebrow: "Conversation · 01",
    title: "Bring the role, the cost of being wrong, and who can close.",
    standfirst:
      "This is the hiring desk. Corporate, hospitality, real estate or a mobilisation — write the vacancy as a brief, not as an advertisement. A consultant answers within a business day. If we cannot staff it well, we will say so before the clock starts.",
    image: photos.europeanEmptyBoard,
    imageAlt: "A hiring conversation conducted as a discipline",
    thesisKicker: "Mandate",
    thesisTitle: "A vacancy is a decision. Treat it as one.",
    thesisLeft:
      "Tell us the work, the room, the date, and what happens if the appointment fails. Tell us whether this is retained, confidential, or a volume mobilisation. We will tell you the model — search, contract, RPO, interim — and whether we should decline.",
    thesisRight:
      "You may also use Employers for a structured brief. This page is the correspondence form of the same desk. Do not send both unless you are adding a fact. One owner will pick up the file.",
    registerKicker: "The brief",
    registerTitle: "What we need in the first note",
    register: [
      { title: "The work", body: "Duties and outcomes — not a list of adjectives." },
      {
        title: "The cost of error",
        body: "Commercially, culturally, and in the room that has to live with it.",
      },
      { title: "Who can close", body: "A search without a decision-maker is a performance." },
      { title: "The constraint", body: "Licence, package, discretion, start date." },
      {
        title: "The model you think you need",
        body: "We may disagree. That disagreement is part of the work.",
      },
    ],
    plateKicker: "After you write",
    plateTitle: "You will receive a view, not a catalogue.",
    plateBody:
      "A named consultant will tell you whether we take it, under what method, and what the first two weeks contain. If the answer is a different desk — consultancy, household, real estate — we will move you once, with the note intact.",
    plateImage: photos.europeanEmptyBoard,
    plateAlt: "Evidence being taken on a live hire",
    measuresKicker: "The desk",
    measuresTitle: "How a hiring note is held",
    measures: [
      { value: "T+1", label: "Reply", note: "A consultant, with a view." },
      { value: "Written", label: "Brief", note: "We will ask for one if you sent a paragraph." },
      { value: "Decline", label: "Ready", note: "If we cannot staff it well." },
      { value: "100", label: "Days", note: "Judged at day one hundred, not at signature." },
    ],
    essayKicker: "Related",
    essayTitle: "Households, consultancy and property have their own first sentences.",
    essayBody:
      "A private residence is not a corporate vacancy with nicer furniture. A structure problem is not a hire. A launch floor is not a listing. Use the specialist desks if you already know. Use this one if the first fact is ‘we need a person’.",
    essayPoints: [
      "Employers remains the structured intake.",
      "Domestic staffing has its own register.",
      "Consultancy Enquiry is for systems, not seats.",
      "Real Estate Enquiry is for the business behind the listing.",
    ],
    closeTitle: "Looking, not hiring?",
    closeBody: "Find Talent and Submit a CV are the candidate desks.",
    closeCta: "Find talent",
    closeTo: "/contact/$slug",
    closeParams: { slug: "find-talent" },
  }),
  briefing({
    slug: "find-talent",
    label: "Find Talent",
    category: "conversation",
    desc: "A map before a vacancy",
    form: true,
    eyebrow: "Conversation · 02",
    title: "Sometimes the first product is a map, not a hire.",
    standfirst:
      "Use this desk when you need to know who exists, who will move, and what the market will actually supply — before you open a retained search. Talent mapping is a named piece of work. It is not a complimentary longlist attached to a hope.",
    image: photos.planningBoard,
    imageAlt: "A market being mapped before a search",
    thesisKicker: "Map",
    thesisTitle: "A map that pretends everyone is available is a brochure.",
    thesisLeft:
      "Tell us the role family, the city, the constraints, and whether you intend to hire from the map. We will tell you whether a mapping exercise is the right first step, or whether you already know enough to brief a search. We will not sell you a map to delay a decision you have already made.",
    thesisRight:
      "The output is named markets, compensation reality, the locked names, and the implication for the brief. It is dated. It is owned. It is not a scraped database. If that is what you wanted, we are the wrong house.",
    registerKicker: "Bring",
    registerTitle: "What a mapping note must contain",
    register: [
      { title: "The family of roles", body: "Not twenty titles. The work they share." },
      { title: "The city", body: "Receiving room, licence, and whether mobility is allowed." },
      { title: "The use", body: "A future search, a board paper, or a build-buy-borrow decision." },
      { title: "The time", body: "This quarter’s facts. We will not recycle a 2022 map." },
      { title: "The silence", body: "If the exercise must be invisible to the market, say so." },
    ],
    plateKicker: "Product",
    plateTitle: "Intelligence that changes the brief — or it was decoration.",
    plateBody:
      "If the map does not alter package, timeline or scorecard, we did not finish. Clients receive implications, not a thicker appendix. That is the standard stated on Market Intelligence; this page is how you commission it.",
    plateImage: photos.analytics,
    plateAlt: "Intelligence used to change a brief",
    measuresKicker: "The desk",
    measuresTitle: "How a mapping note is held",
    measures: [
      { value: "Named", label: "Markets", note: "People and rooms, not categories." },
      { value: "Dated", label: "Facts", note: "This quarter, or we wait." },
      { value: "Owned", label: "Advice", note: "A consultant will still defend the note." },
      { value: "Quiet", label: "Exercise", note: "The market is not used as a billboard." },
    ],
    essayKicker: "Line",
    essayTitle: "A map is not an implied shortlist.",
    essayBody:
      "We will not let a mapping exercise quietly become a search without a brief and a fee that matches the work. If you want names on the table, say you want a search. Integrity includes that sentence.",
    essayPoints: [
      "Hire Talent is the desk for an open vacancy.",
      "Market Intelligence is the public standard.",
      "Confidential mapping is possible and priced as such.",
      "Household mapping is a higher duty of care.",
    ],
    closeTitle: "Already sure you need advice, not a map?",
    closeBody: "Consultancy Enquiry — structure, not a seat.",
    closeCta: "Consultancy enquiry",
    closeTo: "/contact/$slug",
    closeParams: { slug: "consultancy-enquiry" },
  }),
  briefing({
    slug: "consultancy-enquiry",
    label: "Consultancy Enquiry",
    category: "conversation",
    desc: "Structure, not a seat",
    form: true,
    eyebrow: "Conversation · 03",
    title: "If the hire will fail without a system, start here.",
    standfirst:
      "Organisational design, workforce planning, payroll, visa, leadership, brand, digital, training programs — consultancy is the work after advice, with an owner and a date. Write the system that is not holding. Do not write a vacancy and hope we ignore it.",
    image: photos.strategySession,
    imageAlt: "A consultancy working session",
    thesisKicker: "System",
    thesisTitle: "We think. We advise. We execute. In that order — and not as a slogan.",
    thesisLeft:
      "Tell us what is breaking: a structure that cannot carry the next year, a WPS that is a weekly drama, a leadership bench that is a rumour, a brand that does not match the rooms you are hiring into. We will tell you whether this is a project, a retained advisory, or a hire you are mis-describing.",
    thesisRight:
      "Consultancy and search can sit in the same quarter. They should not sit in the same sentence as if they were the same product. This desk keeps them honest. If you need both, we will sequence them. If you need only a person, we will walk you to Hire Talent.",
    registerKicker: "Subjects",
    registerTitle: "What a consultancy note should name",
    register: [
      {
        title: "The system",
        body: "Structure, compliance, capability, brand, technology — pick the one that is failing.",
      },
      { title: "The date", body: "When it must hold. Advice without a date is a essay." },
      { title: "The owner on your side", body: "Who will live with the recommendation." },
      {
        title: "What you have already tried",
        body: "We will not restage a failed workshop as theatre.",
      },
      { title: "Whether a hire is hiding inside", body: "Say so. We will split the work cleanly." },
    ],
    plateKicker: "Method",
    plateTitle: "A recommendation someone will still defend in twelve months.",
    plateBody:
      "Models help. Someone still has to put a name on the table — sometimes a role, sometimes a design, sometimes a no. Consultancy at this firm is not a slide factory. It is an owner with a date.",
    plateImage: photos.workshopWall,
    plateAlt: "Work that has to become an operating fact",
    measuresKicker: "The desk",
    measuresTitle: "How a consultancy note is held",
    measures: [
      { value: "Owner", label: "Ours", note: "A named consultant, as on a search." },
      { value: "Date", label: "Yours", note: "When the system must hold." },
      { value: "Split", label: "Hire", note: "Search is not smuggled into advice." },
      { value: "T+1", label: "Reply", note: "A view on whether we take it." },
    ],
    essayKicker: "Related",
    essayTitle: "The consultancy mega menu is the map. This is the letter.",
    essayBody:
      "If you already know the practice — payroll, leadership, digital — name it. If you do not, describe the failure. We will not punish a precise operational sentence with a capabilities tour.",
    essayPoints: [
      "Management consultancy, digital, brand and training programs are real products.",
      "HR outsourcing is a machine, not a slogan.",
      "Labour law is counsel-adjacent — we will say when you need a lawyer.",
      "Training is not a consolation prize for a failed structure.",
    ],
    closeTitle: "A commercial relationship that is not yet a project?",
    closeBody: "Business Partnership — the longer conversation.",
    closeCta: "Business partnership",
    closeTo: "/contact/$slug",
    closeParams: { slug: "business-partnership" },
  }),
  briefing({
    slug: "business-partnership",
    label: "Business Partnership",
    category: "conversation",
    desc: "A longer commercial relationship",
    form: true,
    eyebrow: "Conversation · 04",
    title: "A partnership is a year, not a coffee.",
    standfirst:
      "Use this desk when the conversation is a standing relationship: an embedded hiring operation, a multi-country programme, a family office we will still know in five years. It is slower than a vacancy. It should be. Write the horizon.",
    image: photos.londonStPauls,
    imageAlt: "The City of London — a partnership measured in years",
    thesisKicker: "Horizon",
    thesisTitle: "We will not perform a partnership for a single fee.",
    thesisLeft:
      "Tell us the years, the rooms, and the duty of care. Tell us what would make you end it. We will tell you whether we can staff that kind of attention — RPO, retained programmes, household estates, a developer’s launch years. If we cannot, the honest product is a project, not a marriage.",
    thesisRight:
      "This is different from Partnership Enquiries, which is for other houses standing beside us. This page is for clients who want the firm inside their calendar. The words are close. The files are not.",
    registerKicker: "Bring",
    registerTitle: "What a referral note must contain",
    register: [
      { title: "The horizon", body: "Twelve months is a project. Three years is a conversation." },
      { title: "The rooms", body: "Which practices, which cities, which families of roles." },
      { title: "The governance", body: "Who reviews us, and how often, on your side." },
      { title: "The exit", body: "What would end it. We will write ours." },
      {
        title: "The first mandate",
        body: "Even a long relationship begins with one piece of work.",
      },
    ],
    plateKicker: "Pace",
    plateTitle: "The first meeting is for fit. The second is for a brief.",
    plateBody:
      "We will not sign a partnership on a first conversation. We will also not keep you in a courtship that is really a delayed no. Expect a written view after the first proper brief.",
    plateImage: photos.execConversation,
    plateAlt: "A confidential conversation about a long relationship",
    measuresKicker: "The hold",
    measuresTitle: "How partnership notes are treated",
    measures: [
      { value: "Slow", label: "Yes", note: "By design. A year is not a coffee." },
      { value: "Written", label: "Exit", note: "Both sides name the end before the middle." },
      {
        value: "First",
        label: "Mandate",
        note: "A real piece of work, not a memorandum of understanding.",
      },
      {
        value: "Owner",
        label: "Partner",
        note: "A named lead, not a relationship manager in the abstract.",
      },
    ],
    essayKicker: "Line",
    essayTitle: "RPO, estates and programmes are products. ‘Strategic partner’ is not.",
    essayBody:
      "If you need RPO, say RPO. If you need an estate staffed for a decade, say that. Adjectives are how these notes go wrong. Facts are how they go right.",
    essayPoints: [
      "Partnership Enquiries is for other professional houses.",
      "Hire Talent is for a single vacancy.",
      "Consultancy Enquiry is for a system with a date.",
      "Client Enquiries is for a relationship that already exists.",
    ],
    closeTitle: "Is the business the asset, not the hire?",
    closeBody: "Real Estate Enquiry — talent, floor and launch as one system.",
    closeCta: "Real estate enquiry",
    closeTo: "/contact/$slug",
    closeParams: { slug: "real-estate-enquiry" },
  }),
  briefing({
    slug: "real-estate-enquiry",
    label: "Real Estate Enquiry",
    category: "conversation",
    desc: "Talent, floor and the asset",
    form: true,
    eyebrow: "Conversation · 05",
    title: "The business behind the listing — recruited and advised as one system.",
    standfirst:
      "Agents, leaders, brokerage solutions, launch teams, occupancy — write the asset and the date. We do not treat property as a job board with a skyline. If your need is a housekeeper for a residence, that is Domestic. If your need is the floor, stay.",
    image: photos.reLobbyAtrium,
    imageAlt: "The architecture of a working asset",
    thesisKicker: "Asset",
    thesisTitle: "Talent, floor, occupancy and launch are one problem.",
    thesisLeft:
      "Tell us the asset, the city, the launch or occupancy date, and whether you need people, a system, or both. Brokerage, development, private client, community — name the room. We will tell you which Real Estate page you should have opened, and which consultant owns it.",
    thesisRight:
      "The Real Estate mega menu is the map. This page is the letter. Do not paste a listing description and hope we infer a head of sales. Write the work. The photograph can wait.",
    registerKicker: "Subjects",
    registerTitle: "What a property note should name",
    register: [
      { title: "The asset", body: "What it is, where it sits, when it must perform." },
      { title: "The team", body: "Leadership, brokerage, guest, community — who is missing." },
      {
        title: "The date",
        body: "Launch, handover, peak season. The clock that punishes vagueness.",
      },
      {
        title: "The model",
        body: "In-house, brokerage solution, or a hybrid you have not yet admitted.",
      },
      { title: "The line", body: "If this is a household, say so. We will move the file." },
    ],
    plateKicker: "Standard",
    plateTitle: "We assess on the floor, not on the listing photograph.",
    plateBody:
      "A beautiful asset with an empty team is a brief. A beautiful asset with a vague brief is a waste of a meeting. Come with the date and the duty. We will come with the method.",
    plateImage: photos.reBurj,
    plateAlt: "A working skyline — property as an operating business",
    measuresKicker: "The desk",
    measuresTitle: "How a property note is held",
    measures: [
      { value: "Asset", label: "First", note: "The building, the date, the duty." },
      { value: "Floor", label: "Test", note: "People are judged in the work." },
      { value: "Split", label: "Household", note: "Residences move to Domestic." },
      { value: "T+1", label: "Reply", note: "A consultant who knows the room." },
    ],
    essayKicker: "Related",
    essayTitle: "Recruitment, brokerage solutions and advisory are different products.",
    essayBody:
      "Name the one you think you need. We may move you. That movement is cheaper than a mismatched kickoff. The Real Estate register will still be there after the letter.",
    essayPoints: [
      "Hire Talent if the first fact is a single corporate seat.",
      "Domestic if the first fact is a private residence.",
      "Consultancy if the first fact is a system without a vacancy.",
      "The Real Estate mega menu if you want to read before you write.",
    ],
    closeTitle: "Already in the market as a candidate?",
    closeBody: "Candidate Enquiries and Submit a CV are the other side of the table.",
    closeCta: "Candidate enquiries",
    closeTo: "/contact/$slug",
    closeParams: { slug: "candidate-enquiries" },
  }),
  briefing({
    slug: "candidate-enquiries",
    label: "Candidate Enquiries",
    category: "support",
    desc: "Confidential questions from the market",
    form: true,
    eyebrow: "Support · 01",
    title: "A confidential question, treated as such.",
    standfirst:
      "Use this desk if you are already in a process, considering one, or need to know whether a conversation is live. It is not a second CV inbox. For a first registration, use Submit a CV or Jobs. For a question about a process you are in, stay.",
    image: photos.lawLibrary,
    imageAlt: "A confidential file, treated as such",
    thesisKicker: "Candidates",
    thesisTitle: "We represent you as honestly as we represent the client.",
    thesisLeft:
      "Tell us the process, the consultant if you have one, and the question. We will not add you to a marketing list. We will not use your note as a reason to pitch you a role you did not ask for — unless you say that is what you want.",
    thesisRight:
      "If you are not in a process and want to be found, register. This page is for the conversations that sit around a live file: timing, confidentiality, a conflicting offer, a household that must not appear in a story. Those notes deserve a person, not a funnel.",
    registerKicker: "Subjects",
    registerTitle: "What the partnerships desk handles",
    register: [
      { title: "A live process", body: "Timing, next steps, a fact we should have." },
      { title: "Confidentiality", body: "An employer who must not know. Say so plainly." },
      {
        title: "A conflicting offer",
        body: "We would rather hear it than discover it at the close.",
      },
      {
        title: "A household",
        body: "Discretion is the product. Write as if the note could be read aloud.",
      },
      { title: "Not a first CV", body: "Use Submit a CV. Do not attach twenty pages here." },
    ],
    plateKicker: "Duty",
    plateTitle: "Your file is not a content source.",
    plateBody:
      "Candidate notes are locked to the consultant on the search, or to a partner if you cannot name one. They are not browsed. They are not used to decorate a thought-leadership paragraph. That is a governance rule, not a preference.",
    plateImage: photos.candidateWaiting,
    plateAlt: "A candidate treated as a person in a process",
    measuresKicker: "The hold",
    measuresTitle: "How candidate notes are treated",
    measures: [
      { value: "Locked", label: "File", note: "The consultant, or a partner." },
      { value: "No", label: "List", note: "This is not a newsletter signup." },
      { value: "T+1", label: "Reply", note: "Faster if a live offer is moving." },
      { value: "Quiet", label: "Households", note: "A higher lock." },
    ],
    essayKicker: "If you are new",
    essayTitle: "Registration and enquiry are different kindnesses.",
    essayBody:
      "A CV on the register is how we find you when a brief appears. An enquiry is how you find us when a conversation is already happening. Using the wrong desk delays the right person. Choose once.",
    essayPoints: [
      "Submit a CV is the first registration.",
      "Jobs is the public candidate page.",
      "Find Talent is a client product, not a candidate desk.",
      "Frequently Asked Questions may already hold your sentence.",
    ],
    closeTitle: "Not yet in a process?",
    closeBody: "Submit a CV — the confidential register.",
    closeCta: "Submit a CV",
    closeTo: "/contact/$slug",
    closeParams: { slug: "submit-a-cv" },
  }),
  briefing({
    slug: "client-support",
    label: "Client Support",
    category: "support",
    desc: "The machinery after the handshake",
    form: true,
    eyebrow: "Support · 02",
    title: "The appointment has started. The work has not ended.",
    standfirst:
      "Visas, arrivals, a guarantee conversation, a day-100 note, a household that has changed — this desk is the machinery after the handshake. If you are opening a new brief, use Client Enquiries or Hire Talent. If you are holding a live file, stay.",
    image: photos.documentsDesk,
    imageAlt: "The file after the handshake — still in work",
    thesisKicker: "After",
    thesisTitle: "Support is not a call centre. It is the rest of the method.",
    thesisLeft:
      "Tell us the file, the person, and the fact that is now true. We will find the owner. We will not ask you to retell the search to a stranger if the consultant is available. If they are not, a partner will pick it up. That is the guarantee behind the guarantee.",
    thesisRight:
      "Some support is administrative and should be allowed to be dull: a letter, a date, a document. Some support is a judgement: the hire is not holding. Say which. We will not treat a failing appointment as a ticket.",
    registerKicker: "Subjects",
    registerTitle: "What the client desk handles",
    register: [
      { title: "Arrival and licence", body: "The documents that make a start date real." },
      { title: "Day 100", body: "The review we owe, or the one you want early." },
      {
        title: "Guarantee",
        body: "A commercial conversation, held as one — not as a complaint form.",
      },
      { title: "A household change", body: "Staff, calendar, a family movement." },
      {
        title: "Not a new search",
        body: "A new vacancy is a new brief. We will move you if you wrote the wrong desk.",
      },
    ],
    plateKicker: "Pace",
    plateTitle: "Operational facts are answered as facts. Judgements are answered as judgements.",
    plateBody:
      "A visa question should not wait for a strategy meeting. A failing appointment should not be answered with a tracking number. We train the desk to tell the two apart. Help us by naming which one you have.",
    plateImage: photos.hrPaperwork,
    plateAlt: "The documents of a live appointment",
    measuresKicker: "The hold",
    measuresTitle: "How support notes are treated",
    measures: [
      { value: "File", label: "First", note: "We find the mandate before the template." },
      { value: "Owner", label: "Restored", note: "The consultant whenever possible." },
      { value: "Fast", label: "Admin", note: "Documents are not a philosophy." },
      { value: "Serious", label: "Guarantee", note: "A partner will enter if needed." },
    ],
    essayKicker: "Tone",
    essayTitle: "You do not need to perform urgency. You need to name the date.",
    essayBody:
      "‘ASAP’ is not a fact. ‘The licence expires on Thursday’ is a fact. Write the second. We are a quiet house. We move quickly when the sentence is true.",
    essayPoints: [
      "Client Enquiries is for a new or widening relationship.",
      "Hire Talent is for a new vacancy.",
      "Request a Consultation if you want a first meeting, not support.",
      "WhatsApp is for logistics once an owner exists.",
    ],
    closeTitle: "Opening a file, not holding one?",
    closeBody: "Request a Consultation — the first meeting.",
    closeCta: "Request a consultation",
    closeTo: "/contact/$slug",
    closeParams: { slug: "request-consultation" },
  }),
  briefing({
    slug: "submit-a-cv",
    label: "Submit a CV",
    category: "support",
    desc: "Confidential candidate registration",
    form: true,
    eyebrow: "Support · 03",
    title: "A CV is a starting document. Register it as one.",
    standfirst:
      "Submit your CV confidentially to open a candidate file with H-Hunters. We match professionals to executive, corporate, hospitality, real estate and private household mandates — and we contact you only when a live brief fits. This is not a job board and not a blast list.",
    image: photos.documentsDesk,
    imageAlt: "A CV treated as a confidential starting document",
    thesisKicker: "Register",
    thesisTitle: "Why we ask for a CV — and why we will not blast it.",
    thesisLeft:
      "A CV registration lets a consultant open a confidential file when a mandate matches your craft, geography and discretion requirements. It is not a subscription to every vacancy in the market. We read registrations to place people well — not to populate a database for marketing.",
    thesisRight:
      "Submit if you are a professional seeking executive, corporate, hospitality, real estate or private household roles across the UAE, GCC, London corridor or international markets we staff. Do not use this desk for a live process already underway (use Candidate Enquiries), for joining the firm as an employee (see Careers under About), or for a general question (use FAQ or General Enquiries).",
    registerKicker: "Requirements",
    registerTitle: "What to include with your CV",
    register: [
      {
        title: "Current CV",
        body: "PDF preferred. True, dated, and readable. Remove roles you no longer want discussed.",
      },
      {
        title: "Location & mobility",
        body: "Where you are based, where you can start, and whether you will relocate.",
      },
      {
        title: "Confidentiality",
        body: "Who must not know — especially your current employer. Write this in the first lines.",
      },
      {
        title: "Craft & sectors",
        body: "The rooms you work in: hospitality, corporate, property, households, technical functions.",
      },
      {
        title: "What you refuse",
        body: "Live-in, travel load, sectors, or mandates you will not take. Better now than at offer.",
      },
    ],
    plateKicker: "Upload",
    plateTitle: "Submit your CV confidentially.",
    plateBody:
      "Complete the fields and attach your CV when your email client opens. One registration creates one file. Do not submit to every desk on this menu — it does not increase your chances.",
    plateImage: photos.writingNotes,
    plateAlt: "A registration being read by a person",
    measuresKicker: "After submission",
    measuresTitle: "What happens to your file",
    measures: [
      { value: "T+1", label: "Read", note: "A consultant reviews within one business day." },
      {
        value: "Match",
        label: "Only",
        note: "Contact when a live brief fits — not a weekly blast.",
      },
      {
        value: "Locked",
        label: "File",
        note: "Confidential by default. Your employer is not in the room.",
      },
      { value: "Person", label: "When live", note: "A named consultant — not an autoresponder." },
    ],
    essayKicker: "Privacy",
    essayTitle: "How your data is held",
    essayBody:
      "Your CV and personal data are held confidentially for recruitment matching only. We do not sell lists, share files with clients without your consent, or use your registration for marketing. You may request correction or closure of your file at any time by writing to Candidate Enquiries with your name and the email you used to register.",
    essayPoints: [
      "A consultant reads your registration within one business day.",
      "Your file is opened — not added to a broadcast list.",
      "You are contacted only when a live mandate matches your craft and geography.",
      "If nothing matches, you will not receive theatre — silence is preferable to unsuitable roles.",
    ],
    closeTitle: "Want a first meeting rather than a file?",
    closeBody: "Request a Consultation — when a conversation is the right first step.",
    closeCta: "Request a consultation",
    closeTo: "/contact/$slug",
    closeParams: { slug: "request-consultation" },
  }),
  briefing({
    slug: "request-consultation",
    label: "Request a Consultation",
    category: "support",
    desc: "The first meeting",
    form: true,
    eyebrow: "Support · 04",
    title: "Ninety minutes. A brief. Someone who can close.",
    standfirst:
      "A consultation is a working meeting, not a capabilities tour. Bring the decision, the constraint, and the person who can say yes. We will bring a view on the model — and whether we should decline. That is the useful first hour.",
    image: photos.meetingRoomEmpty,
    imageAlt: "A room prepared for a first working meeting",
    thesisKicker: "Meeting",
    thesisTitle: "We protect the diary the way we protect a shortlist.",
    thesisLeft:
      "Tell us the subject, the city, and three times that could work. Tell us who will be in the room. We will not book a partner for a conversation that a consultant should hold, and we will not send a consultant to a conversation that needs a decline from a partner.",
    thesisRight:
      "Consultations happen in Port Saeed, in your office, or on a line that is boringly reliable. Household clients may request a quieter arrangement. We do not perform a showroom. We sit down and see whether there is work.",
    registerKicker: "Bring",
    registerTitle: "What makes a consultation worth the hour",
    register: [
      {
        title: "A decision",
        body: "What you are trying to settle — even if the answer might be ‘not yet’.",
      },
      { title: "A closer", body: "Someone who can accept or refuse a model." },
      { title: "A constraint", body: "The fact that will punish a naïve plan." },
      { title: "A time", body: "GST first. We will move for London or the region when needed." },
      {
        title: "No tour",
        body: "If you want a capabilities walk-through, say so — we may still decline it.",
      },
    ],
    plateKicker: "After",
    plateTitle: "You will leave with a written view.",
    plateBody:
      "A model, a no, or a request for a proper brief. We do not leave a first meeting as a warm fog. If we need a second meeting, we will say why. If we do not, we will say that too.",
    plateImage: photos.execMeetingRoom2,
    plateAlt: "The room after a working conversation",
    measuresKicker: "The diary",
    measuresTitle: "How a consultation is held",
    measures: [
      { value: "90", label: "Minutes", note: "Enough for a decision, not a tour." },
      { value: "GST", label: "Default", note: "Other clocks by arrangement." },
      { value: "Quiet", label: "Households", note: "A different arrival if you need it." },
      { value: "Written", label: "After", note: "A view, not a fog." },
    ],
    essayKicker: "Related",
    essayTitle: "A consultation is not a search, a map, or a registration.",
    essayBody:
      "If you already know you need a hire, a map, or a CV on file, use those desks. This page is for the hour before the product has a name. It is a privilege we do not waste. Neither should you.",
    essayPoints: [
      "Hire Talent if the vacancy is already clear.",
      "Consultancy Enquiry if the system is already named.",
      "Dubai or London if you are really asking for a city diary.",
      "FAQ if the question is already answered.",
    ],
    closeTitle: "A question we have already written down?",
    closeBody: "Frequently Asked Questions — the register before the letter.",
    closeCta: "Frequently asked questions",
    closeTo: "/contact/$slug",
    closeParams: { slug: "frequently-asked-questions" },
  }),
  briefing({
    slug: "frequently-asked-questions",
    label: "Frequently Asked Questions",
    category: "support",
    desc: "The register before the letter",
    form: true,
    eyebrow: "Support · 05",
    title: "The questions we are asked. The answers we will still sign.",
    standfirst:
      "A short register — not a maze of accordion theatre. If your question is not here, write. If it is here, you may still write: a fact that changes the answer is more useful than a repeated generalisation.",
    image: photos.lawLibrary,
    imageAlt: "Answers written so they can still be signed",
    thesisKicker: "Register",
    thesisTitle: "We would rather answer a true exception than a false generality.",
    thesisLeft:
      "These are the questions that arrive every week. The answers are the firm’s, not a scriptwriter’s. They will not cover a politically exposed household, a ministry brief, or a market we have not worked this year. Those need a letter.",
    thesisRight:
      "Use the form if your situation changes the sentence. Use the other desks if you already know the product. This page exists to save you an hour — not to stop you from speaking to a person.",
    registerKicker: "The register",
    registerTitle: "Questions, answered as we would in the room",
    register: [
      {
        title: "How fast do you reply?",
        body: "A consultant within one business day. Faster when a live offer or licence is moving.",
      },
      {
        title: "Do you work retained only?",
        body: "Retained is the default for search. Volume, contract and RPO are different products — we will name them.",
      },
      {
        title: "Will you send my CV everywhere?",
        body: "No. Confidential by default. You are not a blast.",
      },
      {
        title: "Do you staff private homes?",
        body: "Yes — as an institution, not as a casual rota. Discretion is the product.",
      },
      {
        title: "Can you guarantee a hire?",
        body: "We guarantee our work commercially. We do not guarantee a market that cannot supply the brief.",
      },
    ],
    plateKicker: "Still write",
    plateTitle: "A FAQ is a starting note, not a wall.",
    plateBody:
      "If you are a journalist, use Media. If you are a candidate in a live process, use Candidate Enquiries. If you are opening a vacancy, use Hire Talent. The form on this page is for the question that did not fit.",
    plateImage: photos.deskDetail,
    plateAlt: "A desk that still takes the exception",
    measuresKicker: "The desk",
    measuresTitle: "How FAQ notes are treated",
    measures: [
      { value: "T+1", label: "Reply", note: "If you write after reading." },
      { value: "Routed", label: "Desk", note: "We will move a misplaced product question." },
      { value: "Signed", label: "Answers", note: "These sentences are the firm’s." },
      { value: "Short", label: "Page", note: "A maze would be a different house." },
    ],
    essayKicker: "Limits",
    essayTitle: "We will not answer a live search on a public page.",
    essayBody:
      "Nothing here is a comment on a mandate you think you recognise. If you need that conversation, it is private, and it has an owner. Write to Client Support or Candidate Enquiries with the file in the first line.",
    essayPoints: [
      "General Enquiries remains the principal public desk.",
      "Dubai holds the clock.",
      "Jobs and Talent remain the candidate register.",
      "About holds the philosophy these answers come from.",
    ],
    closeTitle: "Still the right next step: a person.",
    closeBody: "General Enquiries if you do not want to choose a desk. We will choose it with you.",
    closeCta: "General enquiries",
    closeTo: "/contact",
  }),
];

export function getAboutPage(slug: string): FirmBriefingData | undefined {
  const page = aboutPages.find((p) => p.slug === slug);
  return page && isBriefing(page) ? page : undefined;
}

export function getContactPage(slug: string): FirmBriefingData | undefined {
  const page = contactPages.find((p) => p.slug === slug);
  return page && isBriefing(page) ? page : undefined;
}

export function relatedFirmPages(kind: FirmKind, slug: string, n = 3): FirmBriefingData[] {
  const all = (kind === "about" ? aboutPages : contactPages).filter(isBriefing);
  const current = all.find((p) => p.slug === slug);
  if (!current) return all.slice(0, n);
  const same = all.filter((p) => p.category === current.category && p.slug !== slug);
  const rest = all.filter((p) => p.category !== current.category && p.slug !== slug);
  return [...same, ...rest].slice(0, n);
}

export function firmCategory(kind: FirmKind, id: string): FirmCategory | undefined {
  return (kind === "about" ? aboutCategories : contactCategories).find((c) => c.id === id);
}
