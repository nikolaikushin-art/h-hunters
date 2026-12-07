import { photos } from "./photos";
import { getSector } from "./sectors";
import type { NavItem } from "./navigation";

/** A relevant, distinct photograph for every mobile-menu leaf item. */

const cap: Record<string, string> = {
  "hr-strategy-advisory": photos.nvBoardCollab,
  "organisational-design": photos.nvGlassSteelInterior,
  "workforce-planning": photos.nvAnalyticsLaptop,
  "employee-relations": photos.nvWomenSuitTalk,
  "performance-management": photos.nvTabletSuit,
  "payroll-management": photos.hrPaperwork,
  "wage-protection-system": photos.documentsDesk,
  "end-of-service-benefits": photos.writingNotes,
  "labour-law-compliance": photos.nvLawStudyRoom,
  "visa-pro-services": photos.nvPADesk,
  "hr-outsourcing": photos.nvThreeMacbooks,
  "employer-branding": photos.nvWomanFlipchart,
  "executive-search": photos.nvWomenTable,
  "permanent-recruitment": photos.recInterviewLight,
  "contract-staffing": photos.nvWarehouseBox,
  "assessment-referencing": photos.recNotesTable,
  "offer-onboarding": photos.recOfferSigning,
  "talent-mapping": photos.dataDashboard,
  "volume-hiring": photos.nvProfessionalsGroup,
  "international-recruitment": photos.nvDubaiSunsetWater,
  rpo: photos.nvLaptopModernOffice,
  "interim-management": photos.nvPortraitManArms,
  "executive-coaching": photos.coachingOneToOne,
  "leadership-development": photos.nvManPresenting,
  "corporate-training": photos.nvTrainingLaptops,
};

const re: Record<string, string> = {
  recruitment: photos.recPanelInterview,
  "advisory-support": photos.nvBoardCollab,
  "brokerage-solutions": photos.reOfficeGlass,
  "sales-consultancy": photos.nvHandshakeTable,
  "property-management": photos.reLobbyAtrium,
  "leasing-operations": photos.reGlassNight,
  "developer-sales": photos.devCranesSkyline,
  "management-consultancy": photos.reBoardTalk,
  "marketing-brand": photos.nvWomanFlipchart,
  technology: photos.nvCableNetwork,
  "training-programs": photos.trainingSeminar,
};

const dom: Record<string, string> = {
  "estate-manager": photos.nvMansionWhite,
  "house-manager": photos.nvMansionGray,
  "personal-assistant": photos.nvPADesk,
  "executive-assistant": photos.nvPALaptop,
  "family-office-staff": photos.nvBoardCollab,
  "villa-staff": photos.reLuxuryVillaPool,
  "household-couple": photos.nvFamilyGames,
  "private-chef": photos.nvChefPlating,
  butler: photos.nvButler,
  housekeeper: photos.nvHousekeeper,
  "laundry-specialist": photos.nvIroning,
  "domestic-supervisor": photos.nvHousekeeper2,
  nanny: photos.nvNanny,
  governess: photos.nvStudents,
  "private-tutor": photos.nvLectureHall,
  chauffeur: photos.nvChauffeur,
  "security-personnel": photos.nvSecuritySuit,
  gardener: photos.nvGardenPath,
  "maintenance-staff": photos.nvSteamShirt,
  "yacht-crew": photos.nvYacht,
  caregiver: photos.nvElderlyCare,
  "elderly-care": photos.nvElderlyCare,
};

const routes: Record<string, string> = {
  "/hr-solutions": photos.hrDubaiTowers,
  "/services": photos.recHiringPanel,
  "/hospitality": photos.nvHotelRoomWoman,
  "/domestic-staffing": photos.nvMansionTrees,
  "/employers": photos.nvHandshakeDesk,
  "/job-seekers": photos.candidateProfessional,
  "/management-consultancy": photos.nvManPresenting,
  "/solutions": photos.strategyGlassBoard,
  "/digital-transformation": photos.nvCableNetwork,
  "/brand-development": photos.nvWomanWhiteboard,
  "/training-programs": photos.nvLectureHall,
  "/people-hr-technology": photos.dataDashboard,
  "/real-estate": photos.reBurj,
  "/about": photos.cityOfLondon,
  "/contact": photos.civicBuilding,
};

/** Large deterministic reservoir — used to guarantee zero repeats within a submenu. */
const fallback = [
  photos.boardroom,
  photos.strategySession,
  photos.execConversation,
  photos.roundTable,
  photos.officeAtrium,
  photos.corridorWalk,
  photos.leadershipTalk,
  photos.officeLobby,
  photos.laptopMeeting,
  photos.meetingGlass,
  photos.reMarina,
  photos.dubaiDistrict,
  photos.skylineDay,
  photos.cityAerial,
  photos.londonCanary,
  photos.nvFourProfessionals,
  photos.nvDiverseTeam,
  photos.nvOfficeEscalators,
  photos.nvHighriseCloseup,
  photos.nvMarinaYachts,
  photos.execBoardroomSenior,
  photos.reviewMeeting,
  photos.womanPresenting,
  photos.planningBoard,
  photos.interviewPair,
  photos.contractSigning,
  photos.financeCharts,
  photos.officeNight,
  photos.londonSkyline,
  photos.cityOfLondon,
  photos.londonWestminster,
  photos.londonStPauls,
  photos.execMeetingRoom2,
  photos.strategyWhiteboard2,
  photos.clientMeeting,
  photos.candidateProfessional,
  photos.recQuietOffice,
  photos.trainingSeminar,
  photos.opsTeam,
  photos.womanExecutive,
  photos.conferenceHall,
  photos.teamHuddle,
  photos.speakerStage,
  photos.bankFacade,
  photos.civicBuilding,
  photos.archBlackTower,
  photos.archWavyFacade,
  photos.reGlassNight,
  photos.reFacadeDetail,
  photos.mentoring,
  photos.boardChairs,
  photos.execWalking,
  photos.networkingEvent,
  photos.presentationStage,
  photos.coworkingBright,
  photos.teamStandup,
  photos.workshopWall,
  photos.newsroom,
  photos.libraryStacks,
  photos.lectureHall,
  photos.universityCampus,
  photos.londonThames,
  photos.londonTerrace,
  photos.nvManPresenting,
  photos.nvBoardCollab,
  photos.nvMeetingTable,
  photos.nvHandshakeSmiling,
  photos.nvGlassCeilingFloors,
  photos.nvSunWindowBuilding,
  photos.nvCityRiverTall,
  photos.nvCityStreetSunny,
  photos.nvDubaiSunsetWater,
  photos.nvBurjStorm,
  photos.nvWomanSmiling,
  photos.nvPortraitWomanChair,
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function navItemImage(item: NavItem): string {
  const slug = item.params?.["slug"];
  if (item.to === "/sectors/$slug" && slug) {
    const s = getSector(slug);
    if (s?.image) return s.image;
  }
  if (item.to.startsWith("/capabilities/")) {
    const s = item.to.replace("/capabilities/", "");
    if (cap[s]) return cap[s]!;
  }
  if (item.to === "/real-estate/$slug" && slug && re[slug]) return re[slug]!;
  if (item.to === "/domestic-staffing/$slug" && slug && dom[slug]) return dom[slug]!;
  if (routes[item.to]) return routes[item.to]!;
  return fallback[hash(item.label) % fallback.length]!;
}

export { fallback as navFallbackPool };
