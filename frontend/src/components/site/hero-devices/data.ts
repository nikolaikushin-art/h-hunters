/**
 * H-Hunters hero devices — workspace data.
 * One dataset per practice. The same shape feeds the iPhone apps and the iPad workspace,
 * so every screen is a working view of the same records (same structure as the NK&CO device demo).
 * All names, figures and firms are illustrative.
 */

export type IconName =
  | "search" | "people" | "briefcase" | "wallet" | "compass" | "building" | "key" | "bed" | "shield"
  | "today" | "pipeline" | "records" | "diary" | "insights" | "sparkle"
  | "bell" | "plus" | "chevron" | "sort" | "sun" | "moon" | "panel" | "send" | "check" | "close"
  | "list" | "users" | "file" | "target" | "chart" | "clock" | "gear" | "mail" | "bolt";

export type RowT = { c: [string, string, string, string]; chip: string; stage: number };

export type Practice = {
  id: string;
  label: string; // full name
  rail?: string; // shorter rail label
  short: string; // sidebar header
  crm: string; // "Executive search CRM"
  icon: IconName;
  to: string;
  params?: Record<string, string>;
  open: string; // caption link label
  primary: string; // module name of the main table ("Mandates")
  add: string; // "Add mandate"
  noun: string; // "mandate"
  cols: [string, string, string, string];
  chips: string[];
  stages: string[];
  rows: RowT[];
  newRow: RowT;
  kpis: { l: string; v: string; d: string; t: number[] }[];
  modules: string[];
  diary: { t: string; time: string; sub: string }[];
  live: { b: string; t: string; sub: string; time: string }[];
  bars: { title: string; items: [string, number][] };
  facts: [string, string][];
  today: string;
};

const T = (a: number[]) => a;

export const PRACTICES: Practice[] = [
  {
    id: "search", label: "Executive search", short: "Search", crm: "Executive search CRM", icon: "search",
    to: "/capabilities/$slug", params: { slug: "executive-search" }, open: "Executive search",
    primary: "Mandates", add: "Add mandate", noun: "mandate",
    cols: ["Mandate", "Sector", "Fee", "Consultant"],
    chips: ["Finance", "Hospitality", "Property", "Technology", "Health"],
    stages: ["Mapping", "Shortlist", "Interview", "Offer", "Placed"],
    rows: [
      { c: ["CFO · Listed holding", "Finance", "AED 420K", "Y. Aldous"], chip: "Finance", stage: 1 },
      { c: ["Managing Director · Resort", "Hospitality", "AED 380K", "M. Verma"], chip: "Hospitality", stage: 2 },
      { c: ["Head of Sales · Developer", "Property", "AED 260K", "D. Okafor"], chip: "Property", stage: 0 },
      { c: ["CTO · Fintech", "Technology", "AED 450K", "H. Saeed"], chip: "Technology", stage: 3 },
      { c: ["COO · Hospital group", "Health", "AED 395K", "C. Laurent"], chip: "Health", stage: 4 },
      { c: ["Chief People Officer", "Finance", "AED 340K", "Y. Aldous"], chip: "Finance", stage: 0 },
      { c: ["General Manager · Hotel", "Hospitality", "AED 310K", "M. Verma"], chip: "Hospitality", stage: 2 },
    ],
    newRow: { c: ["CEO · Family office", "Finance", "AED 480K", "Y. Aldous"], chip: "Finance", stage: 0 },
    kpis: [
      { l: "Open mandates", v: "24", d: "+3 this month", t: T([3, 4, 4, 5, 5, 6, 7]) },
      { l: "Candidates live", v: "138", d: "31 interviewing", t: T([4, 4, 5, 5, 6, 6, 7]) },
      { l: "Pipeline fees", v: "AED 6.8M", d: "11 open", t: T([3, 3, 4, 5, 5, 6, 7]) },
      { l: "Placed QTD", v: "9", d: "AED 2.9M", t: T([2, 3, 3, 4, 5, 6, 7]) },
    ],
    modules: ["Pipeline", "Mandates", "Diary", "Candidates", "Longlists", "Interviews", "Offers", "Placements", "Referencing", "Clients", "Documents", "Contacts", "Tasks", "Reports", "Team", "Activity", "Automations", "Analytics"],
    diary: [
      { t: "Client briefing", time: "09:00", sub: "CFO · Listed holding, scope and package" },
      { t: "Shortlist review", time: "10:30", sub: "Head of Sales · Developer, five names" },
      { t: "Candidate interview", time: "12:00", sub: "Managing Director · Resort, final round" },
      { t: "Reference call", time: "14:30", sub: "CTO · Fintech, two referees" },
      { t: "Offer discussion", time: "16:00", sub: "CTO · Fintech, terms and start date" },
    ],
    live: [
      { b: "S", t: "Shortlist sent", sub: "CFO · Listed holding", time: "10:25" },
      { b: "I", t: "Interview booked", sub: "Managing Director · Resort", time: "09:10" },
      { b: "P", t: "Placement confirmed", sub: "COO · Hospital group", time: "Yesterday" },
    ],
    bars: { title: "Mandates by sector", items: [["Finance", 88], ["Hospitality", 72], ["Property", 54], ["Technology", 47], ["Health", 33]] },
    facts: [["Time to shortlist", "21 days"], ["Offer acceptance", "92%"], ["Retained share", "78%"]],
    today: "Search desk",
  },
  {
    id: "recruit", label: "Permanent recruitment", rail: "Recruitment", short: "Recruitment", crm: "Recruitment CRM", icon: "people",
    to: "/capabilities/$slug", params: { slug: "permanent-recruitment" }, open: "Recruitment",
    primary: "Vacancies", add: "Add vacancy", noun: "vacancy",
    cols: ["Vacancy", "Function", "Salary", "Recruiter"],
    chips: ["Finance", "Sales", "Operations", "Technology", "HR"],
    stages: ["Sourcing", "Screened", "Interview", "Offer", "Started"],
    rows: [
      { c: ["Finance Manager · Retail", "Finance", "AED 32K", "S. Rahman"], chip: "Finance", stage: 1 },
      { c: ["Sales Director · Developer", "Sales", "AED 55K", "L. Fontaine"], chip: "Sales", stage: 2 },
      { c: ["Operations Lead · Logistics", "Operations", "AED 38K", "S. Rahman"], chip: "Operations", stage: 0 },
      { c: ["Data Engineer · Bank", "Technology", "AED 44K", "A. Mansour"], chip: "Technology", stage: 3 },
      { c: ["HR Business Partner", "HR", "AED 36K", "L. Fontaine"], chip: "HR", stage: 4 },
      { c: ["Key Account Manager", "Sales", "AED 28K", "A. Mansour"], chip: "Sales", stage: 1 },
      { c: ["Project Controller", "Finance", "AED 30K", "S. Rahman"], chip: "Finance", stage: 2 },
    ],
    newRow: { c: ["Procurement Manager", "Operations", "AED 34K", "S. Rahman"], chip: "Operations", stage: 0 },
    kpis: [
      { l: "Open vacancies", v: "86", d: "+12 this week", t: T([4, 5, 5, 6, 6, 7, 8]) },
      { l: "Interviews today", v: "19", d: "6 panel rounds", t: T([3, 4, 4, 5, 6, 6, 7]) },
      { l: "Offers out", v: "14", d: "AED 5.1M", t: T([2, 3, 4, 4, 5, 6, 7]) },
      { l: "Starts this month", v: "27", d: "+5 vs last", t: T([3, 3, 4, 5, 5, 6, 7]) },
    ],
    modules: ["Pipeline", "Vacancies", "Diary", "Candidates", "Screening", "Interviews", "Offers", "Onboarding", "Clients", "Documents", "Contacts", "Tasks", "Reports", "Team", "Activity", "Automations", "Analytics"],
    diary: [
      { t: "Intake call", time: "09:00", sub: "Finance Manager · Retail group" },
      { t: "CV screening block", time: "10:30", sub: "Sales Director · 24 profiles" },
      { t: "Panel interview", time: "12:00", sub: "Data Engineer · Bank, round two" },
      { t: "Offer call", time: "14:30", sub: "HR Business Partner, terms" },
      { t: "Onboarding check", time: "16:00", sub: "Operations Lead, documents" },
    ],
    live: [
      { b: "O", t: "Offer accepted", sub: "HR Business Partner", time: "10:25" },
      { b: "S", t: "Screening complete", sub: "Sales Director · Developer", time: "09:10" },
      { b: "N", t: "New vacancy", sub: "Procurement Manager", time: "Yesterday" },
    ],
    bars: { title: "Vacancies by function", items: [["Sales", 90], ["Finance", 74], ["Operations", 61], ["Technology", 49], ["HR", 30]] },
    facts: [["Time to hire", "27 days"], ["Offer acceptance", "89%"], ["Six-month retention", "94%"]],
    today: "Recruitment desk",
  },
  {
    id: "hr", label: "HR Solutions", short: "HR Solutions", crm: "HR solutions CRM", icon: "shield",
    to: "/hr-solutions", open: "HR Solutions",
    primary: "Engagements", add: "Add engagement", noun: "engagement",
    cols: ["Engagement", "Service", "Value", "Lead"],
    chips: ["Outsourcing", "Payroll", "Compliance", "Policy", "Technology"],
    stages: ["Scoping", "Design", "Build", "Live", "Review"],
    rows: [
      { c: ["HR outsourcing · Retail group", "Outsourcing", "AED 1.2M", "N. Aziz"], chip: "Outsourcing", stage: 3 },
      { c: ["Payroll & WPS · Logistics", "Payroll", "AED 640K", "R. Haddad"], chip: "Payroll", stage: 3 },
      { c: ["Labour-law audit · Holding", "Compliance", "AED 280K", "T. Weiss"], chip: "Compliance", stage: 1 },
      { c: ["Policy handbook · Hospitality", "Policy", "AED 190K", "N. Aziz"], chip: "Policy", stage: 2 },
      { c: ["HRIS rollout · Healthcare", "Technology", "AED 870K", "P. Iyer"], chip: "Technology", stage: 2 },
      { c: ["End-of-service model", "Compliance", "AED 150K", "T. Weiss"], chip: "Compliance", stage: 0 },
      { c: ["Payroll migration · Services", "Payroll", "AED 410K", "R. Haddad"], chip: "Payroll", stage: 4 },
    ],
    newRow: { c: ["Employee relations review", "Policy", "AED 220K", "N. Aziz"], chip: "Policy", stage: 0 },
    kpis: [
      { l: "Active clients", v: "47", d: "+4 this quarter", t: T([4, 4, 5, 5, 6, 7, 7]) },
      { l: "Employees on payroll", v: "12,480", d: "+3.2% MoM", t: T([3, 4, 4, 5, 6, 6, 7]) },
      { l: "WPS on time", v: "99.6%", d: "Target 99%", t: T([5, 5, 6, 6, 6, 7, 7]) },
      { l: "Open cases", v: "31", d: "6 need action", t: T([7, 6, 6, 5, 5, 4, 4]) },
    ],
    modules: ["Pipeline", "Engagements", "Diary", "Payroll runs", "WPS files", "Visas & PRO", "Policies", "Cases", "Compliance", "Clients", "Documents", "Contacts", "Tasks", "Reports", "Team", "Activity", "Automations", "Analytics"],
    diary: [
      { t: "Payroll cut-off", time: "09:00", sub: "Logistics group, 1,840 employees" },
      { t: "WPS file submission", time: "10:30", sub: "Three entities, bank upload" },
      { t: "Compliance review", time: "12:00", sub: "Labour-law audit · Holding" },
      { t: "Client steering call", time: "14:30", sub: "HR outsourcing · Retail group" },
      { t: "Policy sign-off", time: "16:00", sub: "Handbook · Hospitality" },
    ],
    live: [
      { b: "W", t: "WPS file accepted", sub: "Logistics group", time: "10:25" },
      { b: "P", t: "Payroll approved", sub: "Retail group", time: "09:10" },
      { b: "V", t: "Visa batch issued", sub: "42 employees", time: "Yesterday" },
    ],
    bars: { title: "Engagement value by service", items: [["Outsourcing", 90], ["Technology", 70], ["Payroll", 62], ["Compliance", 41], ["Policy", 28]] },
    facts: [["Payroll accuracy", "99.9%"], ["Case resolution", "2.4 days"], ["Client retention", "96%"]],
    today: "HR operations",
  },
  {
    id: "consult", label: "Management Consultancy", rail: "Consultancy", short: "Consultancy", crm: "Consultancy CRM", icon: "compass",
    to: "/management-consultancy", open: "Management Consultancy",
    primary: "Engagements", add: "Add engagement", noun: "engagement",
    cols: ["Engagement", "Workstream", "Fee", "Partner"],
    chips: ["Strategy", "Operating model", "Leadership", "Growth", "Transformation"],
    stages: ["Assess", "Design", "Build", "Operate", "Evolve"],
    rows: [
      { c: ["Operating model · Healthcare", "Operating model", "AED 1.8M", "J. Moreau"], chip: "Operating model", stage: 1 },
      { c: ["Market entry · Retail group", "Growth", "AED 1.1M", "K. Nasser"], chip: "Growth", stage: 2 },
      { c: ["Board advisory · Holding", "Strategy", "AED 720K", "J. Moreau"], chip: "Strategy", stage: 3 },
      { c: ["Leadership programme", "Leadership", "AED 540K", "E. Bauer"], chip: "Leadership", stage: 2 },
      { c: ["Workforce transformation", "Transformation", "AED 2.3M", "K. Nasser"], chip: "Transformation", stage: 0 },
      { c: ["Succession plan · Family group", "Leadership", "AED 460K", "E. Bauer"], chip: "Leadership", stage: 4 },
      { c: ["Performance model · Services", "Operating model", "AED 680K", "J. Moreau"], chip: "Operating model", stage: 1 },
    ],
    newRow: { c: ["Growth strategy · Logistics", "Strategy", "AED 900K", "K. Nasser"], chip: "Strategy", stage: 0 },
    kpis: [
      { l: "Live engagements", v: "18", d: "+2 this month", t: T([3, 4, 4, 5, 5, 6, 7]) },
      { l: "Pipeline value", v: "AED 14.2M", d: "7 proposals", t: T([3, 4, 5, 5, 6, 6, 7]) },
      { l: "Utilisation", v: "82%", d: "+3 pts", t: T([4, 5, 5, 6, 6, 7, 7]) },
      { l: "Sign-offs today", v: "5", d: "2 awaiting client", t: T([2, 3, 3, 4, 5, 5, 6]) },
    ],
    modules: ["Pipeline", "Engagements", "Diary", "Proposals", "Workstreams", "Deliverables", "Sign-offs", "Reviews", "Clients", "Documents", "Contacts", "Tasks", "Reports", "Team", "Activity", "Automations", "Analytics"],
    diary: [
      { t: "Assess sign-off", time: "09:00", sub: "Current-state review and baseline" },
      { t: "Design sign-off", time: "10:30", sub: "Operating model and governance" },
      { t: "Build sign-off", time: "12:00", sub: "Role architecture and KPIs" },
      { t: "Operate sign-off", time: "14:30", sub: "Reporting cadence and controls" },
      { t: "Evolve sign-off", time: "16:00", sub: "Leadership and succession roadmap" },
    ],
    live: [
      { b: "A", t: "Assess signed off", sub: "Operating model · Healthcare", time: "10:25" },
      { b: "B", t: "Design in review", sub: "Market entry · Retail group", time: "09:10" },
      { b: "R", t: "Report issued", sub: "Board advisory · Holding", time: "Yesterday" },
    ],
    bars: { title: "Fees by workstream", items: [["Transformation", 92], ["Operating model", 76], ["Growth", 58], ["Strategy", 44], ["Leadership", 36]] },
    facts: [["Win rate", "41%"], ["Realisation", "94%"], ["Repeat clients", "68%"]],
    today: "Advisory desk",
  },
  {
    id: "realestate", label: "Real estate", short: "Real estate", crm: "Real estate CRM", icon: "building",
    to: "/real-estate", open: "Real estate",
    primary: "Listings", add: "Add listing", noun: "listing",
    cols: ["Property", "Area", "Price", "Agent"],
    chips: ["Marina", "Palm", "Creek", "Downtown", "Hills"],
    stages: ["Listed", "Viewing", "Offer", "Reserved", "Sold"],
    rows: [
      { c: ["Marina Gate · 2BR", "Marina", "AED 2.45M", "O. Bennett"], chip: "Marina", stage: 0 },
      { c: ["Palm Villa · 5BR", "Palm", "AED 14.9M", "R. Haddad"], chip: "Palm", stage: 1 },
      { c: ["Creek Harbour · 1BR", "Creek", "AED 1.38M", "I. Romero"], chip: "Creek", stage: 3 },
      { c: ["Downtown Loft · 2BR", "Downtown", "AED 3.2M", "O. Bennett"], chip: "Downtown", stage: 2 },
      { c: ["Hills Estate · 4BR", "Hills", "AED 6.7M", "R. Haddad"], chip: "Hills", stage: 3 },
      { c: ["JVC Townhouse · 3BR", "Creek", "AED 2.1M", "I. Romero"], chip: "Creek", stage: 0 },
      { c: ["Bluewaters · Penthouse", "Marina", "AED 18.5M", "O. Bennett"], chip: "Marina", stage: 4 },
    ],
    newRow: { c: ["Marina Heights · 3BR", "Marina", "AED 4.1M", "O. Bennett"], chip: "Marina", stage: 0 },
    kpis: [
      { l: "Active listings", v: "128", d: "+9 this week", t: T([4, 4, 5, 5, 6, 6, 7]) },
      { l: "Viewings booked", v: "23", d: "6 today", t: T([3, 4, 4, 5, 6, 6, 7]) },
      { l: "Open pipeline", v: "AED 53.3M", d: "8 open", t: T([4, 5, 5, 5, 6, 6, 6]) },
      { l: "Weighted forecast", v: "AED 24.8M", d: "0 closed", t: T([2, 3, 3, 4, 5, 6, 6]) },
    ],
    modules: ["Pipeline", "Listings", "Diary", "Mortgage", "Developments", "Rentals", "Valuations", "Open houses", "Commissions", "Documents", "Contacts", "Tasks", "Reports", "Team", "Activity", "Automations", "Analytics"],
    diary: [
      { t: "Viewing · Marina Gate", time: "09:00", sub: "2BR, buyer from Riyadh" },
      { t: "Valuation visit", time: "10:30", sub: "Downtown Loft, owner meeting" },
      { t: "Offer review", time: "12:00", sub: "Palm Villa, two offers" },
      { t: "Mortgage call", time: "14:30", sub: "Creek Harbour, pre-approval" },
      { t: "Open house", time: "16:00", sub: "Hills Estate, 4BR" },
    ],
    live: [
      { b: "R", t: "Reservation paid", sub: "Creek Harbour · 1BR", time: "10:25" },
      { b: "V", t: "Viewing confirmed", sub: "Marina Gate · 2BR", time: "09:10" },
      { b: "S", t: "Sale completed", sub: "Bluewaters · Penthouse", time: "Yesterday" },
    ],
    bars: { title: "Listings by area", items: [["Marina", 84], ["Palm", 66], ["Downtown", 58], ["Creek", 47], ["Hills", 31]] },
    facts: [["Days on market", "34"], ["Viewing to offer", "18%"], ["Avg. discount", "2.9%"]],
    today: "Sales desk",
  },
  {
    id: "domestic", label: "Domestic staffing", short: "Domestic", crm: "Private household CRM", icon: "key",
    to: "/domestic-staffing", open: "Domestic staffing",
    primary: "Placements", add: "Add placement", noun: "placement",
    cols: ["Placement", "Household", "Package", "Consultant"],
    chips: ["Estate", "Chef", "Butler", "Nanny", "Driver"],
    stages: ["Brief", "Vetting", "Trial", "Offer", "Placed"],
    rows: [
      { c: ["Estate Manager · Palm", "Estate", "AED 28K", "A. Duval"], chip: "Estate", stage: 1 },
      { c: ["Private Chef · Emirates Hills", "Chef", "AED 22K", "M. Reyes"], chip: "Chef", stage: 2 },
      { c: ["Head Butler · Downtown", "Butler", "AED 19K", "A. Duval"], chip: "Butler", stage: 3 },
      { c: ["Maternity Nanny", "Nanny", "AED 11K", "S. Karim"], chip: "Nanny", stage: 0 },
      { c: ["House Manager · Jumeirah", "Estate", "AED 24K", "M. Reyes"], chip: "Estate", stage: 4 },
      { c: ["Family Driver", "Driver", "AED 8K", "S. Karim"], chip: "Driver", stage: 1 },
      { c: ["Private Chef · Yacht", "Chef", "AED 26K", "A. Duval"], chip: "Chef", stage: 2 },
    ],
    newRow: { c: ["Governess · Al Barari", "Nanny", "AED 15K", "S. Karim"], chip: "Nanny", stage: 0 },
    kpis: [
      { l: "Open briefs", v: "17", d: "+2 this week", t: T([3, 3, 4, 5, 5, 6, 7]) },
      { l: "Vetted profiles", v: "212", d: "38 referenced", t: T([4, 5, 5, 6, 6, 7, 7]) },
      { l: "Trials running", v: "6", d: "2 end Friday", t: T([2, 3, 3, 4, 4, 5, 6]) },
      { l: "Placed QTD", v: "14", d: "AED 1.1M", t: T([3, 3, 4, 5, 6, 6, 7]) },
    ],
    modules: ["Pipeline", "Placements", "Diary", "Candidates", "Vetting", "References", "Trials", "Contracts", "Households", "Documents", "Contacts", "Tasks", "Reports", "Team", "Activity", "Automations", "Analytics"],
    diary: [
      { t: "Household briefing", time: "09:00", sub: "Estate Manager · Palm" },
      { t: "Reference verification", time: "10:30", sub: "Head Butler, three referees" },
      { t: "Chef trial tasting", time: "12:00", sub: "Emirates Hills, family of six" },
      { t: "Contract review", time: "14:30", sub: "House Manager · Jumeirah" },
      { t: "Settling-in call", time: "16:00", sub: "Maternity Nanny, week one" },
    ],
    live: [
      { b: "T", t: "Trial confirmed", sub: "Private Chef · Emirates Hills", time: "10:25" },
      { b: "V", t: "Vetting complete", sub: "Head Butler · Downtown", time: "09:10" },
      { b: "P", t: "Placement confirmed", sub: "House Manager · Jumeirah", time: "Yesterday" },
    ],
    bars: { title: "Briefs by role", items: [["Estate", 80], ["Chef", 68], ["Butler", 44], ["Nanny", 52], ["Driver", 26]] },
    facts: [["Time to place", "19 days"], ["Trial to offer", "86%"], ["Twelve-month stay", "91%"]],
    today: "Household desk",
  },
  {
    id: "hospitality", label: "Hospitality", short: "Hospitality", crm: "Hospitality hiring CRM", icon: "bed",
    to: "/hospitality", open: "Hospitality",
    primary: "Openings", add: "Add opening", noun: "opening",
    cols: ["Opening", "Venue", "Package", "Recruiter"],
    chips: ["Hotel", "Resort", "Restaurant", "Club", "Catering"],
    stages: ["Brief", "Sourcing", "Trade test", "Offer", "Started"],
    rows: [
      { c: ["Executive Chef · Resort", "Resort", "AED 34K", "C. Moreau"], chip: "Resort", stage: 2 },
      { c: ["Director of Rooms", "Hotel", "AED 40K", "D. Shah"], chip: "Hotel", stage: 1 },
      { c: ["Restaurant Manager", "Restaurant", "AED 21K", "C. Moreau"], chip: "Restaurant", stage: 3 },
      { c: ["Head Sommelier", "Restaurant", "AED 18K", "D. Shah"], chip: "Restaurant", stage: 0 },
      { c: ["Club General Manager", "Club", "AED 36K", "C. Moreau"], chip: "Club", stage: 4 },
      { c: ["Pastry Chef · Hotel", "Hotel", "AED 17K", "D. Shah"], chip: "Hotel", stage: 2 },
      { c: ["Banqueting Manager", "Catering", "AED 20K", "C. Moreau"], chip: "Catering", stage: 1 },
    ],
    newRow: { c: ["Front Office Manager", "Hotel", "AED 22K", "D. Shah"], chip: "Hotel", stage: 0 },
    kpis: [
      { l: "Open roles", v: "52", d: "+7 this week", t: T([3, 4, 5, 5, 6, 6, 7]) },
      { l: "Trade tests today", v: "8", d: "3 kitchen", t: T([2, 3, 3, 4, 5, 5, 6]) },
      { l: "Offers out", v: "11", d: "AED 2.4M", t: T([3, 3, 4, 4, 5, 6, 7]) },
      { l: "Pre-opening teams", v: "3", d: "186 hires", t: T([2, 2, 3, 4, 5, 6, 6]) },
    ],
    modules: ["Pipeline", "Openings", "Diary", "Candidates", "Trade tests", "Interviews", "Offers", "Pre-openings", "Venues", "Documents", "Contacts", "Tasks", "Reports", "Team", "Activity", "Automations", "Analytics"],
    diary: [
      { t: "Venue brief", time: "09:00", sub: "Director of Rooms, five-star hotel" },
      { t: "Kitchen trade test", time: "10:30", sub: "Executive Chef · Resort" },
      { t: "Panel interview", time: "12:00", sub: "Restaurant Manager, final round" },
      { t: "Offer call", time: "14:30", sub: "Club General Manager" },
      { t: "Pre-opening review", time: "16:00", sub: "186 hires, week six" },
    ],
    live: [
      { b: "T", t: "Trade test passed", sub: "Pastry Chef · Hotel", time: "10:25" },
      { b: "O", t: "Offer sent", sub: "Restaurant Manager", time: "09:10" },
      { b: "S", t: "Started", sub: "Club General Manager", time: "Yesterday" },
    ],
    bars: { title: "Openings by venue", items: [["Hotel", 86], ["Restaurant", 70], ["Resort", 56], ["Club", 38], ["Catering", 29]] },
    facts: [["Time to hire", "23 days"], ["Trade-test pass", "74%"], ["Ninety-day retention", "93%"]],
    today: "Hospitality desk",
  },
  {
    id: "payroll", label: "Payroll & WPS", short: "Payroll", crm: "Payroll CRM", icon: "wallet",
    to: "/capabilities/$slug", params: { slug: "payroll-management" }, open: "Payroll management",
    primary: "Payroll runs", add: "Add run", noun: "run",
    cols: ["Run", "Entity", "Net pay", "Owner"],
    chips: ["Retail", "Logistics", "Hotels", "Services", "Health"],
    stages: ["Collect", "Validate", "Approve", "Paid", "Filed"],
    rows: [
      { c: ["December · Retail group", "Retail", "AED 6.4M", "R. Haddad"], chip: "Retail", stage: 2 },
      { c: ["December · Logistics", "Logistics", "AED 4.9M", "P. Iyer"], chip: "Logistics", stage: 1 },
      { c: ["December · Hotel group", "Hotels", "AED 3.7M", "R. Haddad"], chip: "Hotels", stage: 3 },
      { c: ["December · Services", "Services", "AED 2.2M", "P. Iyer"], chip: "Services", stage: 0 },
      { c: ["December · Clinics", "Health", "AED 5.1M", "R. Haddad"], chip: "Health", stage: 4 },
      { c: ["Off-cycle · Retail", "Retail", "AED 410K", "P. Iyer"], chip: "Retail", stage: 1 },
      { c: ["End-of-service · Logistics", "Logistics", "AED 760K", "R. Haddad"], chip: "Logistics", stage: 2 },
    ],
    newRow: { c: ["December · Facilities", "Services", "AED 1.9M", "P. Iyer"], chip: "Services", stage: 0 },
    kpis: [
      { l: "Employees paid", v: "12,480", d: "+3.2% MoM", t: T([4, 4, 5, 5, 6, 6, 7]) },
      { l: "Net pay this run", v: "AED 24.7M", d: "5 entities", t: T([3, 4, 4, 5, 6, 6, 7]) },
      { l: "WPS on time", v: "99.6%", d: "Target 99%", t: T([5, 5, 6, 6, 6, 7, 7]) },
      { l: "Exceptions", v: "12", d: "4 need action", t: T([7, 6, 6, 5, 5, 4, 4]) },
    ],
    modules: ["Pipeline", "Payroll runs", "Diary", "Timesheets", "WPS files", "Deductions", "Gratuity", "Payslips", "Entities", "Documents", "Contacts", "Tasks", "Reports", "Team", "Activity", "Automations", "Analytics"],
    diary: [
      { t: "Input cut-off", time: "09:00", sub: "Retail group, 3,120 employees" },
      { t: "Validation run", time: "10:30", sub: "Logistics, overtime variances" },
      { t: "Client approval", time: "12:00", sub: "Hotel group, net pay sign-off" },
      { t: "WPS submission", time: "14:30", sub: "Three bank files" },
      { t: "Payslip release", time: "16:00", sub: "Clinics, secure portal" },
    ],
    live: [
      { b: "W", t: "WPS file accepted", sub: "Clinics", time: "10:25" },
      { b: "A", t: "Run approved", sub: "Hotel group", time: "09:10" },
      { b: "E", t: "Exception cleared", sub: "Logistics overtime", time: "Yesterday" },
    ],
    bars: { title: "Net pay by entity", items: [["Retail", 90], ["Health", 74], ["Logistics", 66], ["Hotels", 52], ["Services", 31]] },
    facts: [["Accuracy", "99.9%"], ["Cycle time", "3.1 days"], ["Query response", "2 hrs"]],
    today: "Payroll desk",
  },
];

export const PRACTICE_BY_ID: Record<string, Practice> = Object.fromEntries(PRACTICES.map((p) => [p.id, p]));
export const pick = (id: string): Practice => PRACTICE_BY_ID[id] ?? (PRACTICES[0] as Practice);

/** Rail groups of the iPad workspace (like "Industries" and "Our expertise" on the NK&CO tablet). */
export const RAIL: { title: string; ids: string[] }[] = [
  { title: "Practices", ids: ["search", "recruit", "hr", "consult", "realestate", "domestic"] },
  { title: "Specialisms", ids: ["hospitality", "payroll"] },
];

/** Three-phone sets and iPad order for the hero cycle. */
export const PHONE_SETS: [string, string, string][] = [
  ["search", "hr", "consult"],
  ["realestate", "domestic", "recruit"],
  ["hospitality", "payroll", "search"],
];
export const PAD_ORDER = ["realestate", "search", "hr", "consult", "domestic", "recruit", "hospitality", "payroll"];
/** Which app tab each phone opens on, per slot (left, centre, right). */
export const PHONE_TABS = [3, 1, 0];

export const STAGE_TONE = (i: number, n: number): "new" | "live" | "done" => (i === 0 ? "new" : i === n - 1 ? "done" : "live");

export const initials = (s: string) =>
  s.replace(/[^A-Za-z ]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
