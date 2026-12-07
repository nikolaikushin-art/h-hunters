import type { MagFeature, MagHelp, MagHref, MagInsight, MagOutlook, MagStage, MagTab } from "@/components/site/sector-magazine";

export type SectorMagazine = {
  slug: string;
  edition: string;
  kicker: string;
  title: string;
  standfirst: string;
  heroImage: string;
  heroAlt: string;
  heroCta: MagHref;
  meta: [string, string][];
  insightsTitle: string;
  insights: MagInsight[];
  insightsCta?: MagHref;
  featuredKicker: string;
  featured: MagFeature[];
  workTitle: string;
  workBody: string;
  workCta: MagHref;
  helpKicker: string;
  helpTitle: string;
  help: MagHelp[];
  tabs: MagTab[];
  chainKicker: string;
  chainTitle: string;
  chainBody: string;
  chain: MagStage[];
  matrixKicker: string;
  matrixTitle: string;
  matrixCols: string[];
  matrixRows: { fn: string; cells: string[] }[];
  ledgerKicker: string;
  ledgerTitle: string;
  ledger: { indicator: string; reading: string; implication: string }[];
  timelineKicker: string;
  timelineTitle: string;
  timeline: { n: string; title: string; body: string }[];
  compareKicker: string;
  compareTitle: string;
  compareLeft: { heading: string; points: string[] };
  compareRight: { heading: string; points: string[] };
  essayTitle: string;
  essayBody: string;
  essayCta: MagHref;
  careersKicker: string;
  careersTitle: string;
  careersBody: string;
  careersImage: string;
  careersAlt: string;
  careersCta: MagHref;
  outlookKicker: string;
  outlookTitle: string;
  outlook: MagOutlook[];
  subscribeTitle: string;
  subscribeBody: string;
  photoKicker: string;
  photoCaption: string;
  closeTitle: string;
  closeBody: string;
  closePrimary: MagHref;
  closeSecondary: MagHref;
  closeTone: "ink" | "paper";
};

export const cap = (slug: string, label: string): MagHref => ({
  label,
  to: `/capabilities/${slug}`,
});

export const sectorTo = (slug: string, label: string): MagHref => ({
  label,
  to: "/sectors/$slug",
  params: { slug },
});

export const re = (slug: string, label: string): MagHref => ({
  label,
  to: "/real-estate/$slug",
  params: { slug },
});

export const brief = (label: string): MagHref => ({
  label,
  to: "/employers",
});
