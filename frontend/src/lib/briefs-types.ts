export type ExecBlock =
  | {
      type: "thesis";
      kicker: string;
      title: string;
      lead: string;
      image: string;
      imageAlt: string;
    }
  | {
      type: "drivers";
      kicker: string;
      title: string;
      drivers: { mark: string; label: string; copy: string }[];
    }
  | {
      type: "paths";
      kicker: string;
      title: string;
      left: { eyebrow: string; heading: string; copy: string; points: string[] };
      right: { eyebrow: string; heading: string; copy: string; points: string[] };
    }
  | {
      type: "ladder";
      kicker: string;
      title: string;
      rungs: { stage: string; title: string; copy: string }[];
    }
  | {
      type: "weights";
      kicker: string;
      title: string;
      rows: { criterion: string; weight: string; reading: string }[];
    }
  | {
      type: "heat";
      kicker: string;
      title: string;
      rows: { axis: string; level: "low" | "mid" | "high"; note?: string }[];
    }
  | {
      type: "layers";
      kicker: string;
      title: string;
      layers: { band: string; name: string; copy: string }[];
    }
  | {
      type: "questions";
      kicker: string;
      title: string;
      questions: { q: string; why: string }[];
    }
  | {
      type: "horizon";
      kicker: string;
      title: string;
      near: { title: string; copy: string };
      mid: { title: string; copy: string };
      far: { title: string; copy: string };
    }
  | {
      type: "tension";
      kicker: string;
      title: string;
      pairs: { left: string; right: string; resolution: string }[];
    }
  | {
      type: "film";
      kicker: string;
      title: string;
      frames: { image: string; alt: string; caption: string }[];
    }
  | {
      type: "principles";
      kicker: string;
      title: string;
      principles: { title: string; copy: string }[];
    }
  | {
      type: "map";
      kicker: string;
      title: string;
      cells: { region: string; title: string; copy: string }[];
    }
  | {
      type: "gates";
      kicker: string;
      title: string;
      gates: { name: string; copy: string; test?: string }[];
    }
  | {
      type: "yield";
      kicker: string;
      title: string;
      steps: { from: string; to: string; how: string }[];
    }
  | {
      type: "ledger";
      kicker: string;
      title: string;
      items: { mark: string; label: string; copy: string }[];
    }
  | {
      type: "split";
      kicker: string;
      title: string;
      lead: string;
      image: string;
      imageAlt: string;
      items: { title: string; copy: string }[];
      flip?: boolean;
    }
  | {
      type: "compass";
      kicker: string;
      title: string;
      quadrants: { pole: string; title: string; copy: string }[];
    };

export type ExecBrief = {
  id: string;
  blocks: ExecBlock[];
};

