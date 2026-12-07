/**
 * Page voice — hand-written headings for the templated page families.
 *
 * Capability, household-role and real-estate pages share one component vocabulary. Left to a
 * formula ("How a {role} is actually judged") every page in a family reads the same and the
 * grammar breaks on names like "Elderly Care Companion". Each page therefore owns its headings
 * here. The templates fall back to a neutral formula only if a slug has no entry.
 */

/* ------------------------------ capabilities ------------------------------ */

export type CapabilityVoice = {
  /** Performance-indicator band. */
  measured: string;
  /** Method spine. */
  method: string;
  /** What the engagement covers. */
  covers: string;
  /** Outcomes the client keeps. */
  outcome: string;
  /** Questions answered before engaging. */
  faq: string;
  /** Evidence from the field. */
  field: string;
  /** Related capabilities. */
  next: string;
};

export const capabilityVoice: Record<string, CapabilityVoice> = {
  "assessment-referencing": {
    measured: "What a defensible shortlist is tested against.",
    method: "Scorecard, conversation, reference, decision.",
    covers: "The evidence taken on every candidate.",
    outcome: "The file a hiring committee can stand behind.",
    faq: "What panels ask before they trust a score.",
    field: "Assessment, in the room where it happens.",
    next: "Where assessment leads next.",
  },
  "employer-branding": {
    measured: "How an employer brand shows up in the numbers.",
    method: "From what people say to what the brand can prove.",
    covers: "The surfaces a candidate actually reads.",
    outcome: "A brand story HR can defend and managers can repeat.",
    faq: "What leaders ask before investing in the brand.",
    field: "The brand at work on a real floor.",
    next: "Work that sits beside the brand.",
  },
  "interim-management": {
    measured: "How an interim proves value inside the first month.",
    method: "Arrive, stabilise, hand over.",
    covers: "The seats an interim can safely hold.",
    outcome: "The seat you hand to your permanent appointment.",
    faq: "What boards ask before an interim takes the chair.",
    field: "Interims in the seat.",
    next: "What follows an interim.",
  },
  "offer-onboarding": {
    measured: "How a landing is judged at day one hundred.",
    method: "From verbal yes to confirmed start.",
    covers: "Offer, paperwork, first day and first quarter.",
    outcome: "A new hire who arrives ready to work.",
    faq: "What hiring managers ask before the offer goes out.",
    field: "The first weeks, up close.",
    next: "Work that sits beside the landing.",
  },
  rpo: {
    measured: "RPO through the numbers a CFO reads.",
    method: "From requisition chaos to a running hiring desk.",
    covers: "Six workstreams the embedded team owns.",
    outcome: "What stays with you when the engagement ends.",
    faq: "What a talent lead asks before outsourcing hiring.",
    field: "An embedded team on a client's own stack.",
    next: "Other ways to scale hiring.",
  },
  "talent-mapping": {
    measured: "What a market map is worth in decisions.",
    method: "Naming the market, one layer at a time.",
    covers: "What a map of the talent market contains.",
    outcome: "A board-ready reading of the market.",
    faq: "What boards ask before commissioning a map.",
    field: "Maps used in real appointments.",
    next: "From the map to the search.",
  },
  "employee-relations": {
    measured: "How well-handled cases show up on paper.",
    method: "A hard conversation, taken in the right order.",
    covers: "Grievance, discipline, exit and the paperwork around them.",
    outcome: "A record you would be glad to show a tribunal.",
    faq: "What managers ask before a difficult conversation.",
    field: "Cases handled with care.",
    next: "Where employee relations connects.",
  },
  "hr-outsourcing": {
    measured: "The service levels the HR desk is held to.",
    method: "Handing over HR without a gap in service.",
    covers: "What we run, and what stays with you.",
    outcome: "Your leaders' time, handed back.",
    faq: "What a managing director asks before outsourcing HR.",
    field: "The HR desk in operation.",
    next: "Work that sits beside the HR desk.",
  },
  "international-recruitment": {
    measured: "How an overseas hire is judged on arrival.",
    method: "From a candidate abroad to a colleague in the country.",
    covers: "The corridor from sourcing to settling in.",
    outcome: "A hire who is legal, landed and staying.",
    faq: "What employers ask before hiring across borders.",
    field: "Cross-border hires at work.",
    next: "Work that sits beside cross-border hiring.",
  },
};

/* ------------------------------ household roles ------------------------------ */

export type RoleVoice = {
  /** Executive introduction heading. */
  intro: string;
  /** How the role is judged. */
  judged: string;
  /** The seat, as a framework. */
  seat: string;
  /** Scope of the role. */
  scope: string;
  /** Profile we look for. */
  profile: string;
  /** Where the role works. */
  settings: string;
  /** The H-Hunters standard heading. */
  hiring: string;
  /** Childcare / care roles: what a serious brief states. */
  brief?: string;
};

export const roleVoice: Record<string, RoleVoice> = {
  "estate-manager": {
    intro: "The principal who needs one person to hold the whole estate.",
    judged: "An estate manager is judged by what never reaches the principal.",
    seat: "One accountable seat above every property, vendor and team.",
    scope: "What the estate manager carries.",
    profile: "The estate manager we put forward.",
    settings: "Estates, compounds and multi-property portfolios.",
    hiring: "Placing an estate manager with discretion",
  },
  "house-manager": {
    intro: "The household that wants calm to be a daily result.",
    judged: "A house manager is judged by the days nothing goes wrong.",
    seat: "The seat between the family's wishes and the team's routine.",
    scope: "What the house manager runs each day.",
    profile: "The house manager we put forward.",
    settings: "Family homes where the rhythm matters most.",
    hiring: "Placing a house manager who stays",
  },
  "personal-assistant": {
    intro: "The principal whose day needs a discreet right hand.",
    judged: "A personal assistant is judged by what the principal never has to chase.",
    seat: "The seat that holds the diary, the household and the confidences.",
    scope: "What the personal assistant keeps moving.",
    profile: "The personal assistant we put forward.",
    settings: "The study, the car, the terminal and the dinner table.",
    hiring: "Placing a personal assistant a principal trusts",
  },
  "executive-assistant": {
    intro: "The principal whose business and household share one diary.",
    judged: "An executive assistant is judged where office and home overlap.",
    seat: "The seat that translates between boardroom and household.",
    scope: "What the executive assistant coordinates.",
    profile: "The executive assistant we put forward.",
    settings: "Family offices, principal offices and private residences.",
    hiring: "Placing an executive assistant who works across both worlds",
  },
  "private-chef": {
    intro: "The household that eats as it lives: carefully.",
    judged: "A private chef is judged at the table, and in the pantry.",
    seat: "A kitchen is a system before it is a menu.",
    scope: "From market list to final plate.",
    profile: "The chef we put forward.",
    settings: "Family kitchens, entertaining kitchens and travelling galleys.",
    hiring: "Placing a private chef a family keeps",
  },
  butler: {
    intro: "The household that values service you notice by its absence.",
    judged: "A butler is judged by what is already done.",
    seat: "The seat that sets the tone of the whole house.",
    scope: "What the butler owns.",
    profile: "The butler we put forward.",
    settings: "Formal reception, private dining and the quiet back of house.",
    hiring: "Placing a butler of real standing",
  },
  housekeeper: {
    intro: "The home that holds itself to a standard.",
    judged: "A housekeeper is judged room by room, season after season.",
    seat: "The seat that keeps standards visible and unannounced.",
    scope: "What the housekeeper keeps in order.",
    profile: "The housekeeper we put forward.",
    settings: "Villas, apartments and homes with fine things in them.",
    hiring: "Placing a housekeeper who takes ownership",
  },
  "laundry-specialist": {
    intro: "The wardrobe that deserves a specialist.",
    judged: "A laundry specialist is judged by fabric that returns as it left.",
    seat: "A garment-care seat with its own method and its own records.",
    scope: "What the laundry specialist handles.",
    profile: "The specialist we put forward.",
    settings: "Dressing rooms, linen rooms and the laundry behind them.",
    hiring: "Placing a laundry specialist with true fabric knowledge",
  },
  "domestic-supervisor": {
    intro: "The household whose team needs a leader on the floor.",
    judged: "A domestic supervisor is judged by the team's consistency.",
    seat: "The seat that turns individual staff into one team.",
    scope: "What the supervisor coordinates.",
    profile: "The supervisor we put forward.",
    settings: "Residences with several staff and one standard.",
    hiring: "Placing a supervisor the team respects",
  },
  "household-couple": {
    intro: "The residence that wants two people working as one.",
    judged: "A household couple is judged as a pair, and as individuals.",
    seat: "Two complementary roles, one shared accountability.",
    scope: "How the pair divides the house.",
    profile: "The couple we put forward.",
    settings: "Residences that suit a live-in pair.",
    hiring: "Placing a couple with matched strengths",
  },
  "family-office-staff": {
    intro: "The family whose affairs run through a private office.",
    judged: "Family office staff are judged by what stays confidential.",
    seat: "A seat where administration meets governance.",
    scope: "What the family office team holds.",
    profile: "The family office professional we put forward.",
    settings: "Private offices, residences and the places between.",
    hiring: "Placing family office staff with discretion",
  },
  nanny: {
    intro: "The family entrusting its youngest members to one person.",
    judged: "A nanny is judged by how the children are, not by the CV.",
    seat: "A seat built on trust, routine and clear boundaries.",
    scope: "What the nanny is trusted with.",
    profile: "The nanny we put forward.",
    settings: "Nurseries, school runs and the rhythm of family life.",
    hiring: "Placing a nanny a family relies on",
    brief: "What a serious nanny brief says out loud.",
  },
  governess: {
    intro: "The family that wants education to include character.",
    judged: "A governess is judged by what the child becomes.",
    seat: "A seat that joins teaching, etiquette and example.",
    scope: "What the governess teaches and models.",
    profile: "The governess we put forward.",
    settings: "The schoolroom, the dinner table and the journey between.",
    hiring: "Placing a governess with real teaching standing",
    brief: "What a serious governess brief says out loud.",
  },
  "private-tutor": {
    intro: "The household that wants learning tailored to one child.",
    judged: "A private tutor is judged by progress the school can see.",
    seat: "A subject specialist working inside a family's plan.",
    scope: "What the tutor delivers.",
    profile: "The tutor we put forward.",
    settings: "Home classrooms, travel terms and exam seasons.",
    hiring: "Placing a tutor with subject authority",
    brief: "What a serious tutoring brief says out loud.",
  },
  chauffeur: {
    intro: "The principal whose movements must never become an event.",
    judged: "A chauffeur is judged by the journey nobody remembers.",
    seat: "One professional, many kinds of movement.",
    scope: "What the chauffeur is accountable for.",
    profile: "The chauffeur we put forward.",
    settings: "Kerbs, terminals, towers and the routes between them.",
    hiring: "Placing a chauffeur who protects the diary",
  },
  gardener: {
    intro: "The estate whose grounds are part of the home.",
    judged: "A gardener is judged across the seasons, not the week.",
    seat: "A seat that plans for the garden a year from now.",
    scope: "What the grounds keeper tends.",
    profile: "The gardener we put forward.",
    settings: "Formal gardens, courtyards, lawns and orchards.",
    hiring: "Placing a gardener with horticultural depth",
  },
  "maintenance-staff": {
    intro: "The residence that cannot wait for a callout.",
    judged: "Maintenance staff are judged by the faults the family never notices.",
    seat: "The seat that keeps every system in a house running.",
    scope: "What the maintenance team looks after.",
    profile: "The maintenance professional we put forward.",
    settings: "Plant rooms, pools, workshops and the back of the house.",
    hiring: "Placing maintenance staff with real trades behind them",
  },
  "security-personnel": {
    intro: "The family whose safety is a daily discipline.",
    judged: "Security staff are judged by what does not happen.",
    seat: "A seat where presence, planning and discretion meet.",
    scope: "What the protection team is accountable for.",
    profile: "The protection professional we put forward.",
    settings: "Residences, vehicles and the routes between them.",
    hiring: "Placing security personnel with verified backgrounds",
  },
  caregiver: {
    intro: "The family caring for someone who needs steady support.",
    judged: "A caregiver is judged by the dignity of the day.",
    seat: "A seat shaped by one person's needs.",
    scope: "What the caregiver provides.",
    profile: "The caregiver we put forward.",
    settings: "Family homes where care is part of daily life.",
    hiring: "Placing a caregiver with real compassion and skill",
    brief: "What a serious care brief says out loud.",
  },
  "elderly-care": {
    intro: "The family looking for company as well as care.",
    judged: "An elderly care companion is judged by how the person feels.",
    seat: "A seat built around routine, respect and attention.",
    scope: "What the companion looks after.",
    profile: "The companion we put forward.",
    settings: "Quiet homes and the daily routines within them.",
    hiring: "Placing a companion an elderly relative welcomes",
    brief: "What a serious elderly care brief says out loud.",
  },
  "yacht-crew": {
    intro: "The owner whose home is sometimes on the water.",
    judged: "Yacht crew are judged by the charter no guest forgets.",
    seat: "A crew seat with its own certifications and hierarchy.",
    scope: "What the crew member is responsible for aboard.",
    profile: "The crew we put forward.",
    settings: "Marina berths, open water and the guest deck.",
    hiring: "Placing yacht crew with the right tickets",
  },
  "villa-staff": {
    intro: "The villa that needs a team, not a collection of staff.",
    judged: "Villa staff are judged by how the house feels.",
    seat: "A team seat inside one coherent household.",
    scope: "What the villa team covers.",
    profile: "The villa professional we put forward.",
    settings: "Villas, compounds and weekend homes.",
    hiring: "Placing a villa team that works as one",
  },
};

/* ------------------------------ real estate pillars ------------------------------ */

export type PillarVoice = {
  /** Acquisition-criteria framework (layouts 1, 5). */
  criteria: string;
  /** Operating model (layouts 2, 6). */
  operating: string;
  /** Value-creation chain (layouts 3, 7). */
  value: string;
  /** Risk matrix (layouts 4, 8). */
  risks: string;
  /** Stat band. */
  move: string;
  /** Market-context gallery. */
  visual: string;
  /** What the client receives. */
  receive: string;
  /** Closing call to action. */
  close: string;
};

export const pillarVoice: Record<string, PillarVoice> = {
  recruitment: {
    criteria: "What a brokerage settles before it recruits.",
    operating: "Where recruitment sits inside a brokerage.",
    value: "Where a hire starts to pay back.",
    risks: "The hiring risks we price in.",
    move: "What a recruitment mandate moves.",
    visual: "Real estate hiring, in the rooms where it happens.",
    receive: "What an appointment leaves on your desk.",
    close: "Brief a real estate search.",
  },
  "brokerage-solutions": {
    criteria: "What must be true before a brokerage is built.",
    operating: "Who owns what once the brokerage is running.",
    value: "From licence to a floor that bills.",
    risks: "What a new brokerage has to absorb.",
    move: "What a brokerage build moves.",
    visual: "Brokerages in the making.",
    receive: "What the new brokerage opens with.",
    close: "Set up a brokerage that runs.",
  },
  "management-consultancy": {
    criteria: "What a brokerage owner decides before restructuring.",
    operating: "Decision rights on a property business floor.",
    value: "Where margin returns to a brokerage.",
    risks: "What a restructure must survive.",
    move: "What management work changes on the floor.",
    visual: "Property businesses at work.",
    receive: "What the owner holds after the diagnostic.",
    close: "Diagnose the property business.",
  },
  "sales-consultancy": {
    criteria: "What the funnel must show before we coach it.",
    operating: "Who runs which stage of the sale.",
    value: "From enquiry to signed SPA.",
    risks: "Where a sales funnel leaks.",
    move: "What the sales floor gains.",
    visual: "The sales floor, enquiry to handover.",
    receive: "What the sales director takes away.",
    close: "Tighten the sales funnel.",
  },
  "property-management": {
    criteria: "What an owner confirms before handing over a portfolio.",
    operating: "How the managing team and the owner share the work.",
    value: "Where landlord returns are won and lost.",
    risks: "The vacancy, arrears and maintenance risks we absorb.",
    move: "What property management protects.",
    visual: "Managed buildings, day to day.",
    receive: "What the landlord sees each month.",
    close: "Put a portfolio under management.",
  },
  technology: {
    criteria: "What the business needs before it buys a system.",
    operating: "How the stack serves the floor and the board.",
    value: "From activity to reportable revenue.",
    risks: "What a technology rollout has to absorb.",
    move: "What the right stack makes visible.",
    visual: "Systems in use on a working floor.",
    receive: "What the dashboard finally shows.",
    close: "Make the stack earn its place.",
  },
  "marketing-brand": {
    criteria: "What a brokerage brand needs to be true.",
    operating: "How the brand is run beside the sales floor.",
    value: "Where the brand turns into listings.",
    risks: "What a brand has to withstand in the market.",
    move: "What a brokerage brand attracts.",
    visual: "A brand in the market.",
    receive: "What the brand pack puts in your hands.",
    close: "Build a brand listings come to.",
  },
  "training-programs": {
    criteria: "What a new licence holder needs before the first call.",
    operating: "How the training program sits beside the floor.",
    value: "From licence to producing agent.",
    risks: "Why new agents stall, and how the training program answers.",
    move: "What the training program moves in the first year.",
    visual: "Agents in training.",
    receive: "What a graduate agent brings to the desk.",
    close: "Train agents who produce.",
  },
  "advisory-support": {
    criteria: "What an owner puts on the table before advice begins.",
    operating: "How standing counsel works alongside the board.",
    value: "Where advice repays its cost.",
    risks: "The decisions a board is glad to have tested.",
    move: "What standing counsel moves.",
    visual: "Advice in the boardroom.",
    receive: "What the board receives each quarter.",
    close: "Retain standing counsel.",
  },
  "leasing-operations": {
    criteria: "What a leasing desk has in order before renewals bite.",
    operating: "How leasing runs through a property business.",
    value: "Where occupancy turns into income.",
    risks: "The renewal and vacancy risks leasing absorbs.",
    move: "What a leasing system keeps in motion.",
    visual: "Leasing, from viewing to keys.",
    receive: "What the leasing desk hands over each month.",
    close: "Run occupancy as a system.",
  },
  "developer-sales": {
    criteria: "What a launch needs in place before the suite opens.",
    operating: "How the developer, sales floor and brokers divide a launch.",
    value: "From launch day to sold-out inventory.",
    risks: "The pricing and inventory risks a launch carries.",
    move: "What a disciplined launch moves.",
    visual: "Launch suites and sales galleries.",
    receive: "What the developer sees after launch.",
    close: "Prepare the next launch.",
  },
  "sales-leadership": {
    criteria: "What a floor needs before it appoints a sales leader.",
    operating: "Where the sales leader sits between owner and team.",
    value: "How a leader turns a team into a floor.",
    risks: "The risks of an appointment a floor will not follow.",
    move: "What a sales leader moves.",
    visual: "Sales leaders on the floor.",
    receive: "What the appointment leaves behind.",
    close: "Search for a sales leader.",
  },
  "property-support": {
    criteria: "What a deal team needs behind the deal.",
    operating: "How support staff sit beside the producers.",
    value: "Where support staff protect revenue.",
    risks: "The risks of a thin back office.",
    move: "What strong support staff move.",
    visual: "The back office behind the deal.",
    receive: "What a staffed back office delivers.",
    close: "Staff the team behind the deal.",
  },
  "board-executive": {
    criteria: "What a board settles before a CEO search opens.",
    operating: "How the board, chair and search partner divide the work.",
    value: "How a leadership appointment compounds.",
    risks: "What a ten-year appointment has to withstand.",
    move: "What a board-level appointment shifts.",
    visual: "Boardrooms in the property market.",
    receive: "What the board holds at appointment.",
    close: "Open a board-level search.",
  },
};

export const capVoice = (slug: string): CapabilityVoice | undefined => capabilityVoice[slug];
export const getRoleVoice = (slug: string): RoleVoice | undefined => roleVoice[slug];
export const getPillarVoice = (slug: string): PillarVoice | undefined => pillarVoice[slug];
