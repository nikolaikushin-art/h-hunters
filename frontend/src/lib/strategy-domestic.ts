import { photos } from "./photos";

export type DomesticVisual = "mobility" | "household" | "culinary" | "childcare" | "care" | "estate";

export type DomesticStrategy = {
  visual: DomesticVisual;
  heroAlt: string;
  positioning: string;
  audience: string;
  problem: string;
  journey: { title: string; body: string }[];
  framework: { heading: string; points: string[] }[];
  operating: { layer: string; owner: string; body: string }[];
  considerations: { q: string; a: string }[];
  findings: { label: string; body: string }[];
  gallery: { image: string; alt: string; caption: string }[];
};

const mobilityGallery = [
  { image: photos.chauffeurNightCar, alt: "Black chauffeur-driven car at night", caption: "Executive night movement" },
  { image: photos.chauffeurCabin, alt: "Quiet luxury vehicle cabin", caption: "Cabin privacy" },
  { image: photos.chauffeurAirportHall, alt: "Airport arrivals hall", caption: "Airport transfer" },
  { image: photos.chauffeurLuggage, alt: "Luggage at a premium terminal", caption: "Arrival logistics" },
  { image: photos.chauffeurMercedes, alt: "Premium saloon prepared for collection", caption: "Vehicle standard" },
];

export const domesticStrategy: Record<string, DomesticStrategy> = {
  chauffeur: {
    visual: "mobility",
    heroAlt: "Chauffeur-driven luxury saloon waiting at night",
    positioning:
      "Private chauffeur placement is a mobility and security decision, not a driving job. The person at the wheel holds schedules, conversations and the family's first and last impression of the day.",
    audience:
      "Principals, family offices, close-protection teams and estate managers who need discreet, punctual, professionally presented movement in the UAE and internationally.",
    problem:
      "A poorly selected chauffeur creates three failures at once: lateness, oversharing, and an unprofessional public presence. Replacement is slow because the household's diary cannot pause.",
    journey: [
      { title: "Movement brief", body: "Routes, airports, schools, residences, typical hours, vehicle types and whether close-protection protocols apply." },
      { title: "Licence & record", body: "Valid licence pathway, clean driving history, insurance category and any defensive or armoured-vehicle training." },
      { title: "Presence assessment", body: "Presentation, language, door etiquette, luggage handling and the ability to be invisible when required." },
      { title: "Route trial", body: "A supervised drive covering airport collection, city traffic and a timed long-distance sector where relevant." },
      { title: "Household induction", body: "Callsigns, NDAs, vehicle SOPs, emergency contacts and the estate manager's daily rhythm." },
    ],
    framework: [
      { heading: "Passenger experience", points: ["Punctuality to the minute", "Cabin silence unless addressed", "Climate, water and devices prepared", "Discreet door and umbrella drill"] },
      { heading: "Operating standard", points: ["Vehicle presentation before first movement", "Fuel, tyres and documentation current", "Defensive routing, not fastest-app routing", "Incident log after every anomaly"] },
      { heading: "Airport workflow", points: ["Flight tracking and kerb timing", "Meet-and-greet vs airside as briefed", "Luggage chain of custody", "Secondary car for overflow when required"] },
    ],
    operating: [
      { layer: "Principal", owner: "Family / family office", body: "Sets the diary, privacy rules and which conversations may never be referenced." },
      { layer: "Coordination", owner: "Estate manager or PA", body: "Issues the daily movement list, changes and guest collections." },
      { layer: "Delivery", owner: "Chauffeur", body: "Owns the vehicle, the route and the passenger experience in real time." },
      { layer: "Assurance", owner: "H-Hunters", body: "Licence, referencing, trial and replacement cover through the guarantee period." },
    ],
    considerations: [
      { q: "Do we need a live-in chauffeur?", a: "Only if overnight and dawn movements are frequent. Many households run a rostered pair instead, which is more resilient to leave and illness." },
      { q: "Should the chauffeur also do close protection?", a: "Only with verified CP training. Combining both roles without that training creates a false sense of security." },
      { q: "What about armoured vehicles?", a: "We place drivers experienced with the specific platform. Training on a civilian saloon does not transfer automatically." },
    ],
    findings: [
      { label: "First impression", body: "The chauffeur is often the first person a guest meets. Presentation is a brand decision for the household." },
      { label: "Information risk", body: "Car conversations are among the most sensitive in a private household. Discretion must be tested, not assumed." },
      { label: "Reliability over flair", body: "Advanced car control matters; calendar discipline and calm under delay matter more." },
      { label: "Two-car resilience", body: "Households that depend on a single driver discover the risk the first time a flight moves by three hours." },
    ],
    gallery: mobilityGallery,
  },
  "estate-manager": {
    visual: "estate",
    heroAlt: "Grand private residence and grounds",
    positioning: "An estate manager is the chief operating officer of a private residence — people, vendors, security, budget and the principal's time.",
    audience: "Multi-property families, family offices and principals whose households have outgrown informal supervision.",
    problem: "Without a single accountable manager, vendors proliferate, staff conflict goes unmediated and the principal becomes the operations desk.",
    journey: [
      { title: "Estate diagnostic", body: "Properties, staff map, vendor list, security posture and the weekly rhythm of the household." },
      { title: "Authority design", body: "What the manager may decide, what requires the principal or family office, and how spend is approved." },
      { title: "Search", body: "Discreet approach to career estate managers with comparable property scale and staff numbers." },
      { title: "Working trial", body: "A structured period running the diary, vendors and staff meeting under observation." },
      { title: "Handover pack", body: "SOPs, contacts, budgets and the first ninety-day plan." },
    ],
    framework: [
      { heading: "People", points: ["Recruit, rota and appraise household staff", "Mediate conflict before it reaches the principal", "Cover leave without service drop"] },
      { heading: "Place", points: ["Vendor governance", "Maintenance calendar", "Security liaison", "Multi-property sequencing"] },
      { heading: "Principal", points: ["Protect time", "Translate preference into routine", "Host without theatre"] },
    ],
    operating: [
      { layer: "Governance", owner: "Principal / family office", body: "Sets budget, privacy and non-negotiables." },
      { layer: "Command", owner: "Estate manager", body: "Runs staff, vendors and the properties day to day." },
      { layer: "Specialists", owner: "Chef, chauffeur, nanny, security", body: "Deliver their craft inside the manager's operating rhythm." },
    ],
    considerations: [
      { q: "Estate manager or house manager?", a: "Estate managers own multiple properties, grounds and often security. House managers typically own a single residence's daily run." },
      { q: "Should they live in?", a: "Usually yes on a primary estate. Secondary properties can be visited on a circuit." },
    ],
    findings: [
      { label: "Span of control", body: "One manager can credibly run a defined staff map; beyond that the role becomes a title without grip." },
      { label: "Vendor leak", body: "Unmanaged vendor lists are a common source of both cost and security exposure." },
      { label: "Succession", body: "The manager's first deliverable should be a household that still runs if they travel." },
    ],
    gallery: [
      { image: photos.estateWhiteGrand, alt: "Grand white estate", caption: "Primary residence" },
      { image: photos.estateLawn, alt: "Maintained estate lawns", caption: "Grounds" },
      { image: photos.interiorElegantResidence, alt: "Elegant private interior", caption: "Interiors" },
      { image: photos.estateColonnade, alt: "Colonnaded estate terrace", caption: "Arrival" },
    ],
  },
  "house-manager": {
    visual: "household",
    heroAlt: "Refined private living room prepared for daily family life",
    positioning: "A house manager translates a family's preferences into a residence that runs the same way every day — staff, supplies, guests and the unexpected.",
    audience: "Families and principals with a primary residence large enough to need supervision, but not a multi-property estate office.",
    problem: "Housekeepers, chefs and drivers without a coordinator create duplicated work, missed details and a principal who still manages the house by WhatsApp.",
    journey: [
      { title: "Household rhythm", body: "Wake times, meals, school runs, guest patterns and how the family actually lives, not how the property photographs." },
      { title: "Staff map", body: "Who reports to whom, live-in versus live-out, and which duties currently fall through the gaps." },
      { title: "Search & trial", body: "Candidates who have run comparable houses, followed by a working trial across a normal week, not a staged dinner." },
      { title: "Settle", body: "SOPs for supplies, vendors, staff rotas and the first month of diary ownership." },
    ],
    framework: [
      { heading: "Daily run", points: ["Opening and closing the house", "Meal coordination with chef", "Guest rooms and inventories"] },
      { heading: "People", points: ["Housekeeper and chauffeur liaison", "Leave cover", "Standards without hostility"] },
      { heading: "Quiet luxury", points: ["Anticipation over instruction", "Invisible presence", "Confidentiality as habit"] },
    ],
    operating: [
      { layer: "Direction", owner: "Principal", body: "Preferences, guests and non-negotiables." },
      { layer: "Coordination", owner: "House manager", body: "Turns preference into a rota, a list and a standard." },
      { layer: "Delivery", owner: "Household team", body: "Executes rooms, meals, laundry and movement." },
    ],
    considerations: [
      { q: "Can a senior housekeeper do this?", a: "Sometimes in a small house. Once there is a chef, a driver and guests, the coordinating role needs dedicated authority." },
    ],
    findings: [
      { label: "Anticipation", body: "The difference between a house that is cleaned and a house that is managed is what happens before anyone asks." },
      { label: "Single throat to choke", body: "One accountable manager is kinder to staff than three principals giving conflicting instructions." },
    ],
    gallery: [
      { image: photos.livingRoomLuxe, alt: "Luxury living room", caption: "Daily setting" },
      { image: photos.kitchenLuxe, alt: "Private kitchen", caption: "Service coordination" },
      { image: photos.bedroomSuite, alt: "Prepared bedroom suite", caption: "Rooms" },
      { image: photos.housekeeping, alt: "Housekeeping detail", caption: "Standards" },
    ],
  },
  "private-chef": {
    visual: "culinary",
    heroAlt: "Private chef plating in a residential kitchen",
    positioning: "A private chef is a health, hospitality and logistics role. Menus, markets, dietary risk and the theatre of a table all sit with one person.",
    audience: "Households that entertain, follow specific dietary regimes, or simply want restaurant-level food without leaving home.",
    problem: "Hiring a restaurant chef into a house often fails on shopping, leftovers, family likes and the absence of a brigade.",
    journey: [
      { title: "Kitchen & diet brief", body: "Allergies, faith requirements, wellness programmes, entertaining cadence and whether travel cooking is required." },
      { title: "Menu & trial", body: "A paid cooking trial in the actual kitchen, including a family meal and a guest menu." },
      { title: "Market & budget", body: "Preferred suppliers, spend authority and how waste is reported." },
      { title: "Settle", body: "Weekly menu rhythm, staff meals and event calendars." },
    ],
    framework: [
      { heading: "Family table", points: ["Everyday menus that are actually eaten", "Children's service without a second cook", "Health protocols honoured without fuss"] },
      { heading: "Entertaining", points: ["Seated dinners", "Buffets that still look considered", "Service timing with butler or house manager"] },
      { heading: "Operations", points: ["Procurement", "Hygiene", "Inventory", "Travel kits"] },
    ],
    operating: [
      { layer: "Taste", owner: "Principal", body: "Defines likes, dislikes and the entertaining calendar." },
      { layer: "Kitchen", owner: "Private chef", body: "Owns menu, suppliers, hygiene and service timing." },
      { layer: "Front of house", owner: "Butler / house manager", body: "Sequence of service at the table." },
    ],
    considerations: [
      { q: "Live-in or live-out?", a: "Live-in suits dawn prep and late dinners. A strong live-out chef with a second pair of hands can cover entertaining peaks." },
    ],
    findings: [
      { label: "Trial in situ", body: "A restaurant CV is a hypothesis. The household kitchen is the exam." },
      { label: "Dietary risk", body: "Allergies and faith requirements must be in writing before the first shop." },
    ],
    gallery: [
      { image: photos.chefPlating, alt: "Chef plating a dish", caption: "Craft" },
      { image: photos.platedDish, alt: "Finished plated course", caption: "The table" },
      { image: photos.kitchenModern, alt: "Private modern kitchen", caption: "The kitchen" },
      { image: photos.diningRoom, alt: "Private dining room", caption: "Service" },
    ],
  },
  butler: {
    visual: "household",
    heroAlt: "Formal private dining room prepared for service",
    positioning: "A butler is the household's front-of-house: service, silver, wardrobe in some houses, and the choreography of guests.",
    audience: "Formal households, entertaining families and principals who want service that is precise without being stiff.",
    problem: "Butlers hired on hotel experience often struggle with the intimacy and irregular hours of a private house.",
    journey: [
      { title: "Service style", body: "English, French or informal family service — and which rooms the butler owns." },
      { title: "Skills trial", body: "Table, drinks, wardrobe if in scope, and a guest arrival sequence." },
      { title: "Staff interface", body: "How the butler works with chef, housekeeper and chauffeur so guests never see the joins." },
    ],
    framework: [
      { heading: "Table", points: ["Mise en place", "Wine and tea service", "Clearing without interruption"] },
      { heading: "House", points: ["Front door", "Guest floors", "Valet where specified"] },
      { heading: "Discretion", points: ["Names, gifts, seating politics", "Never repeating a conversation"] },
    ],
    operating: [
      { layer: "Host", owner: "Principal", body: "Guest list and the tone of the evening." },
      { layer: "Service", owner: "Butler", body: "Sequence, timing and the room." },
      { layer: "Kitchen", owner: "Chef", body: "Passes food to the butler's timing, not the reverse." },
    ],
    considerations: [
      { q: "Butler and house manager in one?", a: "Possible in a smaller house. Formal entertaining plus staff management usually needs two seats." },
    ],
    findings: [
      { label: "Hotel vs house", body: "Hotel butlers are trained for shifts and guests who leave. Private butlers live with the same people for years." },
    ],
    gallery: [
      { image: photos.diningRoom, alt: "Formally set dining table", caption: "Table" },
      { image: photos.interiorChandelier, alt: "Chandelier over a formal interior", caption: "Rooms" },
      { image: photos.livingRoomLounge, alt: "Evening lounge setting", caption: "After dinner" },
      { image: photos.banquetHall, alt: "Prepared entertaining space", caption: "Entertaining" },
    ],
  },
  nanny: {
    visual: "childcare",
    heroAlt: "Calm, well-appointed family living space",
    positioning: "Nanny placement is a safeguarding, education and household-culture decision. Chemistry with the children is necessary; it is not sufficient.",
    audience: "Families who need consistent, professionally trained childcare in the home, including travel and bilingual households.",
    problem: "Informal hires fail on boundaries, sleep, screen time and what happens when the parents are away.",
    journey: [
      { title: "Family brief", body: "Ages, routines, languages, travel, medical notes and the parents' philosophy of care." },
      { title: "Safeguarding file", body: "Identity, police clearance where permitted, first aid, driving if required, and verbal references from previous families." },
      { title: "Observed time", body: "Time with the children in the home, not only a sitting-room interview." },
      { title: "Settle", body: "Written routine, emergency protocol and a review after the first fortnight." },
    ],
    framework: [
      { heading: "Care", points: ["Routine", "Nutrition liaison", "Rest", "Emotional regulation"] },
      { heading: "Development", points: ["Play", "Language", "School liaison where asked"] },
      { heading: "Safeguarding", points: ["References", "Clearance", "Alone-time rules", "Travel protocol"] },
    ],
    operating: [
      { layer: "Parents", owner: "Principals", body: "Philosophy, medical authority and travel decisions." },
      { layer: "Care", owner: "Nanny", body: "The child's day, within the written routine." },
      { layer: "House", owner: "House manager", body: "Meals, laundry and movement that support the child's day." },
    ],
    considerations: [
      { q: "Nanny or governess?", a: "Nannies own care and routine. Governesses own structured learning. Some households need both." },
    ],
    findings: [
      { label: "References that speak", body: "Written testimonials are weak. We take verbal references from previous principals or their representatives." },
      { label: "Travel is a different job", body: "A nanny who has never packed for a long-haul family trip is not yet a travel nanny." },
    ],
    gallery: [
      { image: photos.livingRoomBright, alt: "Bright family living room", caption: "The child's day" },
      { image: photos.houseGarden, alt: "Private garden", caption: "Outdoor time" },
      { image: photos.familyBeach, alt: "Family time outdoors", caption: "Travel & leisure" },
      { image: photos.bedroomCosy, alt: "Quiet children's room", caption: "Rest" },
    ],
  },
};

const audienceBySlug: Record<string, string> = {
  "personal-assistant": "Principals and family-office heads whose diary, correspondence and private errands have outgrown a shared inbox and need one trusted person.",
  "executive-assistant": "Founders, chairs and senior executives whose household and business lives overlap and need a single, discreet gatekeeper across both.",
  housekeeper: "Households with a residence that must stay guest-ready every day, where standards of care for fabrics, finishes and privacy are exacting.",
  "laundry-specialist": "Families with couture, silk, linen and heirloom textiles that cannot be trusted to a general cleaning routine.",
  "domestic-supervisor": "Large households with several staff on rotation, where a working lead is needed to run the rota, standards and day-to-day discipline.",
  "household-couple": "Residences that want one live-in partnership — typically house management and cooking or driving — under a single accountable arrangement.",
  "family-office-staff": "Family offices building or rebuilding the administrative core: records, payments, property files and confidential coordination.",
  governess: "Families who want structured early education and supervision in the home, often bilingual and often travelling with the school calendar.",
  "private-tutor": "Families who need subject-level teaching, exam preparation or catch-up at home, planned around a child's school and travel diary.",
  gardener: "Villa and estate owners whose grounds, irrigation and planting need year-round horticultural judgement in a demanding climate.",
  "maintenance-staff": "Residences and compounds where building systems, pools, air-conditioning and repairs are managed in-house rather than by call-out.",
  "security-personnel": "Principals and families who need trained residential or close-protection cover that is discreet and aligned with the household routine.",
  caregiver: "Families arranging in-home care for a relative with ongoing support needs, where dignity, routine and clinical sensitivity matter.",
  "elderly-care": "Households caring for an older family member who wishes to stay at home, with companionship, mobility and medication routines to hold.",
  "yacht-crew": "Owners and charter principals needing interior and deck crew who can match service standards ashore with the demands of life afloat.",
  "villa-staff": "Owners of seasonal or full-time villas needing a dependable on-site team for opening, guest readiness and caretaking.",
};

const findingsBySlug: Record<string, { label: string; body: string }> = {
  "personal-assistant": { label: "Diary before duties", body: "A personal assistant is judged on what never reaches the principal. We test inbox, errand and diary judgement against real examples before any introduction." },
  "executive-assistant": { label: "Two lives, one gatekeeper", body: "The seat sits between a business and a household. We test how the candidate separates them without either principal noticing the seam." },
  "housekeeper": { label: "Standards you can inspect", body: "A housekeeper is judged on the fifth day, not the first. We trial fabrics, finishes and linen rotation in the home, with the principal's own standard written down." },
  "laundry-specialist": { label: "Fabric knowledge, shown", body: "Couture, silk and heirloom linen are tested with real garments and care labels, not described in an interview." },
  "domestic-supervisor": { label: "Rota authority", body: "A supervisor is judged on whether the rota holds when the principal is travelling. We test how they correct a colleague without losing them." },
  "household-couple": { label: "One arrangement, two seats", body: "A couple is placed against two job descriptions and one contract. We test what happens to the household if one of them leaves." },
  "family-office-staff": { label: "Records that survive audit", body: "We test file discipline, payment controls and confidentiality with the kind of document trail a family office is asked to produce." },
  "governess": { label: "Lessons the school can build on", body: "A governess is judged on progress the child's school can see. We review lesson plans and a sample week before any introduction." },
  "private-tutor": { label: "Subject depth, then manner", body: "We verify subject-level teaching with a sample lesson at the child's level, then test how the tutor works around a travelling school calendar." },
  "gardener": { label: "A season, not a visit", body: "A gardener is judged across a year of heat, irrigation and planting. We ask for the grounds they have kept alive through a Gulf summer." },
  "maintenance-staff": { label: "What breaks at night", body: "We test fault-finding on pool, air-conditioning and electrical systems, and what the candidate does when the supplier cannot attend." },
  "security-personnel": { label: "Calm before capability", body: "Residential security is judged on restraint. We verify licences and prior postings, then test judgement in an unscripted scenario." },
  "caregiver": { label: "Dignity under routine", body: "A caregiver is judged on how the day feels to the person cared for. We take references from families, not agencies, and watch a handover shift." },
  "elderly-care": { label: "Medication and mobility, in practice", body: "We test medication routines, safe transfers and the response to a bad night, and we speak to the families who watched them do it." },
  "yacht-crew": { label: "Ashore standards, afloat", body: "Yacht crew are judged on service at sea. We verify certificates and sea-time, then test how interior and deck teams work in the same corridor." },
  "villa-staff": { label: "Opening day, closing day", body: "A villa team is judged on opening and closing. We test the checklist, the guest-ready standard and who holds the keys in between." },
};

function fallback(slug: string, title: string, visual: DomesticVisual, images: DomesticStrategy["gallery"]): DomesticStrategy {
  return {
    visual,
    heroAlt: `${title} working in a private household setting`,
    positioning: `H-Hunters places ${title.toLowerCase()} professionals for private residences where discretion, verified history and household fit matter more than a generic CV.`,
    audience:
      audienceBySlug[slug] ??
      `Principals and family offices recruiting a ${title.toLowerCase()} for a defined private household.`,
    problem: `The role of a ${title.toLowerCase()} fails when duties, rota, accommodation and reporting lines are left implied. We make them explicit before search begins.`,
    journey: [
      { title: "Role definition", body: `Duties, hours, live-in arrangements and the seniority of the ${title.toLowerCase()} relative to the rest of the team.` },
      { title: "Discreet search", body: "Approach through private networks. No public advertising unless requested." },
      { title: "Verification", body: "Identity, right to work, verbal referencing and any technical trial the role requires." },
      { title: "Introduction & aftercare", body: "A tight shortlist, interviews or trials, then follow-through through the guarantee period." },
    ],
    framework: [
      { heading: "Fit", points: ["Household culture", "Language", "Schedule reality", "Travel if required"] },
      { heading: "Craft", points: ["Technical skill verified in context", "Standards the principal can see", "Handover discipline"] },
      { heading: "Trust", points: ["References that can be spoken to", "NDA as standard", "Replacement cover"] },
    ],
    operating: [
      { layer: "Principal", owner: "Family / family office", body: "Sets the standard and the non-negotiables." },
      { layer: "Coordination", owner: "Estate or house manager", body: "Daily direction of the household team." },
      { layer: "Role", owner: title, body: "Delivers the craft of the seat." },
    ],
    considerations: [
      { q: "How long does a search take?", a: "A well-specified household role is typically introduced within days to a few weeks, depending on rarity, visa and whether a working trial is required." },
      { q: "Do you advertise the family?", a: "No. Searches are unbranded unless you explicitly ask for a public listing." },
    ],
    findings: [
      findingsBySlug[slug] ?? { label: `Specify the ${title.toLowerCase()} first`, body: `A vague brief produces a vague shortlist. For a ${title.toLowerCase()}, the role profile is the search.` },
      { label: "Trial where the work happens", body: "Interviews in a sitting room cannot test a kitchen, a nursery or a garden." },
    ],
    gallery: images,
  };
}

const householdGallery = [
  { image: photos.livingRoomLuxe, alt: "Private living room", caption: "Residence" },
  { image: photos.interiorMarbleFireplace, alt: "Formal interior with fireplace", caption: "Interiors" },
  { image: photos.housekeeping, alt: "Housekeeping in a private home", caption: "Care of the house" },
  { image: photos.villaExterior, alt: "Private villa exterior", caption: "The property" },
];

const culinaryGallery = [
  { image: photos.kitchenLuxe, alt: "Luxury private kitchen", caption: "Kitchen" },
  { image: photos.diningRoom, alt: "Private dining room", caption: "Service" },
  { image: photos.platedDish, alt: "Plated private dining course", caption: "The table" },
  { image: photos.chefPlating, alt: "Chef at work", caption: "Craft" },
];

const childcareGallery = [
  { image: photos.livingRoomBright, alt: "Family living space", caption: "Home" },
  { image: photos.houseGarden, alt: "Private garden", caption: "Outdoors" },
  { image: photos.bedroomCosy, alt: "Quiet room", caption: "Rest" },
  { image: photos.livingRoomWood, alt: "Study corner", caption: "Learning" },
];

const careGallery = [
  { image: photos.livingRoomLounge, alt: "Calm private lounge", caption: "Dignity of setting" },
  { image: photos.bedroomSuite, alt: "Quiet private suite", caption: "Rest" },
  { image: photos.houseGarden, alt: "Accessible garden", caption: "Routine outdoors" },
  { image: photos.interiorElegantResidence, alt: "Private residence interior", caption: "The household" },
];

const estateGallery = [
  { image: photos.estateWhiteGrand, alt: "Grand estate", caption: "Estate" },
  { image: photos.estateLawn, alt: "Maintained grounds", caption: "Grounds" },
  { image: photos.villaExterior, alt: "Villa exterior", caption: "Residence" },
  { image: photos.houseGarden, alt: "Structured gardens", caption: "Gardens" },
];

const yachtGallery = [
  { image: photos.resortOcean, alt: "Private waterfront", caption: "Water" },
  { image: photos.overwaterVillas, alt: "Waterfront villas", caption: "Afloat life" },
  { image: photos.resortDeck, alt: "Deck at dusk", caption: "Deck service" },
  { image: photos.resortNight, alt: "Night on the water", caption: "Evenings" },
];

const visualBySlug: Record<string, { visual: DomesticVisual; gallery: DomesticStrategy["gallery"] }> = {
  "personal-assistant": { visual: "household", gallery: householdGallery },
  "executive-assistant": { visual: "household", gallery: householdGallery },
  housekeeper: { visual: "household", gallery: householdGallery },
  "laundry-specialist": { visual: "household", gallery: householdGallery },
  "domestic-supervisor": { visual: "household", gallery: householdGallery },
  "household-couple": { visual: "household", gallery: householdGallery },
  "family-office-staff": { visual: "household", gallery: householdGallery },
  governess: { visual: "childcare", gallery: childcareGallery },
  "private-tutor": { visual: "childcare", gallery: childcareGallery },
  gardener: { visual: "estate", gallery: estateGallery },
  "maintenance-staff": { visual: "estate", gallery: estateGallery },
  "security-personnel": { visual: "estate", gallery: estateGallery },
  caregiver: { visual: "care", gallery: careGallery },
  "elderly-care": { visual: "care", gallery: careGallery },
  "yacht-crew": { visual: "estate", gallery: yachtGallery },
  "villa-staff": { visual: "estate", gallery: estateGallery },
};

export function getDomesticStrategy(slug: string, title: string): DomesticStrategy {
  if (domesticStrategy[slug]) return domesticStrategy[slug];
  const pack = visualBySlug[slug] ?? { visual: "household" as const, gallery: householdGallery };
  return fallback(slug, title, pack.visual, pack.gallery);
}
