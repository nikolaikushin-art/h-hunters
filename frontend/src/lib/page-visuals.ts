import type { Capability } from "./capabilities";
import type { RePillar } from "./real-estate";
import type { DomesticRole } from "./domestic-types";
import { studio } from "./studio";
import { photos, photoStem } from "./photos";
import type { VisualChapter } from "@/components/site/visual";

export type AppliedVisual = {
  hero: string;
  heroAlt: string;
  split: string;
  splitAlt: string;
  band: string;
  bandAlt: string;
  gallery: { image: string; alt: string; caption: string }[];
  chapters: VisualChapter[];
  monument: { value: string; label: string }[];
  outlook: { title: string; body: string; image: string; alt: string };
};

const g = (image: string, alt: string, caption: string) => ({ image, alt, caption });

const recExtras = [
  photos.londonWestminster,
  photos.londonCanary,
  photos.londonStPauls,
  photos.europeanEmptyBoard,
  photos.civicBuilding,
  photos.lawLibrary,
  photos.bankFacade,
  photos.recQuietOffice,
  photos.recInterviewLight,
  photos.recInterviewTwo,
  photos.recPanelInterview,
  photos.recCoachingChairs,
  photos.clientMeeting,
  photos.twoFounders,
  photos.strategySession,
  photos.strategyGlassBoard,
  photos.strategyWhiteboard2,
  photos.smallTeamTalk,
  photos.teamHuddle,
  photos.womenCollaborating,
  photos.coachingOneToOne,
  photos.recOfferSigning,
  photos.execConversation,
  photos.execBoardroomSenior,
  photos.execMeetingRoom2,
  photos.documentsDesk,
  photos.hrPaperwork,
  photos.recCandidateWalk,
  photos.interviewDesk,
  photos.candidateWaiting,
  photos.agencyDesk,
  photos.womanPresenting,
  photos.teamTable,
  photos.officeTeam,
  photos.roundTable,
  studio.contactDesk,
  studio.salesWarroom,
  studio.orgWorkshop,
  studio.assessCentre,
  studio.leadForum,
  studio.orgFloor,
  studio.recAssessment,
  photos.rsv1,
  photos.rsv2,
  photos.rsv3,
  photos.rsv4,
  photos.rsv5,
  photos.rsv6,
  photos.rsv7,
  photos.rsv8,
  photos.rsv9,
  photos.rsv10,
  photos.rsv11,
  photos.nvBoardCollab,
  photos.nvManPresenting,
  photos.nvMeetingTable,
  photos.nvDiverseTeam,
  photos.nvHrTablePens,
  photos.nvMenPaper,
  photos.nvThreeMacbooks,
  photos.nvWomenDeskShake,
  photos.nvWomenTable,
  photos.nvWomenSuitTalk,
  photos.nvTwoWomenChair,
  photos.nvPortraitWomanChair,
  photos.nvPortraitManArms,
  photos.nvWomanCardigan,
  photos.nvWomanWhiteboard,
  photos.nvWomanSmiling,
  photos.nvWomanSuitArms,
  photos.nvWomanOfficeColleagues,
  photos.nvWomanFlipchart,
  photos.nvTrainingLaptops,
  photos.nvLectern,
  photos.nvAnalyticsLaptop,
  photos.nvLaptopGlassTable,
  photos.nvTabletSuit,
  photos.nvHandshakeTable,
  photos.nvHandshakePaper,
  photos.nvHandshakeDesk,
  photos.nvHandshakeSmiling,
  photos.nvProfessionalsGroup,
  photos.nvFourProfessionals,
  photos.nvLaptopModernOffice,
  photos.nvOfficeEscalators,
  photos.nvGlassCeilingFloors,
  photos.nvSunWindowBuilding,
  photos.nvGlassSteelInterior,
  photos.nvLondonGlassHighrise,
  photos.nvHighriseCloseup,
  photos.nvCityStreetSunny,
  photos.nvCityRiverTall,
  photos.nvDubaiSunsetWater,
  photos.nvBurjStorm,
  photos.nvOfficeWindows,
  photos.nvStickyTeam,
  photos.nvCelebrateOutside,
  photos.nvBrainstormNotes,
  photos.nvManWomanHandshake,
  photos.nvTradingUI,
  photos.nvAnalystWriting,
  photos.nvFinanceCharts2,
  photos.nvOfficeMonitors,
];

const reExtras = [
  photos.rePeopleDesk,
  photos.reNegotiation,
  photos.reKeyHandover,
  photos.rePeopleViewing,
  photos.rePeopleHandshake,
  photos.reHandover,
  photos.reSigning,
  photos.rePenthouseView,
  photos.reLuxuryVillaPool,
  photos.reLobbyAtrium,
  studio.reListing,
  studio.reGallery,
  studio.brokerFloor,
  studio.reAdvisory,
  studio.digitalCorridor,
  studio.pmHandover,
  studio.reModels,
  photos.rsv12,
  photos.rsv13,
  photos.rsv14,
  photos.rsv15,
  photos.rsv16,
  photos.nvVillaOceanChairs,
  photos.nvVillaPoolPillar,
  photos.nvVillaWoodDoor,
  photos.nvVillaEmptyRoom,
  photos.nvAinDubai,
  photos.nvMarinaYachts,
  photos.nvMarinaYachtCanal,
  photos.nvMarinaPromenade,
  photos.nvMarinaConstruction,
  photos.nvStreetConstruction,
  photos.nvCraneWater,
  photos.nvGlassSkyscraperPalm,
  photos.nvSkyscrapersDay,
  photos.nvSkyscrapersHazy,
  photos.nvDubaiAerial1,
  photos.nvDubaiAerial2,
  photos.nvDubaiSkyDay,
  photos.nvBurjRoad,
];

function uniquify(v: AppliedVisual): AppliedVisual {
  const seen = new Set<string>();
  const claim = (url: string) => {
    seen.add(photoStem(url));
    return url;
  };
  const unused = (urls: string[]) => urls.find((u) => u && !seen.has(photoStem(u)));

  const domainPool = /\/images\/studio\/studio-re-|pex:829|pex:764|pex:757/.test(
    [v.hero, v.split, v.band, ...v.gallery.map((g) => g.image)].map(photoStem).join(" "),
  )
    ? reExtras
    : recExtras;

  const pool = [
    ...v.gallery.map((item) => item.image),
    ...v.chapters.map((ch) => ch.image),
    v.outlook.image,
    v.split,
    v.band,
    ...domainPool,
  ];

  const hero = claim(v.hero);
  const split = seen.has(photoStem(v.split)) ? claim(unused(pool) ?? v.split) : claim(v.split);
  const band = seen.has(photoStem(v.band)) ? claim(unused(pool) ?? v.band) : claim(v.band);

  // Keep gallery dense: drop duplicates, then refill from pool so mosaics never go empty
  let gallery = v.gallery.filter((item) => {
    if (seen.has(photoStem(item.image))) return false;
    seen.add(photoStem(item.image));
    return true;
  });
  const galleryCaptions = ["Setting", "Evidence", "Floor", "Panel", "Context", "Practice"];
  let refillIdx = 0;
  while (gallery.length < 4) {
    const next = unused(pool);
    if (!next) break;
    seen.add(photoStem(next));
    gallery.push({
      image: next,
      alt: galleryCaptions[refillIdx % galleryCaptions.length] ?? "Practice",
      caption: galleryCaptions[refillIdx % galleryCaptions.length] ?? "Practice",
    });
    refillIdx += 1;
  }

  const chapters = v.chapters.map((ch) => {
    if (!seen.has(photoStem(ch.image))) {
      seen.add(photoStem(ch.image));
      return ch;
    }
    const next = unused(pool);
    if (!next) return ch;
    seen.add(photoStem(next));
    return { ...ch, image: next };
  });

  let outlookImage = v.outlook.image;
  if (seen.has(photoStem(outlookImage))) {
    const next = unused(pool);
    if (next) {
      outlookImage = next;
      seen.add(photoStem(next));
    }
  } else {
    seen.add(photoStem(outlookImage));
  }

  return {
    ...v,
    hero,
    split,
    band,
    gallery,
    chapters,
    outlook: { ...v.outlook, image: outlookImage },
  };
}

const capabilityVisuals: Record<string, AppliedVisual> = {
  "executive-search": {
    hero: photos.recPanelInterview,
    heroAlt: "Executive recruiter and appointing panel closing a leadership appointment",
    split: photos.interviewPair,
    splitAlt: "Retained-search interview between consultant and candidate",
    band: studio.recLeadership,
    bandAlt: "Newly appointed leader walking into the organisation",
    gallery: [
      g(photos.reviewMeeting, "Scorecards prepared for a structured interview", "Assessment"),
      g(studio.recCandidate, "Candidate arriving for a confidential conversation", "Approach"),
      g(photos.execConversation, "Private briefing with the appointing committee", "Mandate"),
      g(photos.recOfferSigning, "Offer agreed and the appointment documented", "Decision"),
      g(photos.recHiringPanel, "Hiring managers calibrating a shortlist", "The panel"),
      g(photos.recInterviewNotes, "Consultant scoring a confidential interview", "Evidence"),
    ],
    chapters: [
      {
        eyebrow: "How we map the market",
        title: "The map is the product, not the shortlist.",
        body: "Retained search fails when the first three names are the only names. We name the market first: who holds the role, who is movable, and who must not be approached.",
        image: studio.recWorkforce,
        alt: "Leadership team reviewing a market map",
        points: [
          "Named market, not advertised vacancy",
          "Off-list referencing before recommendation",
          "A scorecard the board signed before anyone was called",
        ],
      },
      {
        eyebrow: "Client journey",
        title: "Confidentiality is an operating system.",
        body: "Approaches are made by the lead consultant. The client’s name is not a recruiting tool. Candidates hear the brief before they hear the employer.",
        image: studio.recCandidate,
        alt: "A candidate arriving for a confidential conversation",
        flip: true,
      },
    ],
    monument: [
      { value: "1", label: "Named partner per mandate" },
      { value: "12m", label: "Guarantee on retained search" },
      { value: "0", label: "Public advertisements" },
      { value: "GCC+", label: "Mapped markets" },
    ],
    outlook: {
      title: "The appointment is the start of the work.",
      body: "A search that ends at signature is incomplete. The first hundred days are specified with the same care as the longlist.",
      image: photos.recCandidateWalk,
      alt: "Newly appointed leader walking into the organisation",
    },
  },
  "permanent-recruitment": {
    hero: photos.recInterviewTwo,
    heroAlt: "Structured interview setting for a permanent appointment",
    split: studio.recCandidate,
    splitAlt: "Professional candidate arriving for assessment",
    band: photos.reviewMeeting,
    bandAlt: "Evidence table used to score a permanent shortlist",
    gallery: [
      g(photos.interviewPair, "Interview room", "Assessment"),
      g(photos.recCandidateWalk, "Candidate arriving at the firm", "Arrival"),
      g(studio.recWorkforce, "Hiring panel mapping the role", "Calibration"),
      g(photos.recHiringPanel, "Hiring managers comparing evidence", "Context"),
      g(photos.interviewDesk, "Recruiter and candidate across the table", "The interview"),
      g(photos.recInterviewNotes, "Consultant taking notes against a scorecard", "Evidence"),
    ],
    chapters: [
      {
        eyebrow: "Talent acquisition",
        title: "A shortlist is an argument, not a pile of CVs.",
        body: "Each name arrives with verified tenure, a reason they would move, and the evidence that they can do this work — not adjacent work.",
        image: photos.reviewMeeting,
        alt: "Assessment materials prepared for a hiring panel",
      },
      {
        eyebrow: "Typical client requirements",
        title: "Speed without lowering the standard.",
        body: "Permanent hiring is often urgent. Urgency is a sequencing problem, not a reason to skip referencing.",
        image: photos.recHiringPanel,
        alt: "Hiring managers comparing evidence for the right hire",
        flip: true,
      },
    ],
    monument: [
      { value: "72h", label: "Typical first longlist" },
      { value: "3–5", label: "Names on a serious shortlist" },
      { value: "Verbal", label: "References before offer" },
      { value: "1:1", label: "Consultant ownership" },
    ],
    outlook: {
      title: "The hire has to survive month four.",
      body: "A placement that looks good in week one and unravels after probation is a failed search. We design for tenure.",
      image: photos.interviewPair,
      alt: "Quiet interview room",
    },
  },
  "contract-staffing": {
    hero: photos.warehouseOps,
    heroAlt: "Contract operations team providing immediate, compliant capacity",
    split: studio.opsApron,
    splitAlt: "Operations environment requiring surge capacity",
    band: studio.recWorkforce,
    bandAlt: "Managers planning a contract workforce",
    gallery: [
      g(photos.warehouseOps, "Floor needing cover", "Capacity"),
      g(studio.opsApron, "Operational surge", "Mobilisation"),
      g(studio.civicColonnade, "Compliance pathway", "Right to work"),
      g(photos.reviewMeeting, "Vetting table", "Controls"),
    ],
    chapters: [
      {
        eyebrow: "Operating model",
        title: "Contract is a control problem, not a cheaper permanent hire.",
        body: "We specify duration, supervision, visa pathway and exit on day one. A contractor without an owner is a liability.",
        image: studio.civicColonnade,
        alt: "Civic architecture representing compliance",
      },
    ],
    monument: [
      { value: "Days", label: "Time-to-desk when the brief is clean" },
      { value: "Visa", label: "Pathway named before start" },
      { value: "Exit", label: "Documented from day one" },
      { value: "Owner", label: "Named client manager" },
    ],
    outlook: {
      title: "Surge without theatre.",
      body: "The work is to add capacity that the organisation can actually absorb — then remove it cleanly.",
      image: studio.opsApron,
      alt: "Operational apron at dusk",
    },
  },
  "volume-hiring": {
    hero: studio.assessCentre,
    heroAlt: "Assessment day with a hiring cohort in the room",
    split: photos.recInterviewNotes,
    splitAlt: "Assessment centre ready for a cohort",
    band: photos.recHiringPanel,
    bandAlt: "Floor designed to absorb a cohort",
    gallery: [
      g(studio.opsApron, "Mobilisation", "Scale"),
      g(photos.recInterviewPanel, "Assessment centre", "Selection"),
      g(photos.recHiringPanel, "Absorption", "Onboarding"),
      g(studio.recWorkforce, "Programme leadership", "Governance"),
    ],
    chapters: [
      {
        eyebrow: "Implementation approach",
        title: "Volume is a factory with a conscience.",
        body: "Throughput without assessment quality is just a queue. We design waves, gates and a reject reason you can defend.",
        image: photos.recInterviewNotes,
        alt: "Assessment centre with a hiring cohort in the room",
      },
    ],
    monument: [
      { value: "Waves", label: "Hiring sequenced, not dumped" },
      { value: "Gates", label: "Quality holds at scale" },
      { value: "SLA", label: "Time-to-offer published" },
      { value: "Ethics", label: "No inventory treatment of people" },
    ],
    outlook: {
      title: "The organisation must be ready for the people.",
      body: "A hundred hires into an unprepared floor is not a programme. It is churn with a project name.",
      image: photos.recHiringPanel,
      alt: "Office floor awaiting a cohort",
    },
  },
  "international-recruitment": {
    hero: photos.chauffeurAirportCrowd,
    heroAlt: "International hire arriving for a new role",
    split: studio.chauffeurAirport,
    splitAlt: "Arrival logistics for a relocating professional",
    band: studio.civicColonnade,
    bandAlt: "Right-to-work and civic process architecture",
    gallery: [
      g(studio.opsApron, "Mobilisation", "Movement"),
      g(studio.civicColonnade, "Visa pathway", "Compliance"),
      g(studio.recCandidate, "Candidate care", "Landing"),
      g(photos.execConversation, "Family brief", "Household"),
    ],
    chapters: [
      {
        eyebrow: "Market dynamics",
        title: "The family is often the deal.",
        body: "International offers fail on schooling, spouse work and housing more often than on salary. Those conversations happen before the resignation, not after the landing.",
        image: photos.execConversation,
        alt: "Family-office setting for a relocation briefing",
        flip: true,
      },
    ],
    monument: [
      { value: "Loaded", label: "Cost of hire includes landing" },
      { value: "Named", label: "Visa owner on the plan" },
      { value: "30d", label: "Landing plan, not a flight" },
      { value: "Ethical", label: "No candidate-side fees" },
    ],
    outlook: {
      title: "A relocation is an operating project.",
      body: "We treat visa, housing and the first thirty days of work as one journey with one owner.",
      image: studio.civicColonnade,
      alt: "Civic colonnade",
    },
  },
  "hr-strategy-advisory": {
    hero: photos.strategySession,
    heroAlt: "Quiet strategy room used for board-level HR advisory",
    split: studio.recWorkforce,
    splitAlt: "Leadership working through a people plan",
    band: photos.recHiringPanel,
    bandAlt: "The organisation the plan has to run in",
    gallery: [
      g(photos.roundTable, "Advisory room", "Perspective"),
      g(photos.boardroom, "Board setting", "Governance"),
      g(photos.recHiringPanel, "Operating reality", "Structure"),
      g(photos.execConversation, "Confidential counsel", "Retainer"),
    ],
    chapters: [
      {
        eyebrow: "Executive perspective",
        title: "A people plan the finance director can price.",
        body: "Strategy that cannot be budgeted is a speech. We write outcomes, owners, cost and a date.",
        image: photos.boardroom,
        alt: "Boardroom prepared for a people-strategy discussion",
      },
    ],
    monument: [
      { value: "3", label: "Horizons: stabilise, professionalise, scale" },
      { value: "14d", label: "Diagnostic window" },
      { value: "8", label: "Metrics worth reporting monthly" },
      { value: "1:1", label: "Named senior adviser" },
    ],
    outlook: {
      title: "Strategy is real once someone owns a date.",
      body: "Every recommendation is handed over with an owner, an effort estimate and a review point.",
      image: photos.roundTable,
      alt: "Dark strategy room",
    },
  },
  "organisational-design": {
    hero: studio.orgFloor,
    heroAlt: "Leaders testing organisational options on a workshop wall",
    split: studio.recWorkforce,
    splitAlt: "Leaders mapping accountabilities",
    band: photos.boardroom,
    bandAlt: "Board-level structure decision",
    gallery: [
      g(photos.recHiringPanel, "The floor", "Work"),
      g(studio.recWorkforce, "Design session", "Decisions"),
      g(photos.roundTable, "Confidential options", "Restructure"),
      g(photos.workshopWall, "Leaders briefing the organisation on a new structure", "Delivery"),
    ],
    chapters: [
      {
        eyebrow: "Capability architecture",
        title: "Structure is a workflow, not a chart.",
        body: "We map the work and the decisions attached to it, then rebuild reporting lines around that — not around history or personalities.",
        image: studio.recWorkforce,
        alt: "Leaders at a structure workshop",
      },
    ],
    monument: [
      { value: "Work", label: "Mapped before boxes" },
      { value: "Spans", label: "Designed, not inherited" },
      { value: "Legal", label: "Consultation planned with the chart" },
      { value: "0", label: "Copied templates" },
    ],
    outlook: {
      title: "Restructures fail on communication.",
      body: "The messaging, the legal steps and the new chart are one plan. Logic without delivery is a slide.",
      image: photos.workshopWall,
      alt: "Leaders briefing the organisation on a new structure",
    },
  },
  "workforce-planning": {
    hero: studio.recWorkforce,
    heroAlt: "Leadership working through workforce scenarios",
    split: photos.recHiringPanel,
    splitAlt: "The organisation whose demand is being modelled",
    band: photos.roundTable,
    bandAlt: "Scenario room for workforce strategy",
    gallery: [
      g(studio.recWorkforce, "Scenario work", "Demand"),
      g(photos.recHiringPanel, "Capacity", "Supply"),
      g(studio.opsApron, "Mobilisation", "Build vs buy"),
      g(photos.boardroom, "Board choices", "Trade-offs"),
    ],
    chapters: [
      {
        eyebrow: "Strategic priorities",
        title: "Headcount is a model, not a mood.",
        body: "We connect commercial plans to roles, skills, cost and timing — so the board can see the trade-off before it hires or freezes.",
        image: photos.boardroom,
        alt: "Boardroom for workforce decisions",
        flip: true,
      },
    ],
    monument: [
      { value: "Demand", label: "Modelled from the plan" },
      { value: "Supply", label: "Internal then market" },
      { value: "Cost", label: "Fully loaded, not salary" },
      { value: "Date", label: "Phased, not hoped" },
    ],
    outlook: {
      title: "The plan has to survive a bad quarter.",
      body: "Workforce strategy that only works in the upside case is a wish. We write the downside case too.",
      image: photos.roundTable,
      alt: "Quiet scenario room",
    },
  },
  "employee-relations": {
    hero: photos.europeanEmptyBoard,
    heroAlt: "Confidential European room for a sensitive employee-relations matter",
    split: photos.execConversation,
    splitAlt: "Private counsel setting",
    band: studio.civicColonnade,
    bandAlt: "The legal and civic context of employment",
    gallery: [
      g(photos.roundTable, "Confidentiality", "Case"),
      g(studio.civicColonnade, "Law", "Process"),
      g(photos.interviewPair, "Conversation", "Fairness"),
      g(photos.execConversation, "Counsel", "Judgement"),
    ],
    chapters: [
      {
        eyebrow: "Why this matters",
        title: "Process is the product.",
        body: "Employee relations is judged on whether a reasonable person would recognise the steps. We design those steps before the difficult conversation.",
        image: studio.civicColonnade,
        alt: "Civic architecture standing in for due process",
      },
    ],
    monument: [
      { value: "File", label: "Evidence before action" },
      { value: "Script", label: "Managers not left alone" },
      { value: "Law", label: "UAE and free-zone aligned" },
      { value: "Tone", label: "Firm, not theatrical" },
    ],
    outlook: {
      title: "The organisation has a memory.",
      body: "How you handle one case teaches everyone else what is real. We treat that as strategy.",
      image: photos.roundTable,
      alt: "Confidential advisory room",
    },
  },
  "hr-outsourcing": {
    hero: studio.contactDesk,
    heroAlt: "A professional-services desk that can run HR operations",
    split: photos.recHiringPanel,
    splitAlt: "The client floor the desk serves",
    band: photos.workshopWall,
    bandAlt: "Operating rhythm and handover",
    gallery: [
      g(photos.recCandidateWalk, "The desk", "Service"),
      g(photos.recHiringPanel, "The floor", "Managers"),
      g(studio.civicColonnade, "Compliance", "Calendar"),
      g(photos.roundTable, "Escalation", "Advice"),
    ],
    chapters: [
      {
        eyebrow: "Operating model",
        title: "Outsourcing is a split of work, not a dump of work.",
        body: "We write what stays with line managers, what sits on the desk, and what still needs a named adviser.",
        image: photos.recHiringPanel,
        alt: "Client organisation the HR desk supports",
        flip: true,
      },
    ],
    monument: [
      { value: "SLA", label: "Queries with a clock" },
      { value: "Cycle", label: "Monthly operating rhythm" },
      { value: "Escalation", label: "Named, not a mailbox" },
      { value: "Keep", label: "Culture stays inside" },
    ],
    outlook: {
      title: "A desk without an adviser is a coordinator.",
      body: "Operations can be run. Judgement still needs a senior person. We staff both.",
      image: photos.roundTable,
      alt: "Advisory room behind the desk",
    },
  },
  "leadership-development": {
    hero: studio.leadForum,
    heroAlt: "Leaders in a working development session",
    split: photos.coachingOneToOne,
    splitAlt: "One-to-one development setting",
    band: studio.recLeadership,
    bandAlt: "Leaders returning to the work",
    gallery: [
      g(photos.workshopWall, "Cohort", "Forum"),
      g(photos.coachingOneToOne, "Practice", "Conversation"),
      g(photos.mentoring, "Curriculum", "Craft"),
      g(studio.recLeadership, "Back at work", "Transfer"),
    ],
    chapters: [
      {
        eyebrow: "From strategy to execution",
        title: "Development that cannot be seen in the diary is theatre.",
        body: "We build programmes around the conversations managers actually have — performance, conflict, hiring — then watch those conversations change.",
        image: photos.coachingOneToOne,
        alt: "Two chairs set for a development conversation",
      },
    ],
    monument: [
      { value: "Work", label: "Live problems, not cases" },
      { value: "Cohort", label: "Peers who will still meet" },
      { value: "Observed", label: "Practice, not slides" },
      { value: "Transfer", label: "Measured in the role" },
    ],
    outlook: {
      title: "You cannot outsource becoming a manager.",
      body: "We design the conditions. The organisation still has to let people practise.",
      image: photos.mentoring,
      alt: "Leaders in a working development session",
    },
  },
  "succession-planning": {
    hero: photos.boardChairs,
    heroAlt: "Board table where succession is actually decided",
    split: studio.recLeadership,
    splitAlt: "The next leader walking the organisation",
    band: photos.execConversation,
    bandAlt: "Confidential succession briefing",
    gallery: [
      g(photos.boardroom, "Board", "Risk"),
      g(studio.recLeadership, "Bench", "Readiness"),
      g(photos.coachingOneToOne, "Development", "Gaps"),
      g(photos.execConversation, "Owners", "Continuity"),
    ],
    chapters: [
      {
        eyebrow: "Key considerations",
        title: "Succession is a risk register, not a talent pageant.",
        body: "We name the seats that would hurt if they emptied next quarter, then tell the truth about who is ready — and who is not.",
        image: studio.recLeadership,
        alt: "Potential successor in the organisation",
        flip: true,
      },
    ],
    monument: [
      { value: "Seats", label: "Critical roles named" },
      { value: "Ready", label: "Now / 12m / 36m" },
      { value: "Gaps", label: "Hired or developed" },
      { value: "Quiet", label: "No public lists" },
    ],
    outlook: {
      title: "Hope is not a bench.",
      body: "If the only successor is the incumbent working longer, you do not have a plan.",
      image: photos.boardroom,
      alt: "Boardroom",
    },
  },
  "executive-coaching": {
    hero: photos.coachingOneToOne,
    heroAlt: "Executive and coach in a confidential working session",
    split: photos.roundTable,
    splitAlt: "Private coaching room",
    band: studio.recLeadership,
    bandAlt: "The work the coaching has to change",
    gallery: [
      g(photos.coachingOneToOne, "The room", "Session"),
      g(photos.roundTable, "Privacy", "Contract"),
      g(studio.recLeadership, "The role", "Transfer"),
      g(photos.execConversation, "Sponsor", "Alignment"),
    ],
    chapters: [
      {
        eyebrow: "Operating principles",
        title: "Coaching without a sponsor contract is a conversation.",
        body: "We agree with the executive and the organisation what will change, what stays confidential, and how progress will be recognised without theatre.",
        image: photos.execConversation,
        alt: "Sponsor briefing for a coaching engagement",
      },
    ],
    monument: [
      { value: "Contract", label: "Three-way, written" },
      { value: "Hours", label: "Enough to change a habit" },
      { value: "Live", label: "The actual job as curriculum" },
      { value: "End", label: "Dated, not endless" },
    ],
    outlook: {
      title: "The test is the next difficult meeting.",
      body: "If behaviour does not move where it is costly, the engagement did not work.",
      image: studio.recLeadership,
      alt: "Executive returning to the work",
    },
  },
  "corporate-training": {
    hero: studio.trainingHall,
    heroAlt: "Professionals in a live corporate training session",
    split: photos.mentoring,
    splitAlt: "Faculty working with a cohort",
    band: photos.recHiringPanel,
    bandAlt: "The floor where training must transfer",
    gallery: [
      g(photos.workshopWall, "Room", "Craft"),
      g(photos.mentoring, "Delivery", "Cohort"),
      g(photos.coachingOneToOne, "Practice", "Skill"),
      g(photos.recHiringPanel, "Transfer", "Work"),
    ],
    chapters: [
      {
        eyebrow: "Sector applications",
        title: "Curriculum follows the job, not a catalogue.",
        body: "Hospitality, property, corporate and household work need different rooms. We write programmes that managers will actually use the following Monday.",
        image: studio.hospCorridor,
        alt: "Operational setting training must serve",
        flip: true,
      },
    ],
    monument: [
      { value: "Monday", label: "Transfer test" },
      { value: "Live", label: "In-person when it matters" },
      { value: "Assessed", label: "Not attendance theatre" },
      { value: "Owned", label: "Handover to internal faculty" },
    ],
    outlook: {
      title: "Training is cheaper than churn — if it is real.",
      body: "We refuse slide libraries dressed as capability.",
      image: photos.trainingSeminar,
      alt: "Professionals practising a skill they will use on the floor",
    },
  },
  "performance-management": {
    hero: photos.reviewMeeting,
    heroAlt: "A review conversation designed to be usable",
    split: studio.recWorkforce,
    splitAlt: "Calibration among managers",
    band: photos.recHiringPanel,
    bandAlt: "The organisation the cycle must run in",
    gallery: [
      g(photos.interviewPair, "The conversation", "Review"),
      g(studio.recWorkforce, "Calibration", "Fairness"),
      g(photos.roundTable, "Design", "Cycle"),
      g(photos.recHiringPanel, "Managers", "Use"),
    ],
    chapters: [
      {
        eyebrow: "Decision framework",
        title: "Fewer objectives, written in language a person can act on.",
        body: "The annual review should contain no surprises. That only happens if the cycle is a conversation, not a form.",
        image: studio.recWorkforce,
        alt: "Managers calibrating performance",
      },
    ],
    monument: [
      { value: "3–5", label: "Objectives, not twenty" },
      { value: "4", label: "Touchpoints a year" },
      { value: "Same", label: "A rating means one thing" },
      { value: "20m", label: "Admin a manager will do" },
    ],
    outlook: {
      title: "If managers bypass it, the design is wrong.",
      body: "We watch what people actually do, then cut the process until they will use it.",
      image: photos.interviewPair,
      alt: "Review setting",
    },
  },
  "assessment-referencing": {
    hero: photos.recInterviewNotes,
    heroAlt: "Consultant scoring a confidential interview against a written scorecard",
    split: photos.recHiringPanel,
    splitAlt: "Hiring managers calibrating a shortlist against evidence",
    band: photos.recInterviewPanel,
    bandAlt: "An interview panel taking evidence in a quiet room",
    gallery: [
      g(photos.recInterviewNotes, "Notes scored against a signed profile", "Scorecard"),
      g(photos.reviewMeeting, "Panel comparing evidence, not impressions", "Calibration"),
      g(photos.documentsDesk, "The file a closed session can use", "File"),
      g(photos.recHiringPanel, "Managers who own a criterion each", "Panel"),
      g(photos.interviewDesk, "The same questions, in the same order", "Interview"),
    ],
    chapters: [
      {
        eyebrow: "How we take evidence",
        title: "Chemistry is recorded. It does not get a veto.",
        body: "A scorecard signed before anyone is seen is the only way two candidates are comparable. Off-list references then test the story the interview produced.",
        image: photos.recInterviewNotes,
        alt: "Interview notes against a written success profile",
        points: [
          "Scorecard before the first conversation",
          "Off-list, not nominated friends",
          "A pack that names how the preferred name fails",
        ],
      },
      {
        eyebrow: "Client journey",
        title: "The committee must be able to recommend without the consultant in the room.",
        body: "If the notes only make sense to the person who took them, you do not have a process. You have a personality.",
        image: photos.reviewMeeting,
        alt: "A hiring committee working from a written pack",
        flip: true,
      },
    ],
    monument: [
      { value: "Pre", label: "Scorecard before interview" },
      { value: "Off-list", label: "References" },
      { value: "Written", label: "Comparable notes" },
      { value: "1", label: "Named assessor" },
    ],
    outlook: {
      title: "If you cannot write why this name, you do not have a recommendation.",
      body: "Assessment is how a board survives the appointment when the honeymoon ends.",
      image: photos.recInterviewPanel,
      alt: "Panel closing on evidence",
    },
  },
  "offer-onboarding": {
    hero: photos.recOfferSigning,
    heroAlt: "Offer documents being signed at the close of an appointment",
    split: photos.clientHandover,
    splitAlt: "Handover as the appointment begins",
    band: photos.recCandidateWalk,
    bandAlt: "A newly appointed professional walking into the organisation",
    gallery: [
      g(photos.recOfferSigning, "Terms that match the brief", "Close"),
      g(photos.contractSigning, "The letter the candidate can explain at home", "Terms"),
      g(photos.recCandidateWalk, "Arrival into real work", "Day one"),
      g(photos.clientHandover, "A review against the hundred-day plan", "Landing"),
    ],
    chapters: [
      {
        eyebrow: "The expensive gap",
        title: "Signature is not the finish.",
        body: "An offer that drifted from the brief, a resignation mishandled, or a manager travelling for week one will undo a careful search.",
        image: photos.recOfferSigning,
        alt: "Offer close treated as a designed moment",
      },
      {
        eyebrow: "First hundred days",
        title: "Welcome lunches do not prevent month-four regret.",
        body: "We write day 30, 60 and 100 with the line manager while the search is still live.",
        image: photos.recCandidateWalk,
        alt: "The appointment walking into the work",
        flip: true,
      },
    ],
    monument: [
      { value: "100d", label: "Plan with the search" },
      { value: "1", label: "Partner still on the file" },
      { value: "Written", label: "Offer matches brief" },
      { value: "Week 3", label: "First recovery conversation" },
    ],
    outlook: {
      title: "A hire that unravels after probation is a failed search.",
      body: "The guarantee is a discipline. Someone has to still be on the file.",
      image: photos.clientHandover,
      alt: "Landing review",
    },
  },
  rpo: {
    hero: photos.teamCollaboration,
    heroAlt: "Embedded recruitment team running a live hiring operation",
    split: photos.screensTeam,
    splitAlt: "The stack the embedded team actually works",
    band: photos.agencyDesk,
    bandAlt: "A coordination desk with a Monday reporting rhythm",
    gallery: [
      g(photos.teamCollaboration, "The embedded team", "Operation"),
      g(photos.openOffice, "Hiring sitting inside the client", "Embed"),
      g(photos.screensTeam, "ATS used as an operating system", "System"),
      g(photos.agencyDesk, "Weekly rhythm, not emergencies", "Cadence"),
    ],
    chapters: [
      {
        eyebrow: "Operating model",
        title: "RPO is a reporting discipline first.",
        body: "One intake, one scorecard language, one Monday pack. Delivery follows the numbers leadership actually inspects.",
        image: photos.screensTeam,
        alt: "Pipeline and reporting in daily use",
      },
      {
        eyebrow: "Handover",
        title: "The test is the Monday after we leave.",
        body: "We build the muscle in the client team. An embedded operation that cannot be transferred is a dependency, not a function.",
        image: photos.teamCollaboration,
        alt: "Client and consultant running the same rhythm",
        flip: true,
      },
    ],
    monument: [
      { value: "Embedded", label: "On your stack" },
      { value: "1", label: "Intake language" },
      { value: "SLA", label: "Time-to-evidence" },
      { value: "Handover", label: "Designed from day one" },
    ],
    outlook: {
      title: "Hiring that runs as a function, not a favour.",
      body: "Show us the workforce plan. We will tell you if RPO is the model.",
      image: photos.openOffice,
      alt: "Hiring as a function inside the business",
    },
  },
  "talent-mapping": {
    hero: photos.planningBoard,
    heroAlt: "A named market being worked as a decision product",
    split: photos.strategyGlassBoard,
    splitAlt: "Leadership reading organisations and incumbents",
    band: photos.consultancy,
    bandAlt: "A board pack, not a spreadsheet dump",
    gallery: [
      g(photos.planningBoard, "Organisations named", "Frame"),
      g(photos.analytics, "Mobility and structure", "Read"),
      g(photos.strategyGlassBoard, "The decision the map is for", "Decide"),
      g(photos.consultancy, "A pack a closed session can use", "Pack"),
    ],
    chapters: [
      {
        eyebrow: "Research product",
        title: "The first three names are not the market.",
        body: "A map names incumbents, adjacency, mobility and who must not be approached — before anyone is called.",
        image: photos.planningBoard,
        alt: "Market map in working form",
      },
      {
        eyebrow: "When to wait",
        title: "Sometimes the honest output is do not search yet.",
        body: "Boards commission maps for succession, new geographies and roles that have never existed. A premature search burns the only names that were ever going to move.",
        image: photos.strategyGlassBoard,
        alt: "Leaders deciding whether to open a search",
        flip: true,
      },
    ],
    monument: [
      { value: "Named", label: "Incumbents" },
      { value: "Off-limits", label: "Before approach" },
      { value: "Dated", label: "Shelf life stated" },
      { value: "Board", label: "Reading, not a dump" },
    ],
    outlook: {
      title: "If you cannot name the market, you are not ready to approach it.",
      body: "The map can precede a search, replace a weak one, or stand alone as intelligence.",
      image: photos.consultancy,
      alt: "Research prepared for a closed session",
    },
  },
  "interim-management": {
    hero: photos.execWalking,
    heroAlt: "An interim executive walking into an organisation that needs a decision-maker now",
    split: photos.execBoardroomSenior,
    splitAlt: "Authority granted in the first days of an assignment",
    band: photos.twoFounders,
    bandAlt: "Handover designed with the arrival",
    gallery: [
      g(photos.execWalking, "A start that is a real Monday", "Arrival"),
      g(photos.execBoardroomSenior, "Decisions the seat was vacant for", "Authority"),
      g(photos.corridorWalk, "The function being held", "Cover"),
      g(photos.twoFounders, "A designed exit", "Handover"),
    ],
    chapters: [
      {
        eyebrow: "Assignment, not availability",
        title: "The letter is the product.",
        body: "Outcomes, authority, length and what ‘done’ looks like. An interim without those four things is an expensive guest.",
        image: photos.execBoardroomSenior,
        alt: "An assignment being held at leadership level",
      },
      {
        eyebrow: "Cover versus search",
        title: "Two mandates. Do not confuse them.",
        body: "An interim can hold a seat while retained search runs. Conversion to permanent is a new instruction, freshly referenced.",
        image: photos.twoFounders,
        alt: "Principals agreeing the end of an assignment",
        flip: true,
      },
    ],
    monument: [
      { value: "Mon", label: "Typical start" },
      { value: "Named", label: "Authority" },
      { value: "Exit", label: "Designed at arrival" },
      { value: "Cover", label: "Or transition — chosen" },
    ],
    outlook: {
      title: "A vacant chair is a decision.",
      body: "Interim is how you buy time without pretending the gap is fine.",
      image: photos.execWalking,
      alt: "Leadership arriving to hold the seat",
    },
  },
  "employer-branding": {
    hero: photos.marketingTeam,
    heroAlt: "Leadership working the employer proposition as a set of commitments",
    split: photos.printBranding,
    splitAlt: "Artefacts candidates actually see",
    band: photos.womanPresenting,
    bandAlt: "A proposition being presented as proof, not adjectives",
    gallery: [
      g(photos.marketingTeam, "The proposition with people who hire", "Write"),
      g(photos.printBranding, "What a candidate is sent", "Artefacts"),
      g(photos.interviewPair, "Where the brand is kept or broken", "The room"),
      g(photos.officeLounge, "The workplace the copy must survive", "Proof"),
    ],
    chapters: [
      {
        eyebrow: "Proof before copy",
        title: "A campaign cannot outrun a dishonest interview.",
        body: "We start with join, stay and leave evidence. Then we write commitments hiring managers can keep on a bad Tuesday.",
        image: photos.interviewPair,
        alt: "The conversation where employer brand is tested",
      },
      {
        eyebrow: "Managers as the channel",
        title: "Candidates believe the last person they met.",
        body: "If that hiring manager improvises, your brand is whatever they happened to say. The playbook is the work.",
        image: photos.womanPresenting,
        alt: "Managers being given language they can actually use",
        flip: true,
      },
    ],
    monument: [
      { value: "Proof", label: "Before copy" },
      { value: "Managers", label: "Primary channel" },
      { value: "Offer", label: "The brand test" },
      { value: "0", label: "Unevidenced slogans" },
    ],
    outlook: {
      title: "Communications can only tell the truth faster.",
      body: "Communications can only tell the truth faster. We would rather write a smaller, true proposition.",
      image: photos.printBranding,
      alt: "Artefacts that have to survive the hallway",
    },
  },
};

const reVisuals: Record<string, AppliedVisual> = {
  recruitment: {
    hero: photos.reAgentMeeting,
    heroAlt: "Brokerage leadership reviewing producers on the sales floor",
    split: photos.rePeopleDesk,
    splitAlt: "Agent desk with live pipeline work in progress",
    band: photos.reTeamMeeting,
    bandAlt: "Sales managers calibrating desk targets and listings",
    gallery: [
      g(photos.rePeopleHandshake, "Producer with a client at viewing stage", "Floor"),
      g(photos.reNegotiation, "Transaction table — evidence before chemistry", "Close"),
      g(photos.recInterviewNotes, "Scorecard against verified deal history", "Assessment"),
      g(photos.recOfferSigning, "Offer agreed for a producing desk", "Appointment"),
      g(photos.rePeopleTeam, "Floor leadership after a completed hire", "The panel"),
    ],
    chapters: [
      {
        eyebrow: "Market opportunity",
        title: "We recruit producers, not occupancy.",
        body: "Transaction history, community fluency and self-sourced listings are verified before the interview. A desk that cannot bill in ninety days is not a hire. It is a cost.",
        image: photos.rePeopleHandshake,
        alt: "Producer with client — verified transaction behaviour",
        points: [
          "Named, dated transactions",
          "Segment match — off-plan is not secondary",
          "Onboarding milestones in the placement",
        ],
      },
      {
        eyebrow: "Value creation",
        title: "The first listing is the guarantee made visible.",
        body: "We do not leave a new agent to invent a method. The first-viewing and first-listing milestones are part of the search.",
        image: photos.reNegotiation,
        alt: "Transaction table — first listing in the placement plan",
        flip: true,
      },
    ],
    monument: [
      { value: "10", label: "Desks we cover" },
      { value: "72h", label: "First market map" },
      { value: "GCC", label: "Sourcing" },
      { value: "Evidence", label: "Before shortlist" },
    ],
    outlook: {
      title: "A hungry junior and a proven producer are a portfolio, not a slogan.",
      body: "We help you choose the mix against desk economics — not against hope.",
      image: photos.rePeopleTeam,
      alt: "Sales floor leadership after a completed mandate",
    },
  },
  "brokerage-solutions": {
    hero: photos.reTeamMeeting,
    heroAlt: "Brokerage leadership working the operating model around a table",
    split: studio.reGallery,
    splitAlt: "The sales floor to be structured",
    band: studio.reAdvisory,
    bandAlt: "Operating-model design for a brokerage",
    gallery: [
      g(photos.rePeopleHandshake, "Agent with a client on the floor", "Floor"),
      g(photos.reNegotiation, "Transaction table", "Rules"),
      g(studio.reGallery, "Sales gallery the floor sells from", "Pods"),
      g(studio.reAdvisory, "Operating model with an architectural model", "Governance"),
    ],
    chapters: [
      {
        eyebrow: "Operating model",
        title: "Agents are throughput. The design is listing rights, leads and exit.",
        body: "We write the conflicts, the commission disputes and the ninety-day onboarding so the principal can leave the country without the floor stalling.",
        image: studio.reAdvisory,
        alt: "Advisory table with an architectural model",
      },
    ],
    monument: [
      { value: "Written", label: "Conflicts and commission" },
      { value: "90d", label: "Onboarding programme" },
      { value: "Pods", label: "Only with a real leader" },
      { value: "RERA", label: "Aligned" },
    ],
    outlook: {
      title: "Fairness is a retention product.",
      body: "Agents leave opaque lead allocation faster than they leave headline commission.",
      image: studio.reCommercial,
      alt: "Commercial lobby",
    },
  },
  "management-consultancy": {
    hero: studio.reAdvisory,
    heroAlt: "Property leadership working through an operating plan",
    split: studio.reAdvisory,
    splitAlt: "Strategy model for a property company",
    band: studio.reDevelopment,
    bandAlt: "Growth sequenced against capacity",
    gallery: [
      g(studio.reInvestment, "Market", "Context"),
      g(studio.reAdvisory, "Model", "Design"),
      g(studio.reCapital, "Board view", "Governance"),
      g(studio.reDevelopment, "Growth", "Sequence"),
    ],
    chapters: [
      {
        eyebrow: "Strategic outlook",
        title:
          "A property firm that only works when the founder is on the floor is not yet a firm.",
        body: "The arc is strategy, structure, people, process, performance, growth — entered at the point of pain, not at the start of a brochure.",
        image: studio.reCapital,
        alt: "Penthouse view used as a board-level vantage",
        flip: true,
      },
    ],
    monument: [
      { value: "8", label: "Stages of the arc" },
      { value: "1", label: "Sector: property only" },
      { value: "Q", label: "Review cadence" },
      { value: "Honest", label: "Forecast or nothing" },
    ],
    outlook: {
      title: "One number, managed.",
      body: "Most brokerages track too many metrics. We pick the few that move.",
      image: studio.reInvestment,
      alt: "Institutional towers",
    },
  },
  "sales-consultancy": {
    hero: photos.reKitchenViewing,
    heroAlt: "Sales consultant walking buyers through a property",
    split: studio.reGallery,
    splitAlt: "Conversion happens in rooms like this",
    band: studio.reUrban,
    bandAlt: "Demand in a real community",
    gallery: [
      g(photos.rePeopleViewing, "The viewing", "Listing"),
      g(photos.reNegotiation, "The close", "Conversion"),
      g(photos.rePeopleHandshake, "Trust in the room", "Suite"),
      g(photos.reBuyersHome, "Buyers at the asset", "Demand"),
    ],
    chapters: [
      {
        eyebrow: "Client journey",
        title: "Most brokerages do not have a lead problem.",
        body: "They have a follow-up and pipeline-hygiene problem that more spend makes more expensive. We rebuild stages, speed-to-lead and forecast truth.",
        image: studio.reGallery,
        alt: "Sales gallery where conversion happens",
      },
    ],
    monument: [
      { value: "Minutes", label: "Speed to first touch" },
      { value: "Stages", label: "Entry and exit criteria" },
      { value: "Weighted", label: "Forecast a manager can argue" },
      { value: "CRM", label: "Where work happens" },
    ],
    outlook: {
      title: "Activity is not a leading indicator.",
      body: "Calls to the same five warm names are not a pipeline.",
      image: studio.reUrban,
      alt: "Urban residential street",
    },
  },
  "property-management": {
    hero: photos.reKeyHandover,
    heroAlt: "Property manager handing keys to an owner after a completed transaction",
    split: studio.reCommercial,
    splitAlt: "Managed lobby and common parts",
    band: studio.reUrban,
    bandAlt: "A portfolio in a real street",
    gallery: [
      g(studio.reResidential, "Asset", "Yield"),
      g(studio.reCommercial, "Common parts", "Experience"),
      g(studio.reUrban, "Portfolio", "Occupancy"),
      g(studio.domLinen, "Operations", "Care of the asset"),
    ],
    chapters: [
      {
        eyebrow: "Asset strategy",
        title: "Yield and the first-time fix are the same problem.",
        body: "We design onboarding, maintenance SLAs, arrears and renewals as one operating system a landlord can audit.",
        image: studio.reCommercial,
        alt: "Managed commercial lobby",
        flip: true,
      },
    ],
    monument: [
      { value: "Void", label: "Days designed down" },
      { value: "SLA", label: "Works with a panel" },
      { value: "Renewal", label: "Cheaper than a void" },
      { value: "Pack", label: "A landlord will read" },
    ],
    outlook: {
      title: "If it lives in WhatsApp, it cannot be handed over.",
      body: "Maintenance that exists only in a manager’s phone is not an operation.",
      image: studio.reResidential,
      alt: "Residential villa asset",
    },
  },
  technology: {
    hero: studio.digInfrastructure,
    heroAlt: "Infrastructure that has to disappear into the brokerage workflow",
    split: studio.reGallery,
    splitAlt: "Sales gallery the platform has to support",
    band: photos.consultancy,
    bandAlt: "Consultants specifying the workflow before the vendor",
    gallery: [
      g(studio.reListing, "Listing photography the system has to carry", "Content"),
      g(photos.laptopWork, "The desk the CRM has to serve", "Workflow"),
      g(studio.reAdvisory, "Deal table the stack has to support", "Judgement"),
      g(photos.developerDesk, "Build and configuration", "Delivery"),
      g(photos.screensTeam, "The floor adopting the system", "Adoption"),
    ],
    chapters: [
      {
        eyebrow: "Operating model",
        title: "Software that does not change a viewing is decoration.",
        body: "We specify the workflow first — listing, enquiry, viewing, offer — then choose the system that can carry it. Tools follow the desk, not the other way around.",
        image: photos.reviewMeeting,
        alt: "Leaders reviewing the workflow the system has to carry",
      },
    ],
    monument: [
      { value: "Truth", label: "Stale deals visible Mondays" },
      { value: "Adopt", label: "Floor training until it sticks" },
      { value: "Five", label: "Views leadership opens" },
      { value: "Buy", label: "CRM — build only the edges" },
    ],
    outlook: {
      title: "Implementation is the product.",
      body: "The same platform succeeds or fails on field design and whether managers inspect it.",
      image: studio.digitalCorridor,
      alt: "Systems corridor behind the sales floor",
    },
  },
  "marketing-brand": {
    hero: photos.marketingTeam,
    heroAlt: "Brand materials prepared for a brokerage campaign",
    split: studio.reListing,
    splitAlt: "Listing photography being prepared for the campaign",
    band: photos.reKitchenViewing,
    bandAlt: "The home the campaign has to sell",
    gallery: [
      g(photos.rePeopleDesk, "Keys handed across the listing table", "Close"),
      g(photos.rePeopleHandshake, "Listing conversion with a client", "Outcome"),
      g(photos.reBuyersHome, "The buyer journey the brand has to hold", "Presence"),
      g(photos.brainstorm, "Campaign planning with the numbers on the table", "Planning"),
      g(photos.reNegotiation, "Offer conversation the campaign must convert", "The hour"),
    ],
    chapters: [
      {
        eyebrow: "How we position the brand",
        title: "Brand is why a landlord calls and why a producer answers.",
        body: "Campaigns that cannot be attributed to a closed deal are theatre. We close the loop into the CRM.",
        image: photos.rePeopleViewing,
        alt: "Agent welcoming a buyer — the brand as the client experiences it",
        flip: true,
      },
    ],
    monument: [
      { value: "CPL", label: "Measured to qualified lead" },
      { value: "Listing", label: "Photography, plan, copy" },
      { value: "Few", label: "Personal brands, well supported" },
      { value: "Loop", label: "Creative to closed deal" },
    ],
    outlook: {
      title: "Pretty listings, dead leads.",
      body: "Photography without speed-to-lead is a brochure.",
      image: photos.reKeyHandover,
      alt: "Keys handed over after a branded listing campaign",
    },
  },
  "training-programs": {
    hero: photos.mentoring,
    heroAlt: "Brokerage cohort in a live training session",
    split: photos.trainingSeminar,
    splitAlt: "Faculty delivering a module to licensed agents",
    band: photos.coachingOneToOne,
    bandAlt: "One-to-one craft coaching after the classroom",
    gallery: [
      g(photos.workshopWall, "Working session on the method this firm sells", "Workshop"),
      g(photos.teamLaptops, "Agents practising pipeline and CRM as a class", "Practice"),
      g(studio.trainRoom, "The training room as a standing institution", "The room"),
      g(studio.trainingHall, "Cohort between modules", "Cohort"),
      g(photos.recCoachingChairs, "Role-play the floor will actually use", "Rehearsal"),
    ],
    chapters: [
      {
        eyebrow: "From strategy to execution",
        title: "A licence is not a producer.",
        body: "We build a curriculum, a calendar and an assessment. Motivational mornings do not survive month six.",
        image: photos.workshopWall,
        alt: "Faculty running a working session with a producing desk",
      },
    ],
    monument: [
      { value: "90d", label: "New-agent programme" },
      { value: "Observed", label: "Viewings, not slides" },
      { value: "Cert", label: "Evidence or not" },
      { value: "Faculty", label: "Us, or your leaders" },
    ],
    outlook: {
      title: "Training is cheaper than a desk that never billed.",
      body: "The training program exists to cut early churn, not to decorate a careers page.",
      image: studio.orgWorkshop,
      alt: "Leaders taking the training program method back to the floor",
    },
  },
  "advisory-support": {
    hero: photos.londonCanary,
    heroAlt: "Canary Wharf — standing counsel for owners and boards",
    split: studio.reCapital,
    splitAlt: "The vantage of an owner or board",
    band: studio.reInvestment,
    bandAlt: "The market the advice has to survive",
    gallery: [
      g(studio.reAdvisory, "Counsel", "Monthly"),
      g(studio.reCapital, "Owners", "Pack"),
      g(studio.reInvestment, "Market", "Insight"),
      g(photos.roundTable, "Judgement", "Quiet"),
    ],
    chapters: [
      {
        eyebrow: "Executive perspective",
        title: "Most owners do not need another project.",
        body: "They need someone credible to think with — every month, with the numbers in front of them. We separate counsel from delivery so advice is not a sales channel.",
        image: photos.roundTable,
        alt: "Quiet room for retained counsel",
      },
    ],
    monument: [
      { value: "Mo.", label: "The same pack, same definitions" },
      { value: "Q", label: "Strategy revisited, not rewritten" },
      { value: "1:1", label: "Named adviser" },
      { value: "Ugly", label: "People issues included" },
    ],
    outlook: {
      title: "Lonely owners make expensive decisions.",
      body: "A retained adviser is cheaper than a strategy project you ignore.",
      image: studio.reCapital,
      alt: "Owner vantage over the city",
    },
  },
  "leasing-operations": {
    hero: photos.reKeyHandover,
    heroAlt: "Keys handed over at the start of a tenancy that has been specified",
    split: photos.rePeopleViewing,
    splitAlt: "A viewing run as a process, not a favour",
    band: photos.reHouseModern,
    bandAlt: "The asset occupancy has to fill",
    gallery: [
      g(photos.reKeyHandover, "Move-in as a designed moment", "Move-in"),
      g(photos.rePeopleViewing, "Qualification before the tour", "Viewing"),
      g(photos.deskPhone, "Enquiry with a time standard", "Enquiry"),
      g(photos.reHouseModern, "The book the operation serves", "Occupancy"),
    ],
    chapters: [
      {
        eyebrow: "Occupancy as a system",
        title: "Renewal is cheaper than a void — if someone owns the calendar.",
        body: "Enquiry, viewing, offer, move-in, stay, renew or exit. Each stage has an owner and a record another person can pick up.",
        image: photos.rePeopleViewing,
        alt: "Viewing operations as a weekly rhythm",
      },
    ],
    monument: [
      { value: "Weekly", label: "Funnel inspection" },
      { value: "Renewal", label: "Owned, not remembered" },
      { value: "Ejari", label: "In the sequence" },
      { value: "1", label: "Book owner" },
    ],
    outlook: {
      title: "If it lives in WhatsApp, it is not an operation.",
      body: "Leasing is the commercial engine of occupancy. Property management is the asset. They must talk; they are not the same desk.",
      image: photos.reKeyHandover,
      alt: "Tenancy start",
    },
  },
  "developer-sales": {
    hero: photos.reLobbyAtrium,
    heroAlt: "A residential atrium the sales suite has to represent honestly",
    split: photos.rePenthouseView,
    splitAlt: "Inventory as a specified product, not only a render",
    band: photos.reSigning,
    bandAlt: "Reservation becoming a contract",
    gallery: [
      g(photos.reLobbyAtrium, "The building the pitch must survive", "Product"),
      g(photos.rePenthouseView, "What is actually released", "Inventory"),
      g(photos.reSigning, "SPA, not theatre", "Close"),
      g(photos.rePeopleHandshake, "After-sales that matches the weekend", "After-sales"),
    ],
    chapters: [
      {
        eyebrow: "Launch as an operating system",
        title: "The sales gallery is the stage; inventory discipline is the show.",
        body: "Allocation, payment-plan fluency and the definition of a real reservation are written before the first weekend.",
        image: photos.reLobbyAtrium,
        alt: "The product a consultant has to tell the truth about",
      },
    ],
    monument: [
      { value: "72h", label: "Launch design" },
      { value: "2", label: "Buyer journeys" },
      { value: "Written", label: "Allocation" },
      { value: "SPA", label: "CRM stages" },
    ],
    outlook: {
      title: "Developer sales is a different craft from secondary.",
      body: "The product is a future. The floor is judged on inventory truth and what happens when the building is late.",
      image: photos.reSigning,
      alt: "Contract after a reservation",
    },
  },
  "sales-leadership": {
    hero: photos.rePeopleTeam,
    heroAlt: "Sales leadership working the floor with producers",
    split: photos.reAgentMeeting,
    splitAlt: "Manager and agent in a structured one-to-one",
    band: photos.rePeopleBoard,
    bandAlt: "Leadership panel calibrating a floor appointment",
    gallery: [
      g(photos.rePeopleDesk, "Leader reviewing pipeline with a producer", "Coaching"),
      g(photos.rePeopleHandshake, "Appointment closed — producer joins the floor", "Recruitment"),
      g(photos.reTeamMeeting, "Forecast and cadence with the management line", "Cadence"),
      g(photos.reBoardTalk, "Commercial leadership at the table", "Direction"),
      g(photos.recInterviewPanel, "Scorecarded leadership assessment", "Calibration"),
    ],
    chapters: [
      {
        eyebrow: "The middle layer",
        title: "A floor follows the people who coach it.",
        body: "We look for leaders who recruited their pod, can describe their one-to-one cadence and forecast within a narrow band — then check how their last team fared after they left.",
        image: photos.leadershipTalk,
        alt: "Leader coaching a producer against the scorecard",
        points: ["Direct reports who can be spoken to", "Forecast accuracy over quarters", "Compensation tied to team growth"],
      },
    ],
    monument: [
      { value: "Mid", label: "The layer we specialise in" },
      { value: "Verified", label: "Deal history, not titles" },
      { value: "1:1", label: "Consultant per mandate" },
      { value: "Discreet", label: "Replacement handling" },
    ],
    outlook: {
      title: "The best sales leaders are built into the floor, not bolted onto it.",
      body: "A new leader inherits either a method or a mess. The search is finished when the first ninety days are written down.",
      image: photos.reTeamSofa,
      alt: "New leadership settling into the operating cadence",
    },
  },
  "property-support": {
    hero: photos.reTeamTable,
    heroAlt: "The support team that keeps a brokerage floor running behind the scenes",
    split: photos.agencyDesk,
    splitAlt: "Marketing execution behind the floor",
    band: photos.documentsDesk,
    bandAlt: "Transaction administration done properly",
    gallery: [
      g(photos.reTeamTable, "Coordinators keeping the pipeline honest", "Coordination"),
      g(photos.agencyDesk, "Marketing execution behind the floor", "Marketing"),
      g(photos.deskPhone, "Front of house as a sales role", "Front desk"),
      g(photos.documentsDesk, "Transaction administration done properly", "Compliance"),
    ],
    chapters: [
      {
        eyebrow: "The seat map",
        title: "Most floors under-count the admin their agents still do.",
        body: "Before any search we list every task an agent performs that the business should own. The list usually describes a full-time role.",
        image: photos.deskPhone,
        alt: "Front of house as a sales role",
        points: ["Listing and transaction coordination", "CRM ownership", "Commission administration"],
      },
    ],
    monument: [
      { value: "6+", label: "Support seats covered" },
      { value: "Accuracy", label: "First screening filter" },
      { value: "RERA", label: "Compliance literate" },
      { value: "Written", label: "Desk procedures" },
    ],
    outlook: {
      title: "A back office should survive its owner’s holiday.",
      body: "Seats are handed over with procedures, so the floor does not depend on one person’s memory.",
      image: photos.documentsDesk,
      alt: "Documentation kept by someone whose job it is",
    },
  },
  "board-executive": {
    hero: photos.reBuildingNight,
    heroAlt: "A landmark headquarters — the calibre of business an executive search has to match",
    split: photos.execConversation,
    splitAlt: "A confidential executive approach",
    band: photos.reSigning,
    bandAlt: "The appointment that moves the enterprise",
    gallery: [
      g(photos.reBoardTalk, "Board-level conversation about the firm", "Board"),
      g(photos.execConversation, "A confidential executive approach", "Search"),
      g(photos.reBuildingNight, "The business an appointment has to match", "Mandate"),
      g(photos.reSigning, "The appointment that moves the enterprise", "Appointment"),
    ],
    chapters: [
      {
        eyebrow: "The retained case",
        title: "A seat this senior cannot be advertised.",
        body: "The search is private from the first conversation: a mapped market, approaches to operators who are not looking, and references taken beyond the names offered.",
        image: photos.reBoardTalk,
        alt: "Board-level conversation about the firm",
        points: ["Confidential market map", "Assessment against the firm’s arc", "Off-list referencing"],
      },
    ],
    monument: [
      { value: "Retained", label: "Engagement model" },
      { value: "Confidential", label: "Every mandate" },
      { value: "Board", label: "To C-suite coverage" },
      { value: "100d", label: "Onboarding designed" },
    ],
    outlook: {
      title: "One appointment can change the trajectory of a property business.",
      body: "The brief is not a job description. It is the arc the firm intends to be on and the person who can carry it.",
      image: photos.reBuildingNight,
      alt: "A landmark headquarters",
    },
  },
};

type DomesticVisualSet = {
  hero: string;
  heroAlt: string;
  secondary: string;
  secondaryAlt: string;
  gallery: { image: string; alt: string; caption: string }[];
  chapters: VisualChapter[];
};

const domesticVisuals: Record<string, DomesticVisualSet> = {
  chauffeur: {
    hero: studio.chauffeurAirport,
    heroAlt: "Chauffeur collection at a premium airport kerb",
    secondary: studio.chauffeurCabin,
    secondaryAlt: "Prepared rear cabin of a chauffeur saloon",
    gallery: [
      g(studio.chauffeurAirport, "Airport kerb collection", "Airport transfers"),
      g(studio.chauffeurCorporate, "Office-tower collection", "Corporate travel"),
      g(studio.chauffeurEvents, "Evening venue arrival", "Events"),
      g(studio.chauffeurPrivate, "Estate driveway collection", "Private clients"),
      g(studio.chauffeurDistance, "Long-distance highway sector", "Long distance"),
      g(studio.chauffeurLuggage, "Luggage chain of custody", "Logistics"),
    ],
    chapters: [
      {
        eyebrow: "Airport transfers",
        title: "Flight, kerb, luggage, cabin — timed as one movement.",
        body: "Collections are run to the flight, not to a hopeful average. Meet-and-greet, overflow cars and chain of custody for bags are specified before the first run.",
        image: studio.chauffeurLuggage,
        alt: "Chauffeur transferring luggage at a terminal",
        points: [
          "Flight tracking and kerb timing",
          "Luggage never left unattended",
          "Secondary car when the diary has no slack",
        ],
      },
      {
        eyebrow: "Corporate travel",
        title: "The office run is a professional service, not a taxi habit.",
        body: "Door drill, silence, devices and routing that protects the diary. The chauffeur is part of the principal’s working day.",
        image: studio.chauffeurCorporate,
        alt: "Chauffeur waiting at a glass office tower",
        flip: true,
        points: [
          "Punctuality to the minute",
          "Cabin prepared before arrival",
          "Defensive routing when the meeting is sensitive",
        ],
      },
      {
        eyebrow: "Events",
        title: "Arrival is the first impression of the evening.",
        body: "Venue kerbs, night work, wardrobe, umbrellas and the wait that does not announce itself. We place chauffeurs who have done this quietly.",
        image: studio.chauffeurEvents,
        alt: "Evening chauffeur arrival at a grand venue",
      },
      {
        eyebrow: "Private clients",
        title: "The driveway is as confidential as the boardroom.",
        body: "Estate collections, family movements, guests who must not be discussed. Discretion is tested, not assumed.",
        image: studio.chauffeurPrivate,
        alt: "Chauffeur at a private estate",
        flip: true,
      },
      {
        eyebrow: "Long distance",
        title: "A six-hour sector is a different craft from a city hop.",
        body: "Fatigue management, vehicle preparation, rest and the ability to keep a cabin calm when the road is not.",
        image: studio.chauffeurDistance,
        alt: "Executive sedan on a long highway at golden hour",
      },
    ],
  },
  "estate-manager": {
    hero: studio.domEstate,
    heroAlt: "Primary residence an estate manager is accountable for",
    secondary: studio.domGarden,
    secondaryAlt: "Grounds under estate management",
    gallery: [
      g(studio.domEstate, "Primary house", "Residence"),
      g(studio.domGarden, "Grounds", "Place"),
      g(studio.domHouse, "Interiors", "Standard"),
      g(studio.domSecurity, "Arrival", "Security liaison"),
    ],
    chapters: [
      {
        eyebrow: "Operating model",
        title: "Chief operating officer of the private residence.",
        body: "People, vendors, security, budget and the principal’s time — one accountable manager, not a WhatsApp group.",
        image: studio.domHouse,
        alt: "Interior standard of a managed estate",
      },
    ],
  },
  "house-manager": {
    hero: studio.domHouse,
    heroAlt: "A primary residence run by a house manager",
    secondary: studio.domLinen,
    secondaryAlt: "Linen and supplies that make a house run",
    gallery: [
      g(studio.domHouse, "Daily run", "House"),
      g(studio.domLinen, "Supplies", "Rhythm"),
      g(studio.domHousekeeper, "Staff", "Coordination"),
      g(studio.domChef, "Meals", "Chef liaison"),
    ],
    chapters: [
      {
        eyebrow: "Typical client requirements",
        title: "The house should run the same way every day.",
        body: "Opening, meals, guests, inventories and the unexpected — without the principal becoming the operations desk.",
        image: studio.domLinen,
        alt: "Household linen room",
        flip: true,
      },
    ],
  },
  "personal-assistant": {
    hero: studio.domAssistant,
    heroAlt: "Study from which a household personal assistant runs the diary",
    secondary: photos.execConversation,
    secondaryAlt: "Family-office setting alongside a PA",
    gallery: [
      g(studio.domAssistant, "Diary", "Study"),
      g(photos.execConversation, "Principals", "Office"),
      g(studio.chauffeurCorporate, "Movement", "Coordination"),
      g(studio.domHouse, "Residence", "Interface"),
    ],
    chapters: [
      {
        eyebrow: "Service architecture",
        title: "The diary is a security document.",
        body: "A household PA holds movements, guests and preferences. We place people who can be invisible and precise.",
        image: photos.execConversation,
        alt: "Family office",
      },
    ],
  },
  "executive-assistant": {
    hero: photos.execConversation,
    heroAlt: "Private office supported by an executive assistant",
    secondary: studio.domAssistant,
    secondaryAlt: "The desk that protects a principal’s time",
    gallery: [
      g(photos.execConversation, "Principal", "Office"),
      g(studio.domAssistant, "Desk", "Craft"),
      g(photos.execConversation, "Meetings", "Preparation"),
      g(studio.chauffeurCorporate, "Travel", "Movement"),
    ],
    chapters: [
      {
        eyebrow: "How we place a gatekeeper",
        title: "Access is the job.",
        body: "We look for judgement about what reaches the principal — and the steel to hold a gate without drama.",
        image: photos.execConversation,
        alt: "Meetings an EA prepares",
        flip: true,
      },
    ],
  },
  "private-chef": {
    hero: studio.domChef,
    heroAlt: "Private chef plating in a residence kitchen",
    secondary: studio.hospDining,
    secondaryAlt: "The standard of the table",
    gallery: [
      g(studio.domChef, "Service", "Kitchen"),
      g(studio.hospDining, "Table", "Dining"),
      g(studio.domHouse, "Residence", "Context"),
      g(studio.domLinen, "Service support", "House"),
    ],
    chapters: [
      {
        eyebrow: "From strategy to execution",
        title: "A private kitchen is not a restaurant with fewer covers.",
        body: "Preferences, allergies, travel, staff meals and the ability to be unseen. We trial in the actual house.",
        image: studio.hospDining,
        alt: "Dining room standard",
      },
    ],
  },
  butler: {
    hero: studio.domButler,
    heroAlt: "Butler in a private hallway",
    secondary: studio.domHouse,
    secondaryAlt: "Rooms a butler is judged in",
    gallery: [
      g(studio.domButler, "Service", "Presence"),
      g(studio.domHouse, "Rooms", "Standard"),
      g(studio.hospDining, "Table", "Service"),
      g(studio.chauffeurPrivate, "Arrival", "Door"),
    ],
    chapters: [
      {
        eyebrow: "Operating principles",
        title: "Anticipation without performance.",
        body: "The best butlers are felt as calm. We assess door, table, wardrobe and the ability to disappear.",
        image: studio.hospDining,
        alt: "Table service",
        flip: true,
      },
    ],
  },
  housekeeper: {
    hero: studio.domHousekeeper,
    heroAlt: "Housekeeper preparing a private suite",
    secondary: studio.domLinen,
    secondaryAlt: "Linen standard behind the rooms",
    gallery: [
      g(studio.domHousekeeper, "Rooms", "Care"),
      g(studio.domLinen, "Linen", "Back of house"),
      g(studio.domHouse, "Residence", "Standard"),
      g(studio.hospCorridor, "Rhythm", "Service"),
    ],
    chapters: [
      {
        eyebrow: "Service architecture",
        title: "The rooms are the scorecard.",
        body: "We place housekeepers who can run a standard without being asked twice — and who understand privacy.",
        image: studio.domHouse,
        alt: "Residence rooms",
      },
    ],
  },
  "laundry-specialist": {
    hero: studio.domLinen,
    heroAlt: "Private laundry and linen room",
    secondary: studio.domHousekeeper,
    secondaryAlt: "The rooms the laundry serves",
    gallery: [
      g(studio.domLinen, "Craft", "Linen"),
      g(studio.domHousekeeper, "Suites", "Delivery"),
      g(studio.domHouse, "House", "Standard"),
      g(studio.hospCorridor, "Flow", "Service"),
    ],
    chapters: [
      {
        eyebrow: "Capability framework",
        title: "Wardrobe and linen are a conservation craft.",
        body: "Garments, household linen, sequencing and the discipline of a room that never looks busy.",
        image: studio.domHousekeeper,
        alt: "Suite the laundry supports",
        flip: true,
      },
    ],
  },
  "domestic-supervisor": {
    hero: studio.domService,
    heroAlt: "Residence coordinated by a domestic supervisor",
    secondary: studio.domLinen,
    secondaryAlt: "The work a supervisor inspects",
    gallery: [
      g(studio.domHouse, "House", "Standard"),
      g(studio.domHousekeeper, "Team", "Rota"),
      g(studio.domLinen, "Stores", "Control"),
      g(studio.domButler, "Front of house", "Service"),
    ],
    chapters: [
      {
        eyebrow: "Operating model",
        title: "Someone has to inspect the standard.",
        body: "A supervisor turns preference into rota, stores and a house that looks the same on a Tuesday.",
        image: studio.domButler,
        alt: "Front-of-house standard",
      },
    ],
  },
  "household-couple": {
    hero: photos.livingRoomLuxe,
    heroAlt: "Residence typically run by a household couple",
    secondary: studio.domHouse,
    secondaryAlt: "Shared standard of house and grounds",
    gallery: [
      g(studio.domEstate, "House", "Place"),
      g(studio.domGarden, "Outside", "Grounds"),
      g(studio.domChef, "Kitchen", "Meals"),
      g(studio.domHouse, "Inside", "Run"),
    ],
    chapters: [
      {
        eyebrow: "Typical client requirements",
        title: "Two crafts, one household.",
        body: "We test whether the couple can actually split the work — cooking and house, or house and grounds — without one person carrying both.",
        image: studio.domGarden,
        alt: "Grounds alongside the house",
        flip: true,
      },
    ],
  },
  "family-office-staff": {
    hero: studio.foDesk,
    heroAlt: "Family office interior",
    secondary: studio.domAssistant,
    secondaryAlt: "The administrative craft behind a family office",
    gallery: [
      g(photos.execConversation, "Office", "Principals"),
      g(studio.domAssistant, "Desk", "Administration"),
      g(photos.execConversation, "Decisions", "Support"),
      g(studio.chauffeurPrivate, "Household", "Interface"),
    ],
    chapters: [
      {
        eyebrow: "Strategic priorities",
        title: "The office and the house must not fight.",
        body: "We place staff who understand both the professional and the private — and which conversations never cross.",
        image: photos.execConversation,
        alt: "Decision support",
      },
    ],
  },
  nanny: {
    hero: studio.domChildcare,
    heroAlt: "Private children’s study in a residence",
    secondary: studio.domHouse,
    secondaryAlt: "The household the nanny works inside",
    gallery: [
      g(studio.domChildcare, "Study", "Care"),
      g(studio.domHouse, "Home", "Rhythm"),
      g(studio.domGarden, "Outside", "Day"),
      g(studio.domEstate, "Residence", "Context"),
    ],
    chapters: [
      {
        eyebrow: "Key considerations",
        title: "Safeguarding is the brief, not a paragraph at the end.",
        body: "We do not photograph children. We do specify checks, routines, travel and the adult who is actually in charge.",
        image: studio.domGarden,
        alt: "Private garden as part of the child’s day",
        flip: true,
      },
    ],
  },
  governess: {
    hero: photos.classroomTutor,
    heroAlt: "Private study prepared for a governess",
    secondary: photos.execConversation,
    secondaryAlt: "The educational standard a family office expects",
    gallery: [
      g(studio.domChildcare, "Study", "Education"),
      g(photos.execConversation, "Family", "Brief"),
      g(studio.domHouse, "Residence", "Life"),
      g(photos.childLearning, "Curriculum", "Structure"),
    ],
    chapters: [
      {
        eyebrow: "Capability framework",
        title: "Education in the house is a profession.",
        body: "Languages, curricula, travel and the line between governess and parent. We write that line down.",
        image: photos.classroomTutor,
        alt: "Structured learning environment",
      },
    ],
  },
  "private-tutor": {
    hero: studio.tutorStudy,
    heroAlt: "Private tutorial room",
    secondary: photos.classroomTutor,
    secondaryAlt: "Structured teaching setting",
    gallery: [
      g(studio.domChildcare, "Room", "Tutor"),
      g(photos.classroomTutor, "Method", "Teaching"),
      g(photos.execConversation, "Family", "Goals"),
      g(studio.domHouse, "Home", "Context"),
    ],
    chapters: [
      {
        eyebrow: "How we match a tutor",
        title: "Subject, exam board, temperament.",
        body: "A tutor who cannot sit inside a household rhythm will not last, however good the grades look on paper.",
        image: photos.execConversation,
        alt: "Family briefing for tutoring goals",
        flip: true,
      },
    ],
  },
  gardener: {
    hero: studio.domGarden,
    heroAlt: "Private estate gardens",
    secondary: studio.domEstate,
    secondaryAlt: "The architecture the gardens serve",
    gallery: [
      g(studio.domGarden, "Grounds", "Craft"),
      g(studio.domEstate, "House", "Setting"),
      g(studio.reResidential, "Landscape", "Design"),
      g(studio.domSecurity, "Perimeter", "Access"),
    ],
    chapters: [
      {
        eyebrow: "Service architecture",
        title: "Grounds are a public face of a private house.",
        body: "Season, irrigation, staff access and the standard at the gate. We place gardeners who have run comparable acreage.",
        image: studio.domEstate,
        alt: "Estate the gardens belong to",
      },
    ],
  },
  "maintenance-staff": {
    hero: studio.plantRoom,
    heroAlt: "Plant room — the fabric a maintenance role actually keeps",
    secondary: studio.domEstate,
    secondaryAlt: "Estate fabric and plant",
    gallery: [
      g(studio.reResidential, "Fabric", "House"),
      g(studio.domEstate, "Plant", "Estate"),
      g(studio.domLinen, "Stores", "Back of house"),
      g(studio.reCommercial, "Systems", "Building"),
    ],
    chapters: [
      {
        eyebrow: "Implementation approach",
        title: "Preventive beats heroic.",
        body: "A maintenance role is a calendar and a vendor panel, not a person who waits for things to break.",
        image: studio.reCommercial,
        alt: "Building systems",
        flip: true,
      },
    ],
  },
  "security-personnel": {
    hero: studio.domSecurity,
    heroAlt: "Estate gate and security lodge at night",
    secondary: studio.chauffeurNight,
    secondaryAlt: "Night movement that security must understand",
    gallery: [
      g(studio.domSecurity, "Gate", "Control"),
      g(studio.domEstate, "Grounds", "Perimeter"),
      g(studio.chauffeurNight, "Movement", "Night"),
      g(photos.execConversation, "Principals", "Brief"),
    ],
    chapters: [
      {
        eyebrow: "Operating principles",
        title: "Presence without theatre.",
        body: "Close protection and estate security are different crafts. We will not combine them without verified training.",
        image: studio.domEstate,
        alt: "Estate perimeter",
      },
    ],
  },
  caregiver: {
    hero: studio.domCare,
    heroAlt: "A dignified private care setting in a residence",
    secondary: studio.domHouse,
    secondaryAlt: "The household around care",
    gallery: [
      g(studio.domCare, "Room", "Care"),
      g(studio.domHouse, "Home", "Dignity"),
      g(studio.domGarden, "Day", "Outside"),
      g(photos.execConversation, "Family", "Brief"),
    ],
    chapters: [
      {
        eyebrow: "Why this matters",
        title: "Care is a professional household role.",
        body: "We specify medical boundaries, nights, the family’s wishes and the person who is actually in charge.",
        image: studio.domGarden,
        alt: "Garden as part of a care day",
        flip: true,
      },
    ],
  },
  "elderly-care": {
    hero: studio.elderlySuite,
    heroAlt: "Private room prepared for elderly care",
    secondary: studio.domHouse,
    secondaryAlt: "Residence in which care is delivered",
    gallery: [
      g(studio.domCare, "Care", "Room"),
      g(studio.domHouse, "Home", "Life"),
      g(photos.execConversation, "Family", "Wishes"),
      g(studio.domGarden, "Daylight", "Routine"),
    ],
    chapters: [
      {
        eyebrow: "Key considerations",
        title: "Continuity matters more than charisma.",
        body: "Rotas, nights, hospital interface and the same faces. We recruit for stamina and discretion.",
        image: photos.execConversation,
        alt: "Family briefing",
      },
    ],
  },
  "yacht-crew": {
    hero: studio.domYacht,
    heroAlt: "Private yacht aft deck at dusk",
    secondary: studio.chauffeurEvents,
    secondaryAlt: "Guest arrival standard that yacht service shares",
    gallery: [
      g(studio.domYacht, "Vessel", "Deck"),
      g(studio.hospDining, "Service", "Table"),
      g(studio.domButler, "Interior", "Service"),
      g(studio.chauffeurLuggage, "Logistics", "Movement"),
    ],
    chapters: [
      {
        eyebrow: "Sector applications",
        title: "A yacht is a household that moves.",
        body: "Interior crew, deck, culinary and the ability to work in confined, watched space. Papers and temperament are both the brief.",
        image: studio.hospDining,
        alt: "Service standard",
        flip: true,
      },
    ],
  },
  "villa-staff": {
    hero: studio.reResidential,
    heroAlt: "Private villa requiring a full staff map",
    secondary: studio.domHouse,
    secondaryAlt: "Interior standard of the villa",
    gallery: [
      g(studio.reResidential, "Villa", "Place"),
      g(studio.domHouse, "Inside", "Run"),
      g(studio.domGarden, "Outside", "Grounds"),
      g(studio.domLinen, "Back of house", "Support"),
    ],
    chapters: [
      {
        eyebrow: "Operating model",
        title: "A villa is a small hotel with a family in it.",
        body: "We map who does what before we search — or you will hire four people who all think they run the door.",
        image: studio.domGarden,
        alt: "Villa grounds",
      },
    ],
  },
};

const fallbackCap: AppliedVisual = {
  hero: photos.strategyWhiteboard2,
  heroAlt: "Institutional advisory setting",
  split: photos.interviewPair,
  splitAlt: "Professional conversation",
  band: photos.recHiringPanel,
  bandAlt: "Operating context",
  gallery: [
    g(photos.roundTable, "Counsel", "Work"),
    g(photos.interviewPair, "Assessment", "People"),
    g(photos.recHiringPanel, "Organisation", "Context"),
    g(photos.recCandidateWalk, "Firm", "Arrival"),
  ],
  chapters: [],
  monument: [],
  outlook: {
    title: "Evidence before activity.",
    body: "We specify the work, then we staff it.",
    image: photos.roundTable,
    alt: "Advisory room",
  },
};

function mergeGallery(
  original: { image: string; alt: string; caption: string }[],
  studioShots: { image: string; alt: string; caption: string }[],
) {
  const seen = new Set(original.map((x) => x.image));
  const extra = studioShots.filter((x) => !seen.has(x.image));
  return [...original, ...extra].slice(0, 8);
}

const GLOBAL_SEEN = new Set<string>();
const GLOBAL_RESERVE = [...recExtras, ...reExtras];
let RES_CURSOR = 0;

function freshUnique(): string | null {
  while (RES_CURSOR < GLOBAL_RESERVE.length) {
    const u = GLOBAL_RESERVE[RES_CURSOR++];
    if (u && !GLOBAL_SEEN.has(photoStem(u))) return u;
  }
  return null;
}

function claimUnique(url: string, localFallback: string[] = []): string {
  if (url && !GLOBAL_SEEN.has(photoStem(url))) {
    GLOBAL_SEEN.add(photoStem(url));
    return url;
  }
  for (const u of localFallback) {
    if (u && !GLOBAL_SEEN.has(photoStem(u))) {
      GLOBAL_SEEN.add(photoStem(u));
      return u;
    }
  }
  const f = freshUnique();
  if (f) {
    GLOBAL_SEEN.add(photoStem(f));
    return f;
  }
  return url;
}

/**
 * One image = one placement across the whole institutional system.
 * Prominent slots (hero → split → band → outlook → chapters) are allocated
 * first, in page order, so every noticeable visual is unique site-wide;
 * gallery thumbnails are filled last from what remains.
 */
function globalDedup(
  map: Record<string, AppliedVisual>,
  reserve: string[],
): Record<string, AppliedVisual> {
  const order = Object.keys(map);
  const out: Record<string, AppliedVisual> = {};
  for (const slug of order) {
    const v = map[slug]!;
    out[slug] = {
      ...v,
      hero: claimUnique(v.hero, reserve),
      split: claimUnique(v.split, reserve),
      band: claimUnique(v.band, reserve),
      chapters: v.chapters.map((ch) => ({ ...ch, image: claimUnique(ch.image, reserve) })),
      outlook: { ...v.outlook, image: claimUnique(v.outlook.image, reserve) },
      gallery: v.gallery,
    };
  }
  for (const slug of order) {
    const v = out[slug]!;
    out[slug] = {
      ...v,
      gallery: v.gallery.map((item) => ({ ...item, image: claimUnique(item.image, reserve) })),
    };
  }
  return out;
}

const capabilityVisualsUniq = globalDedup(capabilityVisuals, recExtras);
const reVisualsUniq = globalDedup(reVisuals, reExtras);

export function getCapabilityVisual(slug: string): AppliedVisual {
  return capabilityVisualsUniq[slug] ?? uniquify(capabilityVisuals[slug] ?? fallbackCap);
}

export function applyCapabilityVisuals(cap: Capability): Capability {
  const v = getCapabilityVisual(cap.slug);
  return {
    ...cap,
    hero: v.hero,
    heroAlt: v.heroAlt,
    split: { ...cap.split, image: v.split, imageAlt: v.splitAlt },
    band: { ...cap.band, image: v.band, alt: v.bandAlt },
    gallery: v.gallery.length ? v.gallery : cap.gallery,
  };
}

export function getReVisual(slug: string): AppliedVisual {
  return reVisualsUniq[slug] ?? uniquify(reVisuals[slug] ?? reVisuals["recruitment"]!);
}

export function applyReVisuals(p: RePillar): RePillar {
  const v = getReVisual(p.slug);
  return {
    ...p,
    hero: v.hero,
    heroAlt: v.heroAlt,
    gallery: v.gallery.length ? v.gallery : p.gallery,
  };
}

export function getDomesticVisual(role: DomesticRole): DomesticVisualSet {
  const set = domesticVisuals[role.slug] ?? {
    hero: role.heroImage,
    heroAlt: role.title,
    secondary: role.image,
    secondaryAlt: role.title,
    gallery: role.gallery,
    chapters: [],
  };
  // Prefer the authored role photograph when it is REAL (http) imagery — this surfaces the
  // real chef/butler/chauffeur/housekeeper/gardener/estate shots as the hero. Roles whose
  // authored image is still a legacy render fall back to the role's own photo.
  const heroIsReal = typeof set.hero === "string" && set.hero.startsWith("http");
  return {
    ...set,
    hero: heroIsReal ? set.hero : role.heroImage,
    heroAlt: heroIsReal
      ? set.heroAlt
      : role.heroImage
        ? `${role.title} — private residence`
        : set.heroAlt,
    secondary: set.secondary,
    gallery: mergeGallery(role.gallery, set.gallery),
  };
}

export const chauffeurScenes = [
  {
    kicker: "01 — Airport",
    caption: "Arrivals and departures, timed to the flight.",
    image: studio.chauffeurAirport,
    alt: "Chauffeur at a premium airport kerb",
  },
  {
    kicker: "02 — Corporate",
    caption: "The working day, door to door.",
    image: studio.chauffeurCorporate,
    alt: "Corporate chauffeur collection",
  },
  {
    kicker: "03 — Events",
    caption: "Evening arrivals that do not announce themselves.",
    image: studio.chauffeurEvents,
    alt: "Event chauffeur arrival",
  },
  {
    kicker: "04 — Private",
    caption: "The driveway is confidential.",
    image: studio.chauffeurPrivate,
    alt: "Private estate chauffeur collection",
  },
  {
    kicker: "05 — Distance",
    caption: "Long sectors, cabin calm.",
    image: studio.chauffeurDistance,
    alt: "Long-distance chauffeur journey",
  },
];
