import {
  MetricStrip, FeatureSplitRows, PhotoBleedBand, TopicChipGrid, IndustryTalkForm,
  ThinPromoSplit, TaggedInsightRow, BrandNarrativeCta, PracticeLinkGrid, TalentCommunityBand,
  StatementBlock, SideBySideThumbs, ReadyToTalk, CareerStoryBand, WorkAreaCards,
  PromoSplitBand, MediaTitleGrid, ImpactStatCards, PortraitCardGrid,
} from "@/components/site/institutional-panels";

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** 24 two-panel mixes — no page shares the same pair. */
const MIXES: string[][] = [
  ["PhotoBleedBand", "IndustryTalkForm"],
  ["FeatureSplitRows", "BrandNarrativeCta"],
  ["PortraitCardGrid", "ReadyToTalk"],
  ["ImpactStatCards", "ThinPromoSplit"],
  ["CareerStoryBand", "PracticeLinkGrid"],
  ["StatementBlock", "SideBySideThumbs"],
  ["MediaTitleGrid", "TalentCommunityBand"],
  ["TaggedInsightRow", "WorkAreaCards"],
  ["PromoSplitBand", "TopicChipGrid"],
  ["MetricStrip", "IndustryTalkForm"],
  ["ThinPromoSplit", "CareerStoryBand"],
  ["FeatureSplitRows", "ReadyToTalk"],
  ["PhotoBleedBand", "BrandNarrativeCta"],
  ["PortraitCardGrid", "TalentCommunityBand"],
  ["ImpactStatCards", "PracticeLinkGrid"],
  ["StatementBlock", "TaggedInsightRow"],
  ["MediaTitleGrid", "IndustryTalkForm"],
  ["SideBySideThumbs", "PromoSplitBand"],
  ["WorkAreaCards", "ThinPromoSplit"],
  ["TopicChipGrid", "BrandNarrativeCta"],
  ["CareerStoryBand", "MetricStrip"],
  ["FeatureSplitRows", "TalentCommunityBand"],
  ["PhotoBleedBand", "ReadyToTalk"],
  ["PortraitCardGrid", "IndustryTalkForm"],
];

export function UniquePageTail({ seed, title }: { seed: string; title?: string }) {
  const T = title || seed.replace(/-/g, " ");
  const mix = MIXES[hash(seed) % MIXES.length]!;
  const rt = <U,>(a: U[], salt: string): U[] => {
    const k = hash(seed + salt) % a.length;
    return [...a.slice(k), ...a.slice(0, k)];
  };
  const V = (salt: string, a: string[]) => (a[hash(seed + salt) % a.length] as string).split("{T}").join(T);
  return (
    <>
      {mix.map((name) => {
        switch (name) {
          case "MetricStrip":
            return (
              <MetricStrip key={name + seed} eyebrow="Evidence" title={T} items={rt([
                { value: "1", label: "Named lead" }, { value: "48h", label: "Response" },
                { value: "12mo", label: "Guarantee" }, { value: "GCC", label: "Coverage" },
              ], "r0")} />
            );
          case "FeatureSplitRows":
            return (
              <FeatureSplitRows key={name + seed} eyebrow={T} title="How we engage" items={rt([
                { category: "01", title: "Scope", body: "Brief before approach.", image: "/images/photos/strategy-session.jpg", alt: "Scope", href: { label: "Contact", to: "/contact" } },
                { category: "02", title: "Shortlist", body: "Evidence the board can fund.", image: "/images/photos/exec-team-meeting.jpg", alt: "Shortlist", href: { label: "Contact", to: "/contact" } },
                { category: "03", title: "Handover", body: "Support that sticks.", image: "/images/photos/workshop-wall.jpg", alt: "Handover", href: { label: "Contact", to: "/contact" } },
              ], "r1")} />
            );
          case "PhotoBleedBand":
            return (
              <PhotoBleedBand key={name + seed} eyebrow="Next step" title={T} body={V("pb", ["Named consultant. Considered response on {T}.", "{T}: a named lead and a reply within a working day.", "Bring us the {T} brief; a consultant will respond.", "A considered response on {T}, from someone who owns it."])}
                primary={{ label: "Contact", to: "/contact" }} image="/images/photos/civic-building.jpg" imageAlt={T} />
            );
          case "TopicChipGrid":
            return (
              <TopicChipGrid key={name + seed} eyebrow={`Explore · ${T}`} title="Related paths" items={rt([
                { label: "Executive search", href: { label: "Search", to: "/capabilities/executive-search" } },
                { label: "HR solutions", href: { label: "HR", to: "/hr-solutions" } },
                { label: "Real estate", href: { label: "RE", to: "/real-estate" } },
                { label: "Sectors", href: { label: "Sectors", to: "/sectors" } },
              ], "r2")} />
            );
          case "IndustryTalkForm":
            return <IndustryTalkForm key={name + seed} title={`Discuss ${T}`} />;
          case "ThinPromoSplit":
            return (
              <ThinPromoSplit key={name + seed} kicker="Practice" title={T}
                body={V("tp", ["A process with named accountability, applied to {T}.", "{T}, run to a written standard.", "How we handle {T}, step by step.", "Accountable ownership of {T} from first call to close."])}
                href={{ label: "Contact", to: "/contact" }} image="/images/photos/strategy-session.jpg" imageAlt={T} />
            );
          case "TaggedInsightRow":
            return (
              <TaggedInsightRow key={name + seed} title="Briefings" items={rt([
                { tag: "Talent", title: "How boards read a shortlist", excerpt: "Scorecards that survive.", image: "/images/photos/strategy-session.jpg", alt: "T", href: { label: "Open", to: "/services" } },
                { tag: "Process", title: "Systems that outlast projects", excerpt: "Design after handover.", image: "/images/photos/workshop-wall.jpg", alt: "P", href: { label: "Open", to: "/hr-solutions" } },
                { tag: "Markets", title: "GCC appointments", excerpt: "Roles that moved a P&L.", image: "/images/photos/civic-building.jpg", alt: "M", href: { label: "Open", to: "/sectors" } },
              ], "r3")} />
            );
          case "BrandNarrativeCta":
            return <BrandNarrativeCta key={name + seed} body={V("bn", ["Get in touch and see how a named consultant can help with {T}.", "Tell us about {T} and we will show you how we would run it.", "A named consultant can take {T} from brief to appointment.", "Start with a conversation about {T}."])} />;
          case "PracticeLinkGrid":
            return (
              <PracticeLinkGrid key={name + seed} title="Adjacent practices" items={rt([
                { title: "Executive search", body: "Retained appointments.", href: { label: "Open", to: "/capabilities/executive-search" } },
                { title: "HR advisory", body: "Structure that holds.", href: { label: "Open", to: "/hr-solutions" } },
                { title: "Workforce planning", body: "Demand boards fund.", href: { label: "Open", to: "/capabilities/workforce-planning" } },
              ], "r4")} />
            );
          case "TalentCommunityBand":
            return <TalentCommunityBand key={name + seed} body={V("tc", ["Exploring quietly or ready to move? Register interest for {T} roles and briefings.", "Roles and briefings relevant to {T}, sent when they matter.", "Join the community around {T} and hear first about new mandates.", "A private register for people interested in {T}."])} />;
          case "StatementBlock":
            return (
              <StatementBlock key={name + seed} statement={`${T}.`} body={V("sb", ["Named accountability and durable process on {T}.", "One owner, one process, one record for {T}.", "{T} is handled by a named lead from start to finish.", "A durable process for {T}, written down."])}
                primary={{ label: "Contact", to: "/contact" }} />
            );
          case "SideBySideThumbs":
            return (
              <SideBySideThumbs key={name + seed} items={rt([
                { title: "Employers", body: `Retained mandates · ${T}`, image: "/images/photos/strategy-session.jpg", alt: "E", href: { label: "Employers", to: "/employers" } },
                { title: "Candidates", body: `Confidential paths · ${T}`, image: "/images/photos/exec-team-meeting.jpg", alt: "C", href: { label: "Job seekers", to: "/job-seekers" } },
              ], "r5")} />
            );
          case "ReadyToTalk":
            return <ReadyToTalk key={name + seed} body={V("rt", ["Tell us the mandate, the market and the constraints on {T}. A named consultant will respond.", "Share what you need on {T}. We reply within a working day.", "Describe your {T} brief; a consultant will come back with a view.", "Questions on {T}? A named consultant will pick them up."])} />;
          case "CareerStoryBand":
            return <CareerStoryBand key={name + seed} title={T} />;
          case "WorkAreaCards":
            return (
              <WorkAreaCards key={name + seed} items={rt([
                { label: "Search", href: { label: "Search", to: "/capabilities/executive-search" } },
                { label: "HR", href: { label: "HR", to: "/hr-solutions" } },
                { label: "Real estate", href: { label: "RE", to: "/real-estate" } },
                { label: "Domestic", href: { label: "Domestic", to: "/domestic-staffing" } },
              ], "r6")} />
            );
          case "PromoSplitBand":
            return (
              <PromoSplitBand key={name + seed} eyebrow="Practice" title={T} body={V("ps", ["{T}, scoped for durable outcomes.", "A clear scope for {T}, agreed before work begins.", "Outcomes that last on {T}.", "{T}: scoped, staffed and followed through."])}
                primary={{ label: "Discuss", to: "/contact" }} secondary={{ label: "Services", to: "/services" }} tone="secondary" />
            );
          case "MediaTitleGrid":
            return (
              <MediaTitleGrid key={name + seed} eyebrow={`Related · ${T}`} title="From the firm" items={rt([
                { category: "Search", title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "S", href: { label: "Open", to: "/capabilities/executive-search" } },
                { category: "HR", title: "HR solutions", image: "/images/photos/strategy-session.jpg", alt: "H", href: { label: "Open", to: "/hr-solutions" } },
                { category: "Sectors", title: "Sectors", image: "/images/photos/civic-building.jpg", alt: "Sec", href: { label: "Open", to: "/sectors" } },
              ], "r7")} />
            );
          case "ImpactStatCards":
            return (
              <ImpactStatCards key={name + seed} items={rt([
                { value: "48h", label: "Response", image: "/images/photos/strategy-session.jpg", alt: "R" },
                { value: "12mo", label: "Guarantee", image: "/images/photos/exec-team-meeting.jpg", alt: "G" },
                { value: "1", label: "Named lead", image: "/images/photos/workshop-wall.jpg", alt: "L" },
              ], "r8")} />
            );
          case "PortraitCardGrid":
            return (
              <PortraitCardGrid key={name + seed} items={rt([
                { category: T, title: "Executive search", image: "/images/photos/exec-team-meeting.jpg", alt: "S", href: { label: "Open", to: "/capabilities/executive-search" } },
                { category: T, title: "HR advisory", image: "/images/photos/strategy-session.jpg", alt: "H", href: { label: "Open", to: "/hr-solutions" } },
                { category: T, title: "Real estate", image: "/images/photos/re-team-sofa.jpg", alt: "RE", href: { label: "Open", to: "/real-estate" } },
              ], "r9")} />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
