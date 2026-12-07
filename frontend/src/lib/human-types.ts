export type HumanPlacement = "wrap" | "before" | "after" | "interleave" | "open";

export type HumanBlock =
  | {
      layout: "inhabited";
      kicker: string;
      title: string;
      lead: string;
      image: string;
      alt: string;
      observations: { mark: string; title: string; copy: string }[];
    }
  | {
      layout: "room";
      kicker: string;
      title: string;
      lead: string;
      image: string;
      alt: string;
      notes: { title: string; copy: string }[];
    }
  | {
      layout: "faces";
      kicker: string;
      title: string;
      lead: string;
      scenes: { image: string; alt: string; caption: string; copy: string }[];
    }
  | {
      layout: "table";
      kicker: string;
      title: string;
      lead: string;
      image: string;
      alt: string;
      questions: { q: string; why: string }[];
    }
  | {
      layout: "good";
      kicker: string;
      title: string;
      lead: string;
      image: string;
      alt: string;
      standards: { title: string; copy: string }[];
    }
  | {
      layout: "pair";
      kicker: string;
      title: string;
      left: { image: string; alt: string; title: string; copy: string };
      right: { image: string; alt: string; title: string; copy: string };
    }
  | {
      layout: "dispatch";
      kicker: string;
      title: string;
      lead: string;
      image: string;
      alt: string;
      items: { mark: string; copy: string }[];
    };

export type HumanBrief = {
  id: string;
  placement: HumanPlacement;
  open: HumanBlock;
  close: HumanBlock;
};
