/**
 * Senior management / founders.
 * Supplied photographs and positions only. No invented biographies,
 * titles, credentials or achievements. Order is fixed and deliberate.
 */
export type Leader = {
  name: string;
  position: string;
  portrait: string;
  desk: string;
  index: string;
};

export const leaders: Leader[] = [
  {
    name: "Bruno Cingolani",
    position: "Founder & CEO",
    portrait: "/leadership/bruno-cingolani.jpeg",
    desk: "Dubai · Port Saeed",
    index: "01",
  },
  {
    name: "Roman Scardina",
    position: "Associate Director",
    portrait: "/leadership/roman-scardina.jpeg",
    desk: "Dubai · London",
    index: "02",
  },
  {
    name: "Nadezda Artemenko",
    position: "Senior Recruitment Consultant",
    portrait: "/leadership/nadezda-artemenko.jpeg",
    desk: "Dubai",
    index: "03",
  },
];
