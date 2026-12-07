import { photos, photoStem } from "@/lib/photos";
import { hashKey } from "./atelier";

export type Pic = { image: string; alt: string; caption?: string };

const rawPool: Pic[] = [
  { image: photos.boardroom, alt: "boardroom" },
  { image: photos.execBoardroomSenior, alt: "execBoardroomSenior" },
  { image: photos.strategySession, alt: "strategySession" },
  { image: photos.reviewMeeting, alt: "reviewMeeting" },
  { image: photos.womanPresenting, alt: "womanPresenting" },
  { image: photos.planningBoard, alt: "planningBoard" },
  { image: photos.execConversation, alt: "execConversation" },
  { image: photos.roundTable, alt: "roundTable" },
  { image: photos.interviewPair, alt: "interviewPair" },
  { image: photos.contractSigning, alt: "contractSigning" },
  { image: photos.financeCharts, alt: "financeCharts" },
  { image: photos.dataDashboard, alt: "dataDashboard" },
  { image: photos.officeAtrium, alt: "officeAtrium" },
  { image: photos.hrDubaiTowers, alt: "hrDubaiTowers" },
  { image: photos.corridorWalk, alt: "corridorWalk" },
  { image: photos.twoFounders, alt: "twoFounders" },
  { image: photos.teamCollaboration, alt: "teamCollaboration" },
  { image: photos.leadershipTalk, alt: "leadershipTalk" },
  { image: photos.strategyGlassBoard, alt: "strategyGlassBoard" },
  { image: photos.execCorridor, alt: "execCorridor" },
  { image: photos.officeLobby, alt: "officeLobby" },
  { image: photos.recPanelInterview, alt: "recPanelInterview" },
  { image: photos.laptopMeeting, alt: "laptopMeeting" },
  { image: photos.glassFacade, alt: "glassFacade" },
  { image: photos.meetingGlass, alt: "meetingGlass" },
  { image: photos.smallTeamTalk, alt: "smallTeamTalk" },
  { image: photos.reSkylineDubai, alt: "reSkylineDubai" },
  { image: photos.reMarina, alt: "reMarina" },
  { image: photos.dubaiDistrict, alt: "dubaiDistrict" },
  { image: photos.hrDubaiAerial, alt: "hrDubaiAerial" },
  { image: photos.skylineDay, alt: "skylineDay" },
  { image: photos.cityAerial, alt: "cityAerial" },
  { image: photos.officeNight, alt: "officeNight" },
  { image: photos.execMeetingRoom2, alt: "execMeetingRoom2" },
  { image: photos.strategyWhiteboard2, alt: "strategyWhiteboard2" },
  { image: photos.clientMeeting, alt: "clientMeeting" },
  { image: photos.candidateProfessional, alt: "candidateProfessional" },
  { image: photos.recInterviewLight, alt: "recInterviewLight" },
  { image: photos.recCandidateWalk, alt: "recCandidateWalk" },
  { image: photos.recQuietOffice, alt: "recQuietOffice" },
  { image: photos.recNotesTable, alt: "recNotesTable" },
  { image: photos.interviewHandshake, alt: "interviewHandshake" },
  { image: photos.interviewHandshake2, alt: "interviewHandshake2" },
  { image: photos.trainingSeminar, alt: "trainingSeminar" },
  { image: photos.financeDesk2, alt: "financeDesk2" },
  { image: photos.officeWork2, alt: "officeWork2" },
  { image: photos.opsTeam, alt: "opsTeam" },
  { image: photos.womanAtPodium, alt: "womanAtPodium" },
  { image: photos.laptopProfessional, alt: "laptopProfessional" },
  { image: photos.womanExecutive, alt: "womanExecutive" },
  { image: photos.conferenceHall, alt: "conferenceHall" },
  { image: photos.teamHuddle, alt: "teamHuddle" },
  { image: photos.speakerStage, alt: "speakerStage" },
  { image: photos.tradingFloor, alt: "tradingFloor" },
  { image: photos.bankFacade, alt: "bankFacade" },
  { image: photos.lawLibrary, alt: "lawLibrary" },
  { image: photos.civicBuilding, alt: "civicBuilding" },
  { image: photos.engineeringBlueprint, alt: "engineeringBlueprint" },
  { image: photos.archBlackTower, alt: "archBlackTower" },
  { image: photos.archWavyFacade, alt: "archWavyFacade" },
  { image: photos.reGlassNight, alt: "reGlassNight" },
  { image: photos.reLobbyAtrium, alt: "reLobbyAtrium" },
  { image: photos.reFacadeDetail, alt: "reFacadeDetail" },
  { image: photos.devCranesSkyline, alt: "devCranesSkyline" },
  { image: photos.hrPaperwork, alt: "hrPaperwork" },
  { image: photos.documentsDesk, alt: "documentsDesk" },
  { image: photos.writingNotes, alt: "writingNotes" },
  { image: photos.laptopReport, alt: "laptopReport" },
  { image: photos.mentoring, alt: "mentoring" },
  { image: photos.coachingOneToOne, alt: "coachingOneToOne" },
  { image: photos.boardChairs, alt: "boardChairs" },
  { image: photos.execWalking, alt: "execWalking" },
  { image: photos.networkingEvent, alt: "networkingEvent" },
  { image: photos.presentationStage, alt: "presentationStage" },
  { image: photos.classroomLearning, alt: "classroomLearning" },
  { image: photos.deskDetail, alt: "deskDetail" },
  { image: photos.coworkingBright, alt: "coworkingBright" },
  { image: photos.teamStandup, alt: "teamStandup" },
  { image: photos.workshopWall, alt: "workshopWall" },
  { image: photos.interviewDesk, alt: "interviewDesk" },
  { image: photos.candidateWaiting, alt: "candidateWaiting" },
  { image: photos.analytics, alt: "analytics" },
  { image: photos.consultancy, alt: "consultancy" },
  { image: photos.screensTeam, alt: "screensTeam" },
  { image: photos.brainstorm, alt: "brainstorm" },
  { image: photos.teamTable, alt: "teamTable" },
  { image: photos.officeTeam, alt: "officeTeam" },
  { image: photos.handshake, alt: "handshake" },
  { image: photos.executiveSuit, alt: "executiveSuit" },
  { image: photos.portraitManSuit, alt: "portraitManSuit" },
  { image: photos.portraitWomanPro, alt: "portraitWomanPro" },
  { image: photos.reBoardTalk, alt: "reBoardTalk" },
  { image: photos.reTeamMeeting, alt: "reTeamMeeting" },
  { image: photos.rePeopleBoard, alt: "rePeopleBoard" },
  { image: photos.reOfficeGlass, alt: "reOfficeGlass" },
  { image: photos.recHiringPanel, alt: "recHiringPanel" },
  { image: photos.recOfferSigning, alt: "recOfferSigning" },
  { image: photos.recInterviewPanel, alt: "recInterviewPanel" },
  { image: photos.newsroom, alt: "newsroom" },
  { image: photos.libraryStacks, alt: "libraryStacks" },
  { image: photos.lectureHall, alt: "lectureHall" },
  { image: photos.universityCampus, alt: "universityCampus" },
  { image: photos.europeanEmptyBoard, alt: "europeanEmptyBoard" },
  // Pass 4 — fresh corporate/professional inventory
  { image: photos.nvWomenTable, alt: "candidate interview across a table" },
  { image: photos.nvWomenSuitTalk, alt: "two professionals in discussion" },
  { image: photos.nvTwoWomenChair, alt: "interview conversation" },
  { image: photos.nvBoardCollab, alt: "leadership team collaborating" },
  { image: photos.nvManPresenting, alt: "executive presenting to colleagues" },
  { image: photos.nvMeetingTable, alt: "board meeting around a table" },
  { image: photos.nvDiverseTeam, alt: "diverse team in a modern office" },
  { image: photos.nvHrTablePens, alt: "assessment panel taking notes" },
  { image: photos.nvMenPaper, alt: "team reviewing documents" },
  { image: photos.nvThreeMacbooks, alt: "consultants working on laptops" },
  { image: photos.nvWomenDeskShake, alt: "offer handshake across a desk" },
  { image: photos.nvAnalyticsLaptop, alt: "performance analytics on screen" },
  { image: photos.nvLaptopGlassTable, alt: "laptop on a glass boardroom table" },
  { image: photos.nvTabletSuit, alt: "executive reviewing a report" },
  { image: photos.nvPortraitWomanChair, alt: "senior woman executive portrait" },
  { image: photos.nvPortraitManArms, alt: "senior man executive portrait" },
  { image: photos.nvTrainingLaptops, alt: "corporate training session" },
  { image: photos.nvLectern, alt: "speaker at a lectern" },
  { image: photos.nvProfessionalsGroup, alt: "group of professionals" },
  { image: photos.nvRetailShelfWork, alt: "team working in a modern space" },
  { image: photos.nvLaptopModernOffice, alt: "professionals collaborating on a laptop" },
  { image: photos.nvFourProfessionals, alt: "four business professionals" },
  { image: photos.nvHandshakeTable, alt: "agreement handshake" },
  { image: photos.nvHandshakePaper, alt: "signing a contract with handshake" },
  { image: photos.nvHandshakeDesk, alt: "deal handshake at a desk" },
  { image: photos.nvHandshakeSmiling, alt: "successful negotiation handshake" },
  { image: photos.nvOfficeEscalators, alt: "corporate lobby with escalators" },
  { image: photos.nvGlassCeilingFloors, alt: "glass atrium ceiling" },
  { image: photos.nvSunWindowBuilding, alt: "sunlit corporate interior" },
  { image: photos.nvGlassSteelInterior, alt: "glass and steel architecture" },
  { image: photos.nvWomanCardigan, alt: "confident woman professional" },
  { image: photos.nvWomanWhiteboard, alt: "woman presenting at a whiteboard" },
  { image: photos.nvWomanSmiling, alt: "woman leader smiling" },
  { image: photos.nvWomanSuitArms, alt: "businesswoman in a suit" },
  { image: photos.nvWomanOfficeColleagues, alt: "woman with office colleagues" },
  { image: photos.nvWomanFlipchart, alt: "strategy presentation on a flipchart" },
  { image: photos.nvLondonGlassHighrise, alt: "London glass high-rise" },
  { image: photos.nvHighriseCloseup, alt: "high-rise facade detail" },
  { image: photos.nvCityStreetSunny, alt: "financial district street" },
  { image: photos.nvCityRiverTall, alt: "city towers by the river" },
  { image: photos.nvDubaiSunsetWater, alt: "Dubai skyline at sunset" },
  { image: photos.nvBurjStorm, alt: "Dubai downtown skyline" },
  // Pass 7 — fresh institutional inventory
  { image: photos.nvOfficeWindows, alt: "modern office with floor-to-ceiling windows" },
  { image: photos.nvStickyTeam, alt: "team planning on a glass wall" },
  { image: photos.nvCelebrateOutside, alt: "partners outside a modern office" },
  { image: photos.nvBrainstormNotes, alt: "strategy workshop in progress" },
  { image: photos.nvManWomanHandshake, alt: "candidate interview handshake" },
  { image: photos.nvTradingUI, alt: "market data terminal" },
  { image: photos.nvAnalystWriting, alt: "analyst reviewing figures" },
  { image: photos.nvFinanceCharts2, alt: "financial charts on screen" },
  { image: photos.nvDubaiAerial1, alt: "Dubai business district from above" },
  { image: photos.nvDubaiAerial2, alt: "Dubai towers aerial view" },
  { image: photos.nvDubaiSkyDay, alt: "Dubai skyline by day" },
  { image: photos.nvBurjRoad, alt: "Downtown Dubai boulevard" },
  { image: photos.nvOfficeMonitors, alt: "professional at a monitor workstation" },
  // 2026 audit — fresh varied inventory (breaks cross-page reuse)
  { image: photos.auMeetingDiscussion, alt: "executives in a working discussion" },
  { image: photos.auWorkshopBoard, alt: "strategy workshop at a board" },
  { image: photos.auWorkshopFour, alt: "team planning around a whiteboard" },
  { image: photos.auWorkshopWomen, alt: "consultants working around a table" },
  { image: photos.auWorkshopPair, alt: "two colleagues mapping a strategy" },
  { image: photos.auFinanceChart, alt: "market data on screen" },
  { image: photos.auHrThreeWomen, alt: "advisers in conversation" },
  { image: photos.auHrFivePeople, alt: "leadership team in discussion" },
  // 2026 full-site audit — large curated inventory expansion so the per-page guard
  // and filler draw from ~2x the images (kills repeated "corporate meeting" filler).
  { image: photos.archGlassDusk, alt: "glass office building at dusk" },
  { image: photos.archConcrete, alt: "modern corporate architecture" },
  { image: photos.archGlassCorner, alt: "glass office facade" },
  { image: photos.hospLivingCheckered, alt: "designer residential interior" },
  { image: photos.hospPatioOcean, alt: "terrace with ocean view" },
  { image: photos.hospBedroomWood, alt: "luxury hotel bedroom" },
  { image: photos.hospMoroccanLobby, alt: "elegant hotel lobby" },
  { image: photos.hospBodrumLounge, alt: "lounge with panoramic view" },
  { image: photos.consConstruction, alt: "construction site progress" },
  { image: photos.logForklift, alt: "warehouse logistics operations" },
  { image: photos.logReachStacker, alt: "container handling at port" },
  { image: photos.logContainersColor, alt: "shipping containers stacked" },
  { image: photos.medProfessionals, alt: "medical professionals at work" },
  { image: photos.trainWorkshopSun, alt: "professional workshop session" },
  { image: photos.retailBoutiqueLV, alt: "luxury boutique storefront" },
  { image: photos.retailPurses, alt: "luxury retail display" },
  { image: photos.retailWomanStore, alt: "premium retail floor" },
  { image: photos.retailTablesShelf, alt: "considered retail merchandising" },
  { image: photos.householdWineGlass, alt: "fine dining service" },
  { image: photos.energyTurbinesAerial, alt: "wind energy from above" },
  { image: photos.energyWindmillsGreen, alt: "renewable energy landscape" },
  { image: photos.execDiverseTeam, alt: "diverse executive team" },
  { image: photos.execPresenting, alt: "executive presenting" },
  { image: photos.execTeamMeeting, alt: "leadership team meeting" },
  { image: photos.womenCollaborating, alt: "colleagues collaborating" },
  { image: photos.marketingTeam, alt: "marketing team at work" },
  { image: photos.callCentre, alt: "client support operations" },
  { image: photos.focusedWorker, alt: "focused professional" },
  { image: photos.laptopWork, alt: "professional working on a laptop" },
  { image: photos.officePair, alt: "two colleagues in discussion" },
  { image: photos.officeGlasses, alt: "professional at a desk" },
  { image: photos.modernOffice, alt: "modern office interior" },
  { image: photos.agencyDesk, alt: "creative studio desk" },
  { image: photos.deskPhone, alt: "professional at a workstation" },
  { image: photos.lanyardEvent, alt: "delegate at a conference" },
  { image: photos.eventAudience, alt: "audience at a keynote" },
  { image: photos.eventCrowd, alt: "conference audience" },
  { image: photos.portraitManGlasses, alt: "professional portrait" },
  { image: photos.portraitManOffice, alt: "executive portrait" },
  { image: photos.portraitManSmiling, alt: "professional portrait" },
  { image: photos.portraitWomanElegant, alt: "executive portrait" },
  { image: photos.portraitWomanOffice, alt: "professional portrait" },
  { image: photos.portraitWomanOutdoor, alt: "professional portrait" },
  { image: photos.portraitWomanRed, alt: "professional portrait" },
  { image: photos.portraitWomanRedhead, alt: "professional portrait" },
  { image: photos.portraitWomanScarf, alt: "professional portrait" },
  { image: photos.portraitWomanSmile, alt: "professional portrait" },
  { image: photos.portraitWomanTie, alt: "executive portrait" },
  { image: photos.portraitWomanWarm, alt: "professional portrait" },
  { image: photos.hostSmiling, alt: "welcoming host" },
  { image: photos.glassTower, alt: "corporate glass tower" },
  { image: photos.towersUp, alt: "high-rise towers" },
  { image: photos.heroSkyline, alt: "city business skyline" },
  { image: photos.citySkylineNight, alt: "city skyline at night" },
  { image: photos.hotelArchitecture, alt: "landmark architecture" },
  { image: photos.steelFrame, alt: "structural steel framework" },
  { image: photos.suspensionBridge, alt: "infrastructure landmark" },
  { image: photos.parisArchitecture, alt: "European architecture" },
  { image: photos.berlinCivic, alt: "civic architecture" },
  { image: photos.universityQuad, alt: "university campus" },
  { image: photos.analyticsPhone, alt: "mobile analytics" },
  { image: photos.chipClose, alt: "semiconductor detail" },
  { image: photos.cloudTech, alt: "cloud infrastructure" },
  { image: photos.codeScreen, alt: "software engineering" },
  { image: photos.dataCenter, alt: "data centre" },
  { image: photos.datacentreAisle, alt: "server aisle" },
  { image: photos.networkCables, alt: "network infrastructure" },
  { image: photos.networkGlobe, alt: "global connectivity" },
  { image: photos.serverRoom, alt: "server room" },
  { image: photos.serverTech, alt: "infrastructure engineer" },
  { image: photos.developerDesk, alt: "developer workstation" },
  { image: photos.crm, alt: "CRM platform" },
  { image: photos.mobileDesign, alt: "product design" },
  { image: photos.uxSketching, alt: "UX design sketching" },
  { image: photos.supportTech, alt: "technical support" },
  { image: photos.printBranding, alt: "brand collateral" },
  { image: photos.socialContent, alt: "content production" },
  { image: photos.clinicalLab, alt: "clinical laboratory" },
  { image: photos.hospitalCorridor, alt: "hospital corridor" },
  { image: photos.researchLab, alt: "research laboratory" },
  { image: photos.careHands, alt: "compassionate care" },
  { image: photos.containerPort, alt: "container port" },
  { image: photos.logisticsPort, alt: "port logistics" },
  { image: photos.warehouseOps, alt: "warehouse operations" },
  { image: photos.warehouseWorker, alt: "warehouse professional" },
  { image: photos.factoryFloor, alt: "manufacturing floor" },
  { image: photos.industrialPlant, alt: "industrial plant" },
  { image: photos.autoAssembly, alt: "automotive assembly" },
  { image: photos.railStation, alt: "transport hub" },
  { image: photos.siteWalk, alt: "site inspection" },
  { image: photos.constructionSite, alt: "construction project" },
  { image: photos.hydroDam, alt: "hydroelectric infrastructure" },
  { image: photos.powerLines, alt: "power transmission" },
  { image: photos.solarField, alt: "solar energy field" },
  { image: photos.windFarm, alt: "wind farm" },
  { image: photos.luxuryBoutique, alt: "luxury boutique" },
  { image: photos.luxuryFashion, alt: "luxury fashion retail" },
  { image: photos.retailFloor, alt: "retail environment" },
  { image: photos.restaurantInterior, alt: "restaurant interior" },
  { image: photos.restaurantUpscale, alt: "upscale dining room" },
  { image: photos.cafeInterior, alt: "cafe interior" },
  { image: photos.reApartment, alt: "premium apartment" },
  { image: photos.reHouseModern, alt: "modern residence" },
  { image: photos.reHouseExterior, alt: "residential exterior" },
  { image: photos.rePenthouseView, alt: "penthouse view" },
  { image: photos.reLuxuryVillaPool, alt: "luxury villa" },
  { image: photos.reKeyHandover, alt: "property handover" },
  { image: photos.reTeamTable, alt: "advisory team" },
  { image: photos.reNegotiation, alt: "deal negotiation" },
  { image: photos.reViewing, alt: "property viewing" },
  { image: photos.reBlueprint, alt: "development blueprint" },
  { image: photos.reCraneSky, alt: "development crane" },
  { image: photos.reHandover, alt: "client handover" },
  { image: photos.hotelLobby, alt: "hotel lobby" },
  { image: photos.hotelLobbyGrand, alt: "grand hotel lobby" },
  { image: photos.hotelSuite, alt: "hotel suite" },
  { image: photos.lobbyClassic, alt: "classic lobby" },
  { image: photos.lobbyChandelier, alt: "lobby with chandelier" },
  { image: photos.resortPool, alt: "resort pool" },
  { image: photos.resortOcean, alt: "ocean resort" },
  { image: photos.poolTerrace, alt: "pool terrace" },
  { image: photos.terraceRestaurant, alt: "terrace dining" },
  { image: photos.banquetHall, alt: "banquet hall" },
  { image: photos.diningRoom, alt: "private dining room" },
  { image: photos.fineDining, alt: "fine dining" },
  { image: photos.interiorLounge, alt: "designer lounge" },
  { image: photos.livingRoomBright, alt: "bright living space" },
  // Session 5 expansion — location, architecture & sector-environment photography
  { image: photos.locDubaiBay, alt: "Dubai Business Bay skyline" },
  { image: photos.locDubaiBlue, alt: "Dubai skyline under clear sky" },
  { image: photos.locDubaiSunset, alt: "Dubai skyline at sunset" },
  { image: photos.locAbuDhabiNight, alt: "Abu Dhabi skyline at night" },
  { image: photos.locAbuDhabiTowers, alt: "Abu Dhabi Etihad Towers across the water" },
  { image: photos.locAbuDhabiPalms, alt: "Abu Dhabi corniche framed by palms" },
  { image: photos.locRiyadhNight, alt: "Riyadh skyline at night" },
  { image: photos.locRiyadhKingdom, alt: "Riyadh business district aerial" },
  { image: photos.esManorBrick, alt: "English country manor and gardens" },
  { image: photos.esManorAngle, alt: "stone manor house under cloud" },
  { image: photos.esManorTrees, alt: "country estate house among trees" },
  { image: photos.ycSuperyacht, alt: "superyacht moored at harbour" },
  { image: photos.ycYachtSea, alt: "luxury yacht at sea" },
  { image: photos.dcServerRack, alt: "data centre server rack" },
  { image: photos.dcServerAisle, alt: "data centre server aisle" },
  { image: photos.enWindSand, alt: "onshore wind turbines" },
  { image: photos.enWindOcean, alt: "offshore wind farm" },
  { image: photos.lgContainerDusk, alt: "container port at dusk" },
  { image: photos.lgCargoDock, alt: "cargo ship at dock" },
  { image: photos.coCraneYellow, alt: "tower crane beside a rising building" },
  { image: photos.coCranesDusk, alt: "cluster of tower cranes at dusk" },
  { image: photos.coFrameCrane, alt: "steel building frame under construction" },
  { image: photos.avPlaneGate, alt: "aircraft at the boarding gate" },
  { image: photos.avTerminalWalk, alt: "passenger in an airport terminal" },
  { image: photos.mfRobotArm, alt: "industrial robot arm on a production line" },
  { image: photos.mfFactoryOrange, alt: "automated factory floor" },
  { image: photos.mfCarAssembly, alt: "robotic automotive assembly line" },
  { image: photos.rtLouisVuitton, alt: "luxury fashion boutique interior" },
  { image: photos.rtBoutiqueBags, alt: "boutique handbag and shoe display" },
  { image: photos.lwGlassBookcase, alt: "law library glass bookcase" },
  { image: photos.lwLibraryLights, alt: "grand library reading hall" },
  // Session 5d — professional people (men & women)
  { image: photos.bizMeetingTable, alt: "executives in a boardroom meeting" },
  { image: photos.bizWomanTalking, alt: "a woman leading a conference-table discussion" },
  { image: photos.bizSignDocs, alt: "professionals reviewing and signing documents" },
  { image: photos.bizDiscussDocs, alt: "colleagues discussing documents in a meeting room" },
  { image: photos.bizWomanWindow, alt: "a businesswoman at an office window" },
  { image: photos.bizManCrossed, alt: "a confident businessman in a navy suit" },
  { image: photos.bizManWall, alt: "a professional man in a suit by a glass wall" },
  { image: photos.bizCorridorTalk, alt: "two colleagues talking in an office corridor" },
  { image: photos.bizLobbyWindows, alt: "professionals in a bright office lobby" },
  { image: photos.bizReviewDocs, alt: "two colleagues reviewing documents together" },
  { image: photos.bizDeskDiscuss, alt: "colleagues in discussion at an office desk" },
  { image: photos.bizPresentScreen, alt: "a professional presenting at a wall screen" },
  // Session 5e — role/context people
  { image: photos.hotelConciergeDesk, alt: "luxury hotel concierge reception desk" },
  { image: photos.careNurseElderly, alt: "a carer with an elderly client at home" },
  { image: photos.careHomeCompanion, alt: "a companion carer talking with an elderly client" },
  { image: photos.finAdvisorClients, alt: "a financial adviser meeting clients" },
  { image: photos.hrReadingResume, alt: "an interviewer reviewing a candidate CV" },
  { image: photos.hrInterviewDesk, alt: "a candidate interview across a desk" },
  { image: photos.tutorStudentDesk, alt: "a private tutor working with a student" },
  { image: photos.sommelierPour, alt: "a sommelier pouring wine at a restaurant table" },
  { image: photos.architectPlans, alt: "an architect reviewing building plans" },
  { image: photos.architectHardhat, alt: "an architect in a hard hat on site" },
  { image: photos.consultWorkshopTable, alt: "a consulting team working through a strategy table" },
  { image: photos.consultStickyNotes, alt: "a strategy workshop with mapped sticky notes" },
];

/* Banned generic-filler imagery — explicitly excluded from the site-wide reservoir so the
 * runtime guard and filler pickers can NEVER inject laptops, desk-object shots, stock
 * handshakes, dashboards/charts or call-centre photography onto any page. Page-specific
 * data may still reference a relevant screen/trading image directly where it belongs. */
const bannedFiller = new Set<string>(
  [
    photos.dataDashboard,
    photos.laptopMeeting,
    photos.financeCharts,
    photos.laptopProfessional,
    photos.analytics,
    photos.screensTeam,
    photos.handshake,
    photos.recNotesTable,
    photos.deskDetail,
    photos.documentsDesk,
    photos.writingNotes,
    photos.laptopReport,
    photos.hrPaperwork,
    photos.interviewHandshake,
    photos.interviewHandshake2,
    photos.nvThreeMacbooks,
    photos.nvAnalyticsLaptop,
    photos.nvLaptopGlassTable,
    photos.nvHandshakeTable,
    photos.nvHandshakePaper,
    photos.nvHandshakeDesk,
    photos.nvHandshakeSmiling,
    photos.nvManWomanHandshake,
    photos.nvTradingUI,
    photos.nvFinanceCharts2,
    photos.nvOfficeMonitors,
    photos.callCentre,
    photos.laptopWork,
    photos.deskPhone,
    photos.analyticsPhone,
    photos.crm,
    photos.supportTech,
    photos.tradingFloor,
    photos.nvTradingUI,
    photos.finDataScreenA,
    photos.finDataScreenB,
    photos.finDataScreenC,
    photos.codeScreen,
    photos.developerDesk,
    photos.mobileDesign,
    photos.uxSketching,
    photos.networkCables,
    photos.cloudTech,
    photos.serverTech,
    photos.analyticsPhone,
    photos.nvLaptopModernOffice,
    photos.nvTabletSuit,
    photos.nvTrainingLaptops,
    photos.nvWomanLaptopServer,
    photos.agencyDesk,
    photos.marketingTeam,
    photos.socialContent,
    photos.laptopReport,
  ].filter(Boolean) as string[],
);

const pool: Pic[] = rawPool.filter((p) => !bannedFiller.has(p.image));

const used = new Set<string>();
export function resetPicks() {
  used.clear();
}

function take(start: number): Pic {
  for (let i = 0; i < pool.length; i++) {
    const p = pool[(start + i) % pool.length]!;
    if (!used.has(p.image)) {
      used.add(p.image);
      return p;
    }
  }
  return pool[start % pool.length]!;
}

export function pickPic(seed: string, offset = 0): Pic {
  return take(hashKey(seed) + offset * 7);
}

export function pickPics(seed: string, n: number): Pic[] {
  return Array.from({ length: n }, (_, i) => pickPic(seed, i + 1));
}

export function resolvePic(seed: string, image?: string, alt?: string, offset = 0): Pic {
  if (image && !used.has(image)) {
    used.add(image);
    return { image, alt: alt ?? "" };
  }
  return pickPic(seed, offset);
}

/** Distinct set: given images first (deduped, unused), padded from the pool. */
export function distinctPics(seed: string, n: number, given?: Pic[]): Pic[] {
  const out: Pic[] = [];
  for (const g of given ?? []) {
    if (out.length >= n) break;
    if (!used.has(g.image)) {
      used.add(g.image);
      out.push(g);
    }
  }
  let k = 0;
  while (out.length < n) out.push(pickPic(seed, ++k));
  return out;
}

/** DOM-level guard: any photograph repeated on the page is swapped for an unused pool image.
 *  The replacement reservoir is rotated per-route (seeded by pathname with a coprime stride)
 *  so different pages inject DIFFERENT fresh images — this prevents the same "filler" photo
 *  from being planted on the majority of pages (2026 cross-page de-duplication fix). */
export function dedupePageImages() {
  const seen = new Set<string>(); // photo STEMS already visible on the page
  const imgs = Array.from(
    document.querySelectorAll<HTMLImageElement>("main img, section img, article img"),
  );
  const reservoir = pool.map((p) => p.image);
  const len = reservoir.length;
  const path = typeof location !== "undefined" ? location.pathname : "";
  // deterministic per-route shuffle → each page injects a distinct spread of fresh images
  let s = (hashKey(path) ^ 0x9e3779b9) >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const order = reservoir.slice();
  for (let i = len - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  let ri = 0;
  const nextFresh = (): string | null => {
    // first pass: unused on this page AND not consumed by the allocator elsewhere
    while (ri < order.length) {
      const src = order[ri++]!;
      if (!seen.has(photoStem(src)) && !used.has(src)) return src;
    }
    // fallback pass: any image not already visible on this page
    for (const src of order) if (!seen.has(photoStem(src))) return src;
    return null;
  };
  for (const img of imgs) {
    if (img.closest("header, footer, nav") || img.classList.contains("brand-logo")) continue;
    if (img.offsetParent === null) continue; // skip hidden responsive twins (display:none)
    const src = img.currentSrc || img.getAttribute("src") || "";
    if (!src) continue;
    const stem = photoStem(src);
    // Hero imagery (full-bleed `.reveal-media` sections) is authored per page and must never
    // be swapped — register its stem so any in-page duplicate elsewhere is the one replaced.
    if (img.closest(".reveal-media")) {
      seen.add(stem);
      continue;
    }
    if (!seen.has(stem)) {
      seen.add(stem);
      continue;
    }
    // Duplicate photo (same stem, even at a different width) — swap for a fresh one.
    const fresh = nextFresh();
    if (!fresh) continue;
    seen.add(photoStem(fresh));
    used.add(fresh);
    img.setAttribute("src", fresh);
    img.removeAttribute("srcset");
  }
}
