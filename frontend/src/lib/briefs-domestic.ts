import { studio as s } from "./studio";
import type { ExecBrief, ExecBlock } from "./briefs-types";

function brief(id: string, blocks: ExecBlock[]): ExecBrief {
  return { id, blocks };
}

export const domesticBriefs: ExecBrief[] = [
  brief("domestic-estate-manager", [
    {
      type: "layers",
      kicker: "Estate operating model",
      title: "An estate is a small company with a front door",
      layers: [
        { band: "Principal", name: "The standard", copy: "What 'ready' means in this house — hours, privacy, guests, travel. Written." },
        { band: "House", name: "The departments", copy: "Culinary, service, maintenance, grounds, security — interfaces, not rival courts." },
        { band: "Office", name: "Vendors and money", copy: "Who may commit spend, how contractors are chosen, how the family office is briefed." },
        { band: "Circuit", name: "Other properties", copy: "If there is a second house, a yacht, or a season abroad, the estate manager is a logistics director." },
      ],
    },
    {
      type: "principles",
      kicker: "How we hire this seat",
      title: "Estate management is general management",
      principles: [
        { title: "P&L fluency", copy: "They can read a household budget and say no to a pretty invoice." },
        { title: "Staff leadership", copy: "They have run people, not only 'been in service'. Turnover is a management outcome." },
        { title: "Discretion protocol", copy: "Devices, guests, staff rooms, and what is never discussed — practised, not claimed." },
      ],
    },
    {
      type: "questions",
      kicker: "Principal questions",
      title: "What changes the shortlist",
      questions: [
        { q: "Is this a single residence or a portfolio of places?", why: "The craft is different. We will not pretend otherwise." },
        { q: "Who does the estate manager report to when the family disagrees?", why: "Split principals without a rule produce a short tenure." },
        { q: "What must be true in the first thirty days?", why: "We design the trial around that, not around 'see how we get on'." },
      ],
    },
  ]),

  brief("domestic-house-manager", [
    {
      type: "drivers",
      kicker: "Why this role exists",
      title: "The house as a daily production",
      drivers: [
        { mark: "01", label: "Rhythm", copy: "Wake-up, service, maintenance windows, and the hour the house must be silent." },
        { mark: "02", label: "Standards", copy: "What 'done' looks like in rooms, linen, and the table — taught, not telepathic." },
        { mark: "03", label: "People", copy: "A team that does not wait to be asked twice. The house manager is a supervisor." },
        { mark: "04", label: "Exceptions", copy: "Guests, illness, travel — the plan for when the plan breaks." },
      ],
    },
    {
      type: "ladder",
      kicker: "A day, designed",
      title: "How we test a house manager in the work",
      rungs: [
        { stage: "Brief", title: "Standing orders", copy: "We write how this house actually runs before the interviews." },
        { stage: "Walk", title: "The property as a system", copy: "They walk the house and tell us what is missing. That answer is the interview." },
        { stage: "Trial", title: "A designed week", copy: "Service, staff direction, a vendor, a small crisis. Judged against the orders." },
        { stage: "Hold", title: "The first month", copy: "A review with the principal that is as structured as the search." },
      ],
    },
    {
      type: "tension",
      kicker: "The usual bind",
      title: "Service versus management",
      pairs: [
        { left: "Doing the work", right: "Running the people who do it", resolution: "If the house needs a working manager, we say so. If it needs a director, we will not hire a pair of hands in a better title." },
      ],
    },
  ]),

  brief("domestic-personal-assistant", [
    {
      type: "yield",
      kicker: "How the role creates time",
      title: "From noise to a principal who can think",
      steps: [
        { from: "Inbox", to: "Decisions", how: "What only the principal should see, and what can be drafted." },
        { from: "Calendar", to: "A day that is true", how: "Travel, family, and work on one timeline — with buffers that survive reality." },
        { from: "Vendors", to: "A household that runs", how: "Follow-up as a craft: the thing that was promised actually happens." },
      ],
    },
    {
      type: "gates",
      kicker: "Trust gates",
      title: "A PA sits inside the private perimeter",
      gates: [
        { name: "Discretion", copy: "Prior households and why they ended. Gaps explained.", test: "References that name the closeness of the work" },
        { name: "Judgement", copy: "What they would not put in an email. The job is knowing the difference.", test: "Scenario interview" },
        { name: "Systems", copy: "They leave a file another person could pick up. Heroic memory is a risk." },
        { name: "Boundaries", copy: "Hours, travel, and what is not in the job — written, or the role will expand until it breaks." },
      ],
    },
    {
      type: "principles",
      kicker: "How we brief this seat",
      title: "Assistant, not ornament",
      principles: [
        { title: "The principal's real day", copy: "We shadow the calendar, not the job description." },
        { title: "One owner of the diary", copy: "Two people 'helping' with the calendar is how flights are missed." },
        { title: "Devices and access", copy: "Passwords, phones, and family groups are a security design." },
      ],
    },
  ]),

  brief("domestic-executive-assistant", [
    {
      type: "weights",
      kicker: "EA scorecard",
      title: "Private-office judgement, not diary decoration",
      rows: [
        { criterion: "Priority architecture", weight: "25%", reading: "Can they protect thinking time and still land the operational day." },
        { criterion: "Written craft", weight: "20%", reading: "Notes, briefs, and correspondence the principal would sign." },
        { criterion: "Stakeholder map", weight: "20%", reading: "Family office, board, household, and which doors they may open." },
        { criterion: "Travel as a project", weight: "15%", reading: "Itineraries that survive a change of mind." },
        { criterion: "Confidentiality under social pressure", weight: "20%", reading: "What they do when a friend of the house asks a question they should not answer." },
      ],
    },
    {
      type: "paths",
      kicker: "Two EA shapes",
      title: "Business-facing versus household-facing",
      left: {
        eyebrow: "Business",
        heading: "The office that travels",
        copy: "Board packs, investor diaries, and a principal who is a public operator. The household is a constraint, not the job.",
        points: ["Document control", "Meeting architecture", "Gatekeeping that people respect", "Travel with a work room"],
      },
      right: {
        eyebrow: "Private",
        heading: "The life that must remain private",
        copy: "Family, residences, and a principal who does not want a corporate EA culture in the house.",
        points: ["Household interfaces", "Medical and school logistics", "Guest protocol", "A lighter paper trail"],
      },
    },
    {
      type: "questions",
      kicker: "Before we search",
      title: "Questions that prevent a mis-hire",
      questions: [
        { q: "Will this EA sit in the family office, the house, or both?", why: "The commute of loyalty is the usual failure." },
        { q: "Who else thinks they run the diary?", why: "We need a single owner, even if others contribute." },
      ],
    },
  ]),

  brief("domestic-private-chef", [
    {
      type: "film",
      kicker: "The kitchen as a private restaurant",
      title: "Cuisine is a brief, a store, and a service hour",
      frames: [
        { image: s.domChef, alt: "Private kitchen prepared for service", caption: "The pass" },
        { image: s.hospDining, alt: "Dining room set", caption: "The room" },
        { image: s.domService, alt: "Service preparation", caption: "The timing" },
        { image: s.domHouse, alt: "The house the kitchen serves", caption: "The household" },
      ],
    },
    {
      type: "principles",
      kicker: "How we hire a private chef",
      title: "Taste is necessary. Operations are the job.",
      principles: [
        { title: "The brief is medical and cultural", copy: "Allergies, faith, fasting, children, and what is never served — written." },
        { title: "A kitchen that can be inspected", copy: "Ordering, waste, and hygiene a principal would not be embarrassed by." },
        { title: "Service, not restaurant ego", copy: "They cook for this table. Tasting menus that ignore the house fail." },
      ],
    },
    {
      type: "heat",
      kicker: "Where private kitchens fail",
      title: "Where the private kitchen breaks",
      rows: [
        { axis: "No written menu cycle", level: "high" },
        { axis: "Spend without a budget owner", level: "high" },
        { axis: "Conflict with service staff", level: "mid" },
        { axis: "Inability to scale for guests", level: "mid" },
        { axis: "Dietary discipline under pressure", level: "high" },
      ],
    },
  ]),

  brief("domestic-butler", [
    {
      type: "ladder",
      kicker: "Service sequence",
      title: "Butlering is choreography with a memory",
      rungs: [
        { stage: "House", title: "Know the rooms", copy: "What is used, what is precious, what is never touched." },
        { stage: "People", title: "Know the principals", copy: "Preferences that would be rude to ask twice." },
        { stage: "Occasion", title: "Know the hour", copy: "Breakfast, guests, formal service — different crafts sharing one person." },
        { stage: "Close", title: "Leave no trace of effort", copy: "The standard is that it happened, and nobody had to manage it." },
      ],
    },
    {
      type: "split",
      kicker: "The craft, seen",
      title: "Front of house in a private setting.",
      lead: "We watch how a butler occupies a room: anticipation without hovering, silver and wardrobe as specified, and manners toward the rest of the staff. Polish that undermines a housekeeper will not last.",
      image: s.domButler,
      imageAlt: "Butler service setting",
      items: [
        { title: "Anticipation with boundaries", copy: "They notice. They do not hover. We watch for both failures." },
        { title: "The house, not a hotel", copy: "Silver, wine and wardrobe as this principal lives — not a five-star impersonation." },
        { title: "Team manners", copy: "Service is a company. A courtier who creates factions is a misfire." },
      ],
    },
    {
      type: "principles",
      kicker: "What we test",
      title: "Silence is a skill",
      principles: [
        { title: "Anticipation with boundaries", copy: "They notice without hovering. We watch for both failures." },
        { title: "Silver, wine, wardrobe — as specified", copy: "We hire to the actual house, not to a hotel standard that does not fit." },
        { title: "Team manners", copy: "A butler who undermines the housekeeper will not last, however polished." },
      ],
    },
  ]),

  brief("domestic-housekeeper", [
    {
      type: "drivers",
      kicker: "The work",
      title: "Housekeeping is a standard you can walk",
      drivers: [
        { mark: "A", label: "Rooms", copy: "What 'finished' looks like in a principal suite versus a guest room." },
        { mark: "B", label: "Textiles", copy: "Linen cycles, wardrobe care, and what is sent out." },
        { mark: "C", label: "Products and surfaces", copy: "The house has a chemistry. Improvisation damages it." },
        { mark: "D", label: "Trust", copy: "They are in private rooms. References must be boringly thorough." },
      ],
    },
    {
      type: "gates",
      kicker: "Trial design",
      title: "We do not hire on a conversation about cleaning",
      gates: [
        { name: "Walk of shame", copy: "They walk a room and name what is wrong. Taste is visible.", test: "Observation notes" },
        { name: "Pace", copy: "A housekeeper who cannot finish a floor in the time the house allows is a misfit, however meticulous." },
        { name: "Team", copy: "If there is a supervisor or a couple, we test the manners under a second pair of eyes." },
        { name: "Live-in reality", copy: "Rooms, time off, and devices — written, or the role will sour." },
      ],
    },
    {
      type: "film",
      kicker: "The house, kept",
      title: "Quiet evidence of the craft",
      frames: [
        { image: s.domHousekeeper, alt: "Housekeeping preparation", caption: "The work" },
        { image: s.domLinen, alt: "Linen room", caption: "Textiles" },
        { image: s.domHouse, alt: "Principal interior", caption: "The rooms" },
        { image: s.domEstate, alt: "The residence", caption: "The setting" },
      ],
    },
  ]),

  brief("domestic-laundry-specialist", [
    {
      type: "yield",
      kicker: "Textile value chain",
      title: "From hamper to a wardrobe that lasts",
      steps: [
        { from: "Intake", to: "Sort", how: "Fibre, colour, principal — the rules that prevent expensive mistakes." },
        { from: "Sort", to: "Process", how: "In-house versus atelier. Who decides, and how stains are logged." },
        { from: "Process", to: "Finish", how: "Pressing, hanging, and the way a principal finds things." },
        { from: "Finish", to: "Record", how: "What went out, what came back, what is damaged." },
      ],
    },
    {
      type: "ladder",
      kicker: "Craft sequence",
      title: "Laundry as conservation, not a utility",
      rungs: [
        { stage: "Read", title: "The garment", copy: "They can explain what they would not put in a machine." },
        { stage: "Choose", title: "The method", copy: "A reason, not a habit." },
        { stage: "Finish", title: "The standard of the house", copy: "How shirts hang in this wardrobe, not in a hotel." },
        { stage: "Protect", title: "The inventory", copy: "Seasonal storage and the pieces that need a specialist." },
      ],
    },
    {
      type: "heat",
      kicker: "Failure heat",
      title: "Where textile programmes fail",
      rows: [
        { axis: "No log of outgoing pieces", level: "high" },
        { axis: "Mixed household and guest linen without rules", level: "mid" },
        { axis: "Ironing as an afterthought in the job spec", level: "high" },
        { axis: "Atelier relationship unmanaged", level: "mid" },
      ],
    },
  ]),

  brief("domestic-domestic-supervisor", [
    {
      type: "layers",
      kicker: "Supervisory architecture",
      title: "The layer between the house manager and the rooms",
      layers: [
        { band: "Plan", name: "The day's work", copy: "Who is on which floor, what must be finished before the principal returns." },
        { band: "Standard", name: "The inspection", copy: "They can walk a room and train to the standard, not merely nag." },
        { band: "People", name: "The team", copy: "Leave, conflict, and the quiet person who is actually carrying the house." },
        { band: "Up", name: "The report", copy: "What the house manager needs to know — exceptions, not a novel." },
      ],
    },
    {
      type: "weights",
      kicker: "Supervisor scorecard",
      title: "We hire a trainer, not a snitch",
      rows: [
        { criterion: "Craft credibility", weight: "30%", reading: "They have done the work well enough that the team will accept instruction." },
        { criterion: "Fairness under pressure", weight: "25%", reading: "How they speak about staff who are not in the room." },
        { criterion: "Planning", weight: "25%", reading: "A house that is ready without heroics." },
        { criterion: "Discretion", weight: "20%", reading: "They see everything. They repeat nothing." },
      ],
    },
    {
      type: "questions",
      kicker: "Household design",
      title: "When this role is the right layer",
      questions: [
        { q: "Is the house large enough that the manager cannot also inspect rooms?", why: "If not, you may want a working house manager, not a supervisor plus a director." },
        { q: "Will the supervisor live in, and with what authority after hours?", why: "Night authority without a written rule becomes a personality contest." },
      ],
    },
  ]),

  brief("domestic-household-couple", [
    {
      type: "paths",
      kicker: "Two crafts, one household",
      title: "A couple is a joint operating model",
      left: {
        eyebrow: "Inside",
        heading: "House and service",
        copy: "Rooms, table, laundry, the front door. The person the principal sees.",
        points: ["Daily standard", "Guest service", "Confidentiality", "The rhythm of the house"],
      },
      right: {
        eyebrow: "Outside / technical",
        heading: "Property and movement",
        copy: "Maintenance, grounds, driving, vendors. The person who keeps the machine working.",
        points: ["Preventive maintenance", "Contractor control", "Security of access", "Cover when the other is off"],
      },
    },
    {
      type: "tension",
      kicker: "The couple problem",
      title: "Two employees, one relationship",
      pairs: [
        { left: "You hire both", right: "You may need to keep one", resolution: "Contracts and a conversation about what happens if only one works out — before they move in." },
        { left: "Shared rest", right: "Cover", resolution: "Time off that coincides is a gift to them and a risk to you. We design the roster." },
      ],
    },
    {
      type: "principles",
      kicker: "How we search",
      title: "Two references, two scorecards",
      principles: [
        { title: "Assess separately", copy: "A charming pair can hide one weak craft. We interview the work, not the marriage." },
        { title: "Live-in design", copy: "Accommodation, privacy, and guests of staff — written." },
        { title: "One reporting line", copy: "They should not each have a different principal in the family." },
      ],
    },
  ]),

  brief("domestic-family-office-staff", [
    {
      type: "layers",
      kicker: "The office inside the life",
      title: "Family-office support is neither PA nor butler",
      layers: [
        { band: "Principal", name: "Private logistics", copy: "Travel, medical, residences — the life administration a FO should not improvise." },
        { band: "House", name: "Interface with domestic", copy: "Who briefs the estate, who holds vendor contracts, who pays." },
        { band: "Office", name: "Light secretariat", copy: "Document control, appointments, and the discipline of a file." },
        { band: "Wall", name: "What they never see", copy: "Investment decisions stay in the FO. We write the wall." },
      ],
    },
    {
      type: "split",
      kicker: "The desk",
      title: "This seat fails when it becomes a second family office.",
      lead: "We hire people who can run complexity without collecting power. The job is coordination and discretion — not becoming the unofficial chief of staff.",
      image: s.foDesk,
      imageAlt: "Family office working desk",
      items: [
        { title: "Scope in writing", copy: "What they own, what they route, what they must not touch." },
        { title: "Information hygiene", copy: "Where files live, who has access, how devices are handled." },
        { title: "Cover", copy: "The role cannot be a single point of failure for the family's week." },
      ],
    },
    {
      type: "gates",
      kicker: "Trust gates",
      title: "Closer to the money than most household roles",
      gates: [
        { name: "Background", copy: "The same seriousness as a private-bank hire, scaled to access.", test: "Checks complete" },
        { name: "References from principals", copy: "Not only from other staff.", test: "Named households" },
        { name: "Scenario: pressure", copy: "A relative asking for information they should not have.", test: "Judgement recorded" },
      ],
    },
  ]),

  brief("domestic-nanny", [
    {
      type: "principles",
      kicker: "Care as a professional practice",
      title: "A nanny is judged in the unobserved hour",
      principles: [
        { title: "Safeguarding first", copy: "Checks, references, and a household that will not treat this as optional." },
        { title: "The parents' philosophy, written", copy: "Sleep, food, screens, discipline, language — not discovered in month two." },
        { title: "Partnership, not a third parent war", copy: "We look for people who can work with parents, not replace them in the politics of the house." },
      ],
    },
    {
      type: "horizon",
      kicker: "The child changes; the role must",
      title: "Tenure that matches the years ahead",
      near: { title: "This year", copy: "Routine, attachment, and the practical week (school runs, travel)." },
      mid: { title: "The next stage", copy: "Whether this person can grow with the child, or whether a governess / tutor model is coming." },
      far: { title: "Exit with dignity", copy: "Children remember how people leave. We plan handovers." },
    },
    {
      type: "tension",
      kicker: "The household tension",
      title: "Care versus the rest of the staff",
      pairs: [
        { left: "The children's needs", right: "The house's service hours", resolution: "A nanny who is also the housekeeper is two jobs. We will say so if the brief is that." },
        { left: "Family intimacy", right: "Professional boundary", resolution: "Live-in arrangements need written rest, devices, and guests." },
      ],
    },
  ]),

  brief("domestic-governess", [
    {
      type: "ladder",
      kicker: "Educational sequence",
      title: "A governess is a curriculum with manners",
      rungs: [
        { stage: "Child", title: "Who they are", copy: "Age, languages, temperament, and what school expects." },
        { stage: "Home", title: "What the house believes", copy: "Values, faith, screens, and the role of other staff." },
        { stage: "Programme", title: "The week as a school", copy: "Lessons, cultural hours, outdoor time — a timetable a parent can see." },
        { stage: "Bridge", title: "The actual school", copy: "If there is one, the governess supports it; they do not compete with it." },
      ],
    },
    {
      type: "questions",
      kicker: "Principal questions",
      title: "Governess versus nanny versus tutor",
      questions: [
        { q: "Is the need pastoral, academic, or both?", why: "The hire is different. Mixing them without naming it produces a frustrated specialist." },
        { q: "Which languages must be lived, not merely taught?", why: "A language in the nursery is a person, not an app." },
        { q: "How will success be reviewed?", why: "Without a termly conversation, the role becomes atmosphere." },
      ],
    },
    {
      type: "principles",
      kicker: "How we assess",
      title: "Education is evidenced",
      principles: [
        { title: "A portfolio of work", copy: "How they have taught, not only where they have lived." },
        { title: "Safeguarding identical to nanny", copy: "Closer to the child is not a reason for lighter checks." },
        { title: "Fit with parents as educators", copy: "Conflicting theories of childhood will not be solved by charm." },
      ],
    },
  ]),

  brief("domestic-private-tutor", [
    {
      type: "weights",
      kicker: "Tutor decision matrix",
      title: "We hire for the syllabus the child actually faces",
      rows: [
        { criterion: "Subject mastery at the required level", weight: "35%", reading: "Exam board, year, and the gap — not a general 'good with children'." },
        { criterion: "Diagnosis", weight: "20%", reading: "Can they explain what is not working in the current learning, in one page." },
        { criterion: "Relationship", weight: "20%", reading: "A child who will work with them. Forced hours are expensive theatre." },
        { criterion: "Reporting to parents", weight: "15%", reading: "Progress without grade inflation or blame." },
        { criterion: "Logistics", weight: "10%", reading: "Travel, holidays, and whether this is a term or a year." },
      ],
    },
    {
      type: "split",
      kicker: "The study",
      title: "Tutoring is a designed hour, not a hovering adult.",
      lead: "We match the exam, the child, and the household's appetite for a programme. A tutor who becomes an unofficial governess without a brief will fail both jobs.",
      image: s.tutorStudy,
      imageAlt: "Private study prepared for tutoring",
      items: [
        { title: "Goal in writing", copy: "A grade, a skill, a language — with a review date." },
        { title: "School alignment", copy: "If there is a school, we speak to it or we accept the conflict." },
        { title: "Safeguarding", copy: "Same standard as any adult working alone with a child." },
      ],
    },
    {
      type: "horizon",
      kicker: "Programme horizon",
      title: "Intensive, term, or accompanying",
      near: { title: "Exam block", copy: "A defined number of weeks. Success is the paper, then the relationship ends cleanly." },
      mid: { title: "The school year", copy: "A weekly architecture that does not exhaust the child." },
      far: { title: "A travelling household", copy: "Curriculum continuity across residences — a different hire." },
    },
  ]),

  brief("domestic-chauffeur", [
    {
      type: "compass",
      kicker: "Mobility as a household system",
      title: "Four problems that look like 'a driver'",
      quadrants: [
        { pole: "Airport", title: "The landing is the job", copy: "Timing, luggage, and a cabin that is ready after a long haul — not a person with a car." },
        { pole: "Corporate", title: "The diary is the job", copy: "Multiple principals, waiting, and discretion in a business district." },
        { pole: "Private", title: "The family is the job", copy: "Schools, clinics, and a standard of quiet that staff must keep." },
        { pole: "Distance", title: "The road is the job", copy: "Fatigue, routing, and a vehicle prepared for hours, not minutes." },
      ],
    },
    {
      type: "paths",
      kicker: "Two operating logics",
      title: "Household chauffeur versus corporate mobility",
      left: {
        eyebrow: "Household",
        heading: "One family, many journeys",
        copy: "The chauffeur is part of the staff. Standing orders, school runs, and a principal who expects recognition without conversation.",
        points: ["Written hours", "Vehicle as a household asset", "Cover when off", "Interface with security"],
      },
      right: {
        eyebrow: "Corporate",
        heading: "A service level, many passengers",
        copy: "Named cars, SLAs, and a dispatcher. The passenger should not have to manage the driver.",
        points: ["Booking protocol", "Night and airport surge", "Backup vehicle", "Incident reporting"],
      },
    },
  ]),

  brief("domestic-gardener", [
    {
      type: "map",
      kicker: "The grounds as a programme",
      title: "Landscape is a calendar, not a weekend hobby",
      cells: [
        { region: "Climate", title: "This latitude", copy: "What actually lives here through the summer — not an imported English fantasy without water discipline." },
        { region: "Water", title: "Irrigation as a system", copy: "Timers, zones, and a failure that kills a garden in a week." },
        { region: "Structure", title: "Hardscape and trees", copy: "What a gardener maintains versus what a contractor must do." },
        { region: "Use", title: "How the family inhabits it", copy: "Children, events, privacy from the road — the brief for the planting." },
      ],
    },
    {
      type: "horizon",
      kicker: "Seasons of a hold",
      title: "Gardens are judged in year three",
      near: { title: "Stabilise", copy: "Irrigation that works, dead material gone, a plan the principal can see." },
      mid: { title: "Character", copy: "A planting that matches how the house is used." },
      far: { title: "Succession of the garden", copy: "Trees, soil, and a written programme another gardener could continue." },
    },
    {
      type: "principles",
      kicker: "How we hire",
      title: "Craft over 'green fingers' as a personality",
      principles: [
        { title: "Walk the grounds", copy: "They tell us what is failing. That is the interview." },
        { title: "Chemical and water literacy", copy: "A household garden is not a farm; it is not a neglect either." },
        { title: "Team and contractors", copy: "Many 'gardeners' are coordinators. We name the actual craft required." },
      ],
    },
  ]),

  brief("domestic-maintenance-staff", [
    {
      type: "gates",
      kicker: "The plant as a risk register",
      title: "Maintenance is prevention with a log",
      gates: [
        { name: "Know the house", copy: "Plant room, water, power, HVAC, the things that fail at night.", test: "Walkthrough notes" },
        { name: "Preventive calendar", copy: "What is serviced when — not a culture of waiting for the leak.", test: "Calendar exists" },
        { name: "Vendor control", copy: "Who is called, with what authority, at what hour.", test: "Panel and after-hours rule" },
        { name: "Close-out", copy: "A job is not done until the principal's life is undisturbed and the file is updated." },
      ],
    },
    {
      type: "split",
      kicker: "The plant room",
      title: "This role is engineering manners in a private house.",
      lead: "We hire people who can keep systems alive without turning the residence into a building site. Access, noise, and how they speak to other staff are part of the craft.",
      image: s.plantRoom,
      imageAlt: "Ordered villa plant room",
      flip: true,
      items: [
        { title: "Silent competence", copy: "Work timed to the household rhythm." },
        { title: "Safety", copy: "Water, electricity, rooftop — a DIY culture is a liability." },
        { title: "The log", copy: "What was done, with what parts, so the next person is not guessing." },
      ],
    },
    {
      type: "drivers",
      kicker: "Why houses suffer",
      title: "The usual maintenance failures",
      drivers: [
        { mark: "01", label: "No owner", copy: "Everyone calls a different contractor." },
        { mark: "02", label: "Reactive only", copy: "Filters, grout, and drains wait until they announce themselves." },
        { mark: "03", label: "Keys without a log", copy: "Access is a security incident waiting for a date." },
        { mark: "04", label: "Pretty over working", copy: "A house that photographs well and fails in August." },
      ],
    },
  ]),

  brief("domestic-security-personnel", [
    {
      type: "heat",
      kicker: "Threat and friction",
      title: "Private security is a judgement about risk, not a uniform",
      rows: [
        { axis: "Principal profile and public exposure", level: "high" },
        { axis: "Residence permeability (staff, guests, vendors)", level: "high" },
        { axis: "Travel and school runs", level: "high" },
        { axis: "Digital / social leakage", level: "mid" },
        { axis: "Over-security that damages family life", level: "mid" },
      ],
    },
    {
      type: "layers",
      kicker: "Protection architecture",
      title: "Layers before a person with an earpiece",
      layers: [
        { band: "Place", name: "The house as a perimeter", copy: "Access, lighting, cameras that someone actually watches, vendors." },
        { band: "People", name: "Who is allowed close", copy: "Staff vetting is security. A close-protection officer cannot compensate for an unvetted household." },
        { band: "Movement", name: "Journeys", copy: "Routes, vehicles, and when a chauffeur is also a security decision." },
        { band: "Officer", name: "The human layer", copy: "Close protection that can be silent in a restaurant and decisive in a car park." },
      ],
    },
    {
      type: "gates",
      kicker: "Hiring gates",
      title: "We will not dress up a bouncer",
      gates: [
        { name: "Licensing and history", copy: "The legal right to work this craft, and a career that can be read.", test: "Checks complete" },
        { name: "Judgement", copy: "When not to escalate. Families remember the officer who created a scene." },
        { name: "Fit with the house", copy: "They can work with a butler and a nanny without turning the hall into a checkpoint." },
        { name: "The brief", copy: "A written threat picture. Without it, you are buying a costume." },
      ],
    },
  ]),

  brief("domestic-caregiver", [
    {
      type: "tension",
      kicker: "The care bind",
      title: "Dignity and safety in a private house",
      pairs: [
        { left: "Independence", right: "Risk", resolution: "We write what the person still does themselves, and what is no longer safe to leave to chance." },
        { left: "Family love", right: "Professional hours", resolution: "Care that is also 'just family' without a roster is how caregivers burn out and mistakes happen." },
      ],
    },
    {
      type: "principles",
      kicker: "How we hire care",
      title: "Clinical manners without turning the house into a ward",
      principles: [
        { title: "The care plan is the job description", copy: "Mobility, medication, nights, cognition — specified by a professional, not guessed in interview." },
        { title: "References from care, not only from hospitality", copy: "Kindness is necessary. So is competence at 3 a.m." },
        { title: "The rest of the staff", copy: "A caregiver who cannot work with a chef and a housekeeper will isolate the person they are there to help." },
      ],
    },
    {
      type: "horizon",
      kicker: "Care changes",
      title: "The role you hire in January may be wrong in November",
      near: { title: "Stabilise the week", copy: "A roster, a handover book, and a named clinician if needed." },
      mid: { title: "Review the plan", copy: "A scheduled conversation, not a crisis, to change the support." },
      far: { title: "If needs deepen", copy: "Whether the house can still be the right place — a family decision we will not pretend is staffing." },
    },
  ]),

  brief("domestic-elderly-care", [
    {
      type: "layers",
      kicker: "Later-life support at home",
      title: "An elderly-care household is a designed environment",
      layers: [
        { band: "Person", name: "What they still want from the day", copy: "Meals, walks, correspondence, faith — the life, not only the tasks." },
        { band: "Clinical", name: "What must be medically true", copy: "Medication, mobility, cognition, nights. We do not freelance this." },
        { band: "House", name: "What the building must allow", copy: "Stairs, bathrooms, light — sometimes the hire is also an adaptation." },
        { band: "Family", name: "Who decides", copy: "Adult children, spouses, and the person themselves. Ambiguous authority is the usual conflict." },
      ],
    },
    {
      type: "split",
      kicker: "The room",
      title: "The standard is a private life that still looks like a home.",
      lead: "We recruit for competence that can disappear into domestic manners: the person is not a patient in their own sitting room unless that is what they have chosen.",
      image: s.elderlySuite,
      imageAlt: "A dignified private sitting room for later-life care",
      items: [
        { title: "Continuity of faces", copy: "A rota of strangers is not care. We design cover without chaos." },
        { title: "The book", copy: "What happened on the last shift — medications, mood, what was eaten." },
        { title: "Dignity in the small things", copy: "Clothing, table, guests. The craft is in the details families notice." },
      ],
    },
    {
      type: "questions",
      kicker: "Family questions",
      title: "Ask these before a live-in advertisement",
      questions: [
        { q: "Is the need companionship, nursing, or both?", why: "Different people. Combining them without pay and rest designed in is how houses fail." },
        { q: "Who is the employer — the person, or the children?", why: "Pay, time off, and dismissal must have one authority." },
        { q: "What happens at night?", why: "Nights are a different job. Hoping is not a plan." },
      ],
    },
  ]),

  brief("domestic-yacht-crew", [
    {
      type: "film",
      kicker: "The vessel as a household",
      title: "Interior, deck, and the dock you return to",
      frames: [
        { image: s.domYacht, alt: "Superyacht interior prepared for guests", caption: "Interior" },
        { image: s.opsApron, alt: "Operations on the water's edge", caption: "Deck logic" },
        { image: s.domService, alt: "Service standard", caption: "Service" },
        { image: s.domChef, alt: "Galley craft", caption: "Galley" },
      ],
    },
    {
      type: "ladder",
      kicker: "Crewing sequence",
      title: "A yacht brief is a programme, not a hotel job with a view",
      rungs: [
        { stage: "Vessel", title: "The boat and the season", copy: "Size, flag, itinerary, and whether this is private or charter." },
        { stage: "Department", title: "Interior, deck, engineering, galley", copy: "We hire to the department, then to the etiquette of this owner." },
        { stage: "Papers", title: "STCW and the rest", copy: "Certificates that match the flag and the role — before anyone flies." },
        { stage: "Rotation", title: "The human system", copy: "Time on, time off, and what happens in a medical or family emergency ashore." },
      ],
    },
    {
      type: "heat",
      kicker: "Where yacht programmes fail",
      title: "Where the yacht programme breaks",
      rows: [
        { axis: "Owner brief never written", level: "high" },
        { axis: "Interior versus deck culture war", level: "mid" },
        { axis: "Certificates treated as paperwork to 'sort later'", level: "high" },
        { axis: "Rotation that looks good on a spreadsheet and destroys people", level: "high" },
        { axis: "Charter and private standards mixed", level: "mid" },
      ],
    },
  ]),

  brief("domestic-villa-staff", [
    {
      type: "map",
      kicker: "Villa as a complete house",
      title: "A villa team is a small organisation",
      cells: [
        { region: "In", title: "Housekeeping and service", copy: "The rooms and the table to a written standard." },
        { region: "Kitchen", title: "Cooking at villa scale", copy: "Family meals and the ability to expand for guests." },
        { region: "Out", title: "Pool, garden, gates", copy: "The plot is part of the house. Neglect shows from the road." },
        { region: "Keep", title: "Maintenance and security of access", copy: "Keys, contractors, the plant." },
        { region: "Move", title: "Driving and school runs", copy: "If required — specified, not assumed." },
        { region: "Lead", title: "Who is in charge when the family is away", copy: "A named person. Houses without this become rumours." },
      ],
    },
    {
      type: "drivers",
      kicker: "Villa-specific pressures",
      title: "Why villa staffing is not 'a maid and a driver'",
      drivers: [
        { mark: "01", label: "Absence", copy: "Families travel. The house must remain honest when nobody is watching." },
        { mark: "02", label: "Guests", copy: "Surges that the weekday team cannot absorb without a plan." },
        { mark: "03", label: "Compound", copy: "Staff accommodation on site is a community. It needs rules." },
        { mark: "04", label: "Multiple languages", copy: "The team must still share a standard." },
      ],
    },
    {
      type: "gates",
      kicker: "Team design",
      title: "We staff a villa as a roster, not a pile of CVs",
      gates: [
        { name: "Headcount vs hours", copy: "Live-in, live-out, weekly rest — the maths of a house that is always 'on'." },
        { name: "Lead role", copy: "House manager, couple, or rotating senior — named." },
        { name: "Cover", copy: "What happens when two people are off. Hope is not cover." },
        { name: "When away", copy: "Who inspects, who holds keys, who may enter." },
      ],
    },
  ]),
];
