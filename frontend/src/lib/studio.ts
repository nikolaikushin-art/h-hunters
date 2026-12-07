/**
 * Page-specific imagery keys — ALL real photography (no AI renders).
 * `u()` = freshly sourced open-source photo (one per key). Everything else maps to a
 * relevant image in the real `photos` library. Chefs look like chefs, chauffeurs like
 * chauffeurs, estates like estates — zero AI imagery on any surface.
 */
import { photos } from "./photos";

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=70`;

export const studio = {
  chauffeurAirport: u("1627285886624-5cd637dafb50"),
  chauffeurCorporate: u("1612065242504-3cf688429706"),
  chauffeurEvents: photos.chauffeurCityNight,
  chauffeurPrivate: u("1558222209-134191edfe0d"),
  chauffeurDistance: photos.chauffeurLuxuryCar,
  chauffeurCabin: photos.chauffeurCabin,
  chauffeurLuggage: photos.chauffeurLuggage,
  chauffeurNight: photos.chauffeurNightCar,

  reInvestment: photos.nkBay,
  reDevelopment: photos.nkBuild2,
  reAdvisory: photos.reAgentMeeting,
  reResidential: photos.nkPalm,
  reCommercial: photos.nkHighRise,
  reFacade: photos.nkGlass,
  reCapital: photos.nkTower,
  reUrban: photos.nkDubai1,
  reListing: photos.nkVilla,
  reGallery: photos.nkCurve,

  recBoardroom: photos.nkMeeting,
  recInterview: photos.recInterviewTwo,
  recLeadership: photos.nkExec2,
  recAssessment: photos.recPanelInterview,
  recWorkforce: photos.planningBoard,
  recCandidate: photos.nkExec3,

  domChef: u("1581349485608-9469926a8e5e"),
  domButler: u("1746558780824-05ebbeda3e7d"),
  domHousekeeper: u("1773228888203-11d0a7c1aff0"),
  domEstate: u("1762765752102-8a8a8d8bb663"),
  domChildcare: photos.nvNanny,
  domYacht: photos.yachtWater,
  domSecurity: photos.nvSecuritySuit,
  domHouse: photos.estateWhiteGrand,
  domGarden: u("1764173040234-947b88cb6975"),
  domLinen: photos.nvIroning,
  domCare: photos.nvElderlyCare,
  domAssistant: photos.nvPADesk,

  hospLobby: photos.nkLobby,
  hospDining: photos.diningPrivateRoom,
  hospCorridor: photos.hotelLobby,

  conDarkroom: photos.strategyGlassBoard,
  digInfrastructure: photos.dataCenter,
  brandMaterials: photos.printBranding,
  trainRoom: photos.trainingSeminar,
  officeFamily: photos.nkOffice,
  officeReception: photos.officeLobby,
  coachChairs: photos.coachingOneToOne,
  civicColonnade: u("1746806681357-01b1441bf542"),
  orgFloor: photos.openOffice,
  leadForum: photos.conferenceHall,
  opsApron: photos.warehouseOps,
  homeHero: u("1682410601760-6372fd33ad2b"),
  payControls: photos.financeDesk2,
  visaHall: photos.civicBuilding,
  hospGm: photos.hostSmiling,
  partnership: photos.twoFounders,
  trainingHall: photos.lectureHall,
  reModels: photos.nkBuild,
  assessCentre: photos.roundTable,
  domService: u("1577219491135-ce391730fb2c"),
  brokerFloor: u("1681580986771-7943b8232b78"),
  pmHandover: u("1758523669073-edfbea249144"),
  tutorStudy: photos.classroomTutor,
  elderlySuite: photos.careHands,
  plantRoom: photos.industrialPlant,
  legalLibrary: photos.lawLibrary,
  eosbLedger: photos.writingNotes,
  contactDesk: photos.officePair,
  salesWarroom: photos.strategyWhiteboard2,
  foDesk: photos.officeWork2,
  orgWorkshop: photos.workshopWall,
  digitalCorridor: photos.datacentreAisle,

  // formerly AI conceptual renders — now real photography
  aiInvestment: photos.tradingFloor,
  aiTerrace: photos.poolTerrace,
  aiColonnade: photos.estateColonnade,
  aiDining: photos.diningRoom,
  aiCapital: photos.bankFacade,
  aiVilla: photos.villaExterior,
} as const;

export type StudioKey = keyof typeof studio;
