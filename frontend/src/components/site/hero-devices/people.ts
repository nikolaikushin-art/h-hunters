import { photos } from "@/lib/photos";

/** Real photography only (Unsplash, from src/lib/photos.ts). No AI-generated images. */
export type PeoplePhoto = { src: string; label: string; line: string; to: string; params?: Record<string, string>; pos?: string };

/** Four practice sections that fill the iPad-sized frame (2 x 2). Text sits inside each photo. */
export type QuadTile = PeoplePhoto & { n: string; desc: string; cta: string };
export const QUAD_PHOTOS: QuadTile[] = [
  { n: "01", src: photos.recInterviewPanel, label: "Executive search", line: "Confidential, fully mapped retained search", desc: "Board, C-suite and business-critical appointments across the GCC.", cta: "Executive search", to: "/capabilities/$slug", params: { slug: "executive-search" }, pos: "50% 40%" },
  { n: "02", src: photos.interviewPair, label: "Recruitment", line: "Shortlists built on evidence", desc: "Permanent, contract and international hiring, verified not forwarded.", cta: "Recruitment services", to: "/services", pos: "50% 35%" },
  { n: "03", src: photos.teamCollaboration, label: "HR and consultancy", line: "A people plan your board can fund", desc: "HR strategy, workforce planning and organisation design.", cta: "HR solutions", to: "/hr-solutions", pos: "50% 45%" },
  { n: "04", src: photos.reSkylineDubai, label: "Real estate and domestic", line: "Property teams and private households", desc: "Brokerage talent, estate managers and residence teams, vetted.", cta: "Real estate", to: "/real-estate", pos: "50% 50%" },
];

/** Three smaller photos per loop. */
export const TRIO_PHOTOS: PeoplePhoto[][] = [
  [
    { src: photos.interviewPair, label: "Recruitment", line: "Shortlists built on evidence", to: "/services" },
    { src: photos.coachingOneToOne, label: "Executive coaching", line: "Leadership, one to one", to: "/capabilities/$slug", params: { slug: "executive-coaching" } },
    { src: photos.rePeopleHandshake, label: "Real estate", line: "Brokerage and advisory", to: "/real-estate" },
  ],
  [
    { src: photos.recPanelInterview, label: "Executive search", line: "Board and C-suite appointments", to: "/capabilities/$slug", params: { slug: "executive-search" } },
    { src: photos.leadershipTalk, label: "Leadership development", line: "Capability, not ambition alone", to: "/capabilities/$slug", params: { slug: "leadership-development" } },
    { src: photos.hostSmiling, label: "Domestic and hospitality", line: "Vetted, referenced, discreet", to: "/domestic-staffing" },
  ],
  [
    { src: photos.officeTeam, label: "HR solutions", line: "A people plan your board can fund", to: "/hr-solutions" },
    { src: photos.teamTable, label: "Workforce planning", line: "Structure, performance, growth", to: "/capabilities/$slug", params: { slug: "workforce-planning" } },
    { src: photos.reAgentMeeting, label: "Property teams", line: "Recruitment and operations", to: "/real-estate" },
  ],
];
