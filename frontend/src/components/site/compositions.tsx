import { capVoice, getRoleVoice } from "@/lib/page-voice";
import type { Capability } from "@/lib/capabilities";
import { capabilities } from "@/lib/capabilities";
import type { RePillar } from "@/lib/real-estate";
import { rePillars } from "@/lib/real-estate";
import type { DomesticRole } from "@/lib/domestic-types";
import { domesticRoles } from "@/lib/domestic-roles";
import { getDomesticVisual } from "@/lib/page-visuals";
import { photos } from "@/lib/photos";
import { studio } from "@/lib/studio";
import {
  CapabilityInstitutional,
  ReInstitutional,
  DomesticInstitutional,
  StandaloneDepth,
} from "./depth";
import {
  InsightStrip,
  NotchedFeature,
  PracticeTrio,
  LinkSplit,
  FacesSplit,
  BriefPanel,
  CinemaBanner,
  MazeFeature,
  DualImpact,
  LocationEditorial,
  InterviewNote,
  FramedBanner,
  OpsStrip,
  MarketOutlook,
  ImageQuad,
  NumberedFindings,
  QuoteRule,
  hashKey,
  type Nav,
} from "./atelier";
import {
  PrincipleStack,
  HeatPanel,
  ControlSpine,
  OpenTable,
  MappingGrid,
  ArchitectureGrid,
  HopFlow,
  MethodTrack,
  FindingsLedger,
  LayerModel,
} from "./briefing";
import { getCapStrategy } from "@/lib/strategy-capabilities";

type Pic = { image: string; alt: string; caption?: string };

const talk: Nav = { to: "/contact", label: "Speak with a consultant" };

function pic(list: Pic[], i: number, fallback: Pic): Pic {
  return list[i] ?? list[0] ?? fallback;
}

function relatedCaps(cap: Capability): Capability[] {
  return cap.related
    .map((slug) => capabilities.find((c) => c.slug === slug))
    .filter((c): c is Capability => Boolean(c));
}

function capGallery(cap: Capability): Pic[] {
  const fallback: Pic = { image: cap.hero, alt: cap.heroAlt, caption: cap.nav };
  const items = [
    ...cap.gallery,
    { image: cap.split.image, alt: cap.split.imageAlt, caption: cap.split.eyebrow },
    { image: cap.band.image, alt: cap.band.alt, caption: cap.band.title },
    { image: cap.cta.image, alt: cap.heroAlt, caption: cap.cta.title },
  ];
  return items.length ? items : [fallback];
}

function capG(cap: Capability, i: number): Pic {
  return pic(capGallery(cap), i, { image: cap.hero, alt: cap.heroAlt });
}

function trioFrom(caps: Capability[]) {
  return caps.slice(0, 3).map((c) => ({
    image: c.hero,
    imageAlt: c.heroAlt,
    title: c.nav,
    body: c.tagline,
    to: "/capabilities/$slug",
    params: { slug: c.slug },
  }));
}

function stripFrom(caps: Capability[]) {
  return caps.slice(0, 4).map((c) => ({
    kind: c.pillar,
    title: c.nav,
    body: c.tagline,
    image: c.hero,
    imageAlt: c.heroAlt,
    to: "/capabilities/$slug",
    params: { slug: c.slug },
  }));
}

function linksFrom(caps: Capability[]): Nav[] {
  return caps.slice(0, 4).map((c) => ({
    to: "/capabilities/$slug",
    params: { slug: c.slug },
    label: c.nav,
  }));
}

function findingsFrom(cap: Capability) {
  return cap.offer.slice(0, 4).map((o) => ({ title: o.title, body: o.body }));
}

function statsFrom(cap: Capability) {
  return cap.stats.map((s) => ({ value: s.value, label: s.label }));
}

/**
 * Twelve unique editorial sequences. Hashed by slug so two capabilities that
 * share a layout number never receive the same visual rhythm.
 */
export function CapabilityAtelier({ cap }: { cap: Capability }) {
  return <CapabilityInstitutional cap={cap} />;
}

function CapabilityAtelierInner({ cap }: { cap: Capability }) {
  const seq = hashKey(cap.slug) % 12;
  const g = (i: number) => capG(cap, i);
  const rel = relatedCaps(cap);
  const first = rel[0];

  switch (seq) {
    case 0:
      return (
        <>
          <NotchedFeature
            kicker={`${cap.pillar} · Feature`}
            title={cap.split.title}
            body={cap.split.body}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={talk}
          />
          <NumberedFindings
            title="What this mandate actually consists of."
            items={findingsFrom(cap)}
          />
          <PracticeTrio kicker="Related practices" items={trioFrom(rel)} />
        </>
      );
    case 1:
      return (
        <>
          <MarketOutlook
            title={`The market this ${cap.nav.toLowerCase()} work is built for.`}
            body={cap.overview[2] ?? cap.offer[1]?.body ?? cap.blurb}
            stats={statsFrom(cap)}
          />
          <FacesSplit
            title={cap.band.title}
            body={cap.band.body}
            image={g(1).image}
            imageAlt={g(1).alt}
            cta={{ to: cap.pillarHref, label: "View the division" }}
          />
          <InsightStrip
            eyebrow="Continue in this practice"
            title="Adjacent work we are often briefed on next."
            items={stripFrom(rel)}
            more={{ to: cap.pillarHref, label: "All capabilities" }}
          />
        </>
      );
    case 2:
      return (
        <>
          <CinemaBanner
            image={g(0).image}
            imageAlt={g(0).alt}
            title={cap.band.title}
            body={cap.band.body}
            cta={talk}
          />
          <OpsStrip
            title={`How ${cap.nav.toLowerCase()} is specified.`}
            items={cap.offer.slice(0, 3).map((o, i) => ({
              image: g(i).image,
              imageAlt: g(i).alt,
              label: o.title,
            }))}
          />
          {first ? (
            <BriefPanel
              kicker="Briefing"
              title={`H-Hunters on ${cap.nav.toLowerCase()}.`}
              body={cap.overview[1] ?? cap.offer[0]?.body ?? cap.tagline}
              links={linksFrom(rel)}
              panelTitle={first.nav}
              panelImage={first.hero}
              panelAlt={first.heroAlt}
            />
          ) : null}
        </>
      );
    case 3:
      return (
        <>
          <MazeFeature
            image={g(2).image}
            imageAlt={g(2).alt}
            title={cap.split.title}
            body={cap.split.body}
            cta={talk}
          />
          <ImageQuad
            kicker="In the field"
            title="The rooms this work is actually judged in."
            images={[g(0), g(1), g(2), g(3)]}
          />
          <LocationEditorial
            kicker={cap.pillar}
            title={cap.cta.title}
            body={cap.cta.body}
            image={g(1).image}
            imageAlt={g(1).alt}
            cta={talk}
          />
        </>
      );
    case 4:
      return (
        <>
          <FramedBanner
            title={cap.nav}
            body={cap.overview[1] ?? cap.offer[0]?.body ?? cap.tagline}
            image={g(0).image}
            imageAlt={g(0).alt}
            overlay={cap.nav}
            cta={talk}
          />
          <InterviewNote
            title="How the first conversation should go."
            body={cap.split.body}
            image={g(1).image}
            imageAlt={g(1).alt}
            cta={{ to: "/contact", label: "Learn about our process" }}
          />
          <DualImpact
            kicker="Client impact"
            items={[
              {
                image: g(2).image,
                imageAlt: g(2).alt,
                title: cap.band.title,
                body: cap.band.body,
                cta: talk,
              },
              {
                image: first?.hero ?? g(3).image,
                imageAlt: first?.heroAlt ?? g(3).alt,
                title: first?.nav ?? cap.offer[0]?.title ?? cap.nav,
                body: first?.tagline ?? cap.offer[0]?.body ?? cap.blurb,
                cta: first
                  ? { to: "/capabilities/$slug", params: { slug: first.slug }, label: "Read the brief" }
                  : talk,
              },
            ]}
          />
        </>
      );
    case 5:
      return (
        <>
          <DualImpact
            kicker="In practice"
            items={[
              {
                image: g(0).image,
                imageAlt: g(0).alt,
                title: cap.split.title,
                body: cap.split.body,
              },
              {
                image: g(1).image,
                imageAlt: g(1).alt,
                title: cap.band.title,
                body: cap.band.body,
                cta: talk,
              },
            ]}
          />
          <NumberedFindings
            kicker="How we help"
            title="A structured view of the work."
            items={findingsFrom(cap)}
          />
          <LinkSplit
            image={g(2).image}
            imageAlt={g(2).alt}
            title="Continue across the practice."
            body={cap.overview[2] ?? cap.offer[1]?.body ?? cap.blurb}
            links={linksFrom(rel)}
          />
        </>
      );
    case 6:
      return (
        <>
          <InterviewNote
            title={cap.split.title}
            body={cap.split.body}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={talk}
          />
          <MarketOutlook title={cap.band.title} body={cap.band.body} stats={statsFrom(cap)} />
          <PracticeTrio kicker="Adjacent mandates" items={trioFrom(rel)} />
        </>
      );
    case 7:
      return (
        <>
          <LocationEditorial
            kicker={`${cap.pillar} · Outlook`}
            title={cap.cta.title}
            body={cap.cta.body}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={talk}
          />
          <QuoteRule text={cap.quote.text} attrib={cap.quote.attrib} />
          <InsightStrip
            eyebrow="Related insights"
            items={stripFrom(rel)}
            more={{ to: cap.pillarHref, label: "More insights" }}
          />
        </>
      );
    case 8:
      return (
        <>
          <OpsStrip
            title={`The ${cap.nav.toLowerCase()} system.`}
            items={cap.offer.slice(0, 3).map((o, i) => ({
              image: g(i + 1).image,
              imageAlt: g(i + 1).alt,
              label: o.title,
              to: "/contact",
            }))}
          />
          <FacesSplit
            flip
            title={cap.band.title}
            body={cap.band.body}
            image={g(0).image}
            imageAlt={g(0).alt}
          />
          <CinemaBanner
            image={g(2).image}
            imageAlt={g(2).alt}
            title={cap.cta.title}
            body={cap.cta.body}
            cta={talk}
          />
        </>
      );
    case 9:
      return (
        <>
          <BriefPanel
            kicker="Practice note"
            title={cap.nav}
            body={cap.overview[2] ?? cap.offer[1]?.body ?? cap.blurb}
            links={linksFrom(rel)}
            panelTitle={cap.nav}
            panelImage={g(0).image}
            panelAlt={g(0).alt}
          />
          <ImageQuad kicker="Working context" images={[g(1), g(2), g(3), g(0)]} />
          <MazeFeature
            image={g(1).image}
            imageAlt={g(1).alt}
            title={cap.split.title}
            body={cap.split.body}
            cta={talk}
          />
        </>
      );
    case 10:
      return (
        <>
          <FacesSplit
            title={cap.split.title}
            body={cap.split.body}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={{ to: "/contact", label: "Read the brief" }}
          />
          <NumberedFindings
            title="Key findings from comparable mandates."
            items={findingsFrom(cap)}
          />
          <FramedBanner
            title={cap.nav}
            body={cap.overview[1] ?? cap.offer[0]?.body ?? cap.tagline}
            image={g(2).image}
            imageAlt={g(2).alt}
            overlay={cap.pillar}
            cta={talk}
          />
        </>
      );
    default:
      return (
        <>
          <LinkSplit
            flip
            image={g(0).image}
            imageAlt={g(0).alt}
            title={cap.split.title}
            body={cap.split.body}
            links={linksFrom(rel)}
          />
          <QuoteRule text={cap.quote.text} attrib={cap.quote.attrib} />
          <DualImpact
            kicker="Related work"
            items={[
              {
                image: rel[0]?.hero ?? g(1).image,
                imageAlt: rel[0]?.heroAlt ?? g(1).alt,
                title: rel[0]?.nav ?? cap.offer[0]?.title ?? cap.nav,
                body: rel[0]?.tagline ?? cap.blurb,
                cta: rel[0]
                  ? {
                      to: "/capabilities/$slug",
                      params: { slug: rel[0].slug },
                      label: "Read the brief",
                    }
                  : talk,
              },
              {
                image: rel[1]?.hero ?? g(2).image,
                imageAlt: rel[1]?.heroAlt ?? g(2).alt,
                title: rel[1]?.nav ?? cap.offer[1]?.title ?? cap.cta.title,
                body: rel[1]?.tagline ?? cap.cta.body,
                cta: rel[1]
                  ? {
                      to: "/capabilities/$slug",
                      params: { slug: rel[1].slug },
                      label: "Read the brief",
                    }
                  : talk,
              },
            ]}
          />
        </>
      );
  }
}

/** Unique early / mid / late extras — information architecture, not photo cards. */
export function CapabilitySlot({ cap, slot }: { cap: Capability; slot: "early" | "mid" | "late" }) {
  const s = getCapStrategy(cap);
  const rel = relatedCaps(cap);
  const findings = s.findings.map((f) => ({ title: f.label, body: f.body }));
  const heat = cap.offer.slice(0, 5).map((o, i) => ({
    label: o.title,
    level: (i < 2 ? "high" : i < 4 ? "mid" : "low") as "high" | "mid" | "low",
  }));
  const im = (n: number) => ({ image: capG(cap, n).image, imageAlt: capG(cap, n).alt });
  const spine = s.journey.map((j, i) => ({
    title: j.title,
    body: j.body,
    tag: ["Brief", "Evidence", "Decision", "Hold"][i] ?? "Hold",
  }));

  if (slot === "early") {
    switch (cap.layout) {
      case 1:
        return (
          <PrincipleStack
            {...im(0)}
            eyebrow={`${cap.pillar} · Perspective`}
            title={cap.band.title}
            items={findings.slice(0, 3)}
          />
        );
      case 2:
        return (
          <HeatPanel
            {...im(1)}
            eyebrow={`${cap.pillar} · Pressure`}
            title="Where this mandate usually concentrates."
            rows={heat}
          />
        );
      case 3:
        return (
          <ControlSpine
            {...im(2)}
            eyebrow={`${cap.pillar} · Control`}
            title={cap.split.title}
            items={spine}
          />
        );
      case 4:
        return (
          <LayerModel
            {...im(3)}
            eyebrow={`${cap.pillar} · Operating model`}
            title="How this practice sits inside the organisation."
            layers={s.model}
          />
        );
      case 5:
        return (
          <OpenTable
            {...im(1)}
            eyebrow={`${cap.pillar} · Specification`}
            title="What we validate before anyone is approached."
            columns={["Element", "What good looks like"]}
            rows={cap.offer.slice(0, 6).map((o) => [o.title, o.body])}
          />
        );
      case 6:
        return (
          <HopFlow
            {...im(2)}
            eyebrow={`${cap.pillar} · Sequence`}
            title="From first fact to a working system."
            hops={cap.process.slice(0, 4).map((p) => ({ title: p.title, body: p.body }))}
          />
        );
      case 7:
        return (
          <MethodTrack
            {...im(0)}
            eyebrow={`${cap.pillar} · How we work`}
            title={cap.band.title}
            steps={s.journey.slice(0, 4)}
          />
        );
      default:
        return (
          <FindingsLedger
            {...im(3)}
            eyebrow={`${cap.pillar} · Findings`}
            title="What we typically find before the work starts."
            items={findings}
          />
        );
    }
  }

  if (slot === "mid") {
    switch (cap.layout) {
      case 1:
        return (
          <MethodTrack
            {...im(0)}
            eyebrow="How we work"
            title="The sequence this mandate actually follows."
            steps={cap.process.slice(0, 4).map((p) => ({ title: p.title, body: p.body }))}
          />
        );
      case 2:
        return null;
      case 3:
        return (
          <MappingGrid
            images={capGallery(cap)}
            eyebrow="Market mapping"
            title={`How ${cap.nav.toLowerCase()} is sequenced.`}
            steps={cap.process.map((p) => ({ title: p.title, body: p.body }))}
          />
        );
      case 4:
        return (
          <FindingsLedger
            {...im(3)}
            eyebrow="Working context"
            title="What has to be true before it is announced."
            items={findings}
          />
        );
      case 5:
        return (
          <HeatPanel
            {...im(1)}
            eyebrow="In the field"
            title="Operational heat on this brief."
            rows={heat}
          />
        );
      case 6:
        return (
          <PrincipleStack
            {...im(0)}
            eyebrow="Practice note"
            title={cap.nav}
            items={findings.slice(0, 3)}
          />
        );
      case 7:
        return (
          <OpenTable
            {...im(1)}
            eyebrow="How we help"
            title={cap.split.title}
            columns={["Workstream", "What we actually do"]}
            rows={cap.offer.slice(0, 6).map((o) => [o.title, o.body])}
          />
        );
      default:
        return (
          <ControlSpine {...im(2)} eyebrow={cap.pillar} title={cap.quote.text} items={spine} />
        );
    }
  }

  switch (cap.layout) {
    case 1:
      return (
        <ArchitectureGrid
          {...im(2)}
          eyebrow="Related architecture"
          title={capVoice(cap.slug)?.next ?? `Continue from ${cap.nav}.`}
          items={rel.slice(0, 9).map((c) => ({ title: c.nav, body: c.tagline }))}
        />
      );
    case 2:
      return (
        <HopFlow
          {...im(2)}
          eyebrow="Adjacent work"
          title="What we are often briefed on next."
          hops={rel.slice(0, 4).map((c) => ({ title: c.nav, body: c.tagline }))}
        />
      );
    case 3:
      return (
        <LayerModel
          {...im(3)}
          eyebrow="Briefing"
          title={`Continue with ${rel[0]?.nav.toLowerCase() ?? cap.nav.toLowerCase()}.`}
          layers={s.model}
        />
      );
    case 4:
      return (
        <MethodTrack
          {...im(0)}
          eyebrow="Strategic outlook"
          title={cap.cta.title}
          steps={s.journey.slice(0, 4)}
        />
      );
    case 5:
      return (
        <MappingGrid
          images={capGallery(cap)}
          eyebrow={cap.pillar}
          title={cap.cta.title}
          body={cap.cta.body}
          steps={cap.process.map((p) => ({ title: p.title, body: p.body }))}
        />
      );
    case 6:
      return (
        <FindingsLedger {...im(3)} eyebrow="Related work" title={cap.cta.title} items={findings} />
      );
    case 7:
      return (
        <ArchitectureGrid
          {...im(2)}
          eyebrow="Related work"
          title="Disciplines this brief neighbours."
          items={rel.slice(0, 9).map((c) => ({ title: c.nav, body: c.tagline }))}
        />
      );
    default:
      return (
        <HeatPanel
          {...im(1)}
          eyebrow="Continue"
          title="Where this brief still concentrates after the work is live."
          rows={heat}
        />
      );
  }
}

function firstRelated(rel: Capability[], fallback: Pic, kicker: string) {
  const first = rel[0];
  if (!first) {
    return (
      <InterviewNote
        title="The next conversation."
        body="A named partner will tell you whether the brief is one we should take."
        image={fallback.image}
        imageAlt={fallback.alt}
        cta={talk}
      />
    );
  }
  return (
    <BriefPanel
      kicker={kicker}
      title={`Continue with ${first.nav.toLowerCase()}.`}
      body={first.tagline}
      links={linksFrom(rel)}
      panelTitle={first.nav}
      panelImage={first.hero}
      panelAlt={first.heroAlt}
    />
  );
}

/** Evidence photography — a different composition per layout, never the same mosaic. */
export function CapabilityEvidence({ cap, mosaic }: { cap: Capability; mosaic: Pic[] }) {
  const g = (i: number) => pic(mosaic, i, capG(cap, i));
  switch (cap.layout) {
    case 1:
      return (
        <ImageQuad
          kicker="Evidence, not activity"
          title={capVoice(cap.slug)?.field ?? `${cap.nav} in the field.`}
          images={[g(0), g(1), g(2), g(3)]}
        />
      );
    case 2:
      return (
        <DualImpact
          kicker="Evidence in the field"
          items={[
            {
              image: g(0).image,
              imageAlt: g(0).alt,
              title: g(0).caption ?? cap.nav,
              body: cap.band.body,
            },
            {
              image: g(1).image,
              imageAlt: g(1).alt,
              title: g(1).caption ?? cap.split.title,
              body: cap.split.body,
            },
          ]}
        />
      );
    case 3:
      return (
        <NotchedFeature
          kicker="Evidence, not activity"
          title={capVoice(cap.slug)?.field ?? `${cap.nav} in the field.`}
          body={cap.band.body}
          image={g(0).image}
          imageAlt={g(0).alt}
        />
      );
    case 4:
      return (
        <CinemaBanner
          image={g(0).image}
          imageAlt={g(0).alt}
          title={capVoice(cap.slug)?.field ?? `${cap.nav} in the field.`}
          body={cap.band.body}
        />
      );
    case 5:
      return (
        <OpsStrip
          title={capVoice(cap.slug)?.field ?? `${cap.nav} in the field.`}
          items={[0, 1, 2].map((i) => ({
            image: g(i).image,
            imageAlt: g(i).alt,
            label: g(i).caption ?? cap.offer[i]?.title ?? cap.nav,
          }))}
        />
      );
    case 6:
      return (
        <FacesSplit
          title={capVoice(cap.slug)?.field ?? `${cap.nav} in the field.`}
          body={cap.band.body}
          image={g(0).image}
          imageAlt={g(0).alt}
        />
      );
    case 7:
      return (
        <MazeFeature
          image={g(0).image}
          imageAlt={g(0).alt}
          title={capVoice(cap.slug)?.field ?? `${cap.nav} in the field.`}
          body={cap.band.body}
        />
      );
    default:
      return (
        <LocationEditorial
          kicker="Evidence, not activity"
          title={capVoice(cap.slug)?.field ?? `${cap.nav} in the field.`}
          body={cap.band.body}
          image={g(0).image}
          imageAlt={g(0).alt}
        />
      );
  }
}

export function CapabilityRelated({ cap, related }: { cap: Capability; related: Capability[] }) {
  const lead = related[0];
  if (!lead) return null;
  switch (cap.layout) {
    case 1:
      return <PracticeTrio kicker="Related capabilities" items={trioFrom(related)} />;
    case 2:
      return (
        <InsightStrip
          eyebrow="Related capabilities"
          title={capVoice(cap.slug)?.next ?? `Continue from ${cap.nav}.`}
          items={stripFrom(related)}
          more={{ to: cap.pillarHref, label: "View the division" }}
        />
      );
    case 3:
      return (
        <LinkSplit
          image={lead.hero}
          imageAlt={lead.heroAlt}
          title="Related capabilities"
          body={lead.blurb}
          links={linksFrom(related)}
        />
      );
    case 4:
      return (
        <BriefPanel
          kicker="Related"
          title={capVoice(cap.slug)?.next ?? `Continue from ${cap.nav}.`}
          body={lead.blurb}
          links={linksFrom(related)}
          panelTitle={lead.nav}
          panelImage={lead.hero}
          panelAlt={lead.heroAlt}
        />
      );
    case 5:
      return (
        <DualImpact
          kicker="Related capabilities"
          items={related.slice(0, 2).map((r) => ({
            image: r.hero,
            imageAlt: r.heroAlt,
            title: r.nav,
            body: r.tagline,
            cta: { to: "/capabilities/$slug", params: { slug: r.slug }, label: "Read the brief" },
          }))}
        />
      );
    case 6:
      return (
        <FacesSplit
          title={lead.nav}
          body={lead.tagline}
          image={lead.hero}
          imageAlt={lead.heroAlt}
          cta={{ to: "/capabilities/$slug", params: { slug: lead.slug }, label: "Read the brief" }}
        />
      );
    case 7:
      return (
        <OpsStrip
          title="Related capabilities"
          items={related.slice(0, 3).map((r) => ({
            image: r.hero,
            imageAlt: r.heroAlt,
            label: r.nav,
            to: "/capabilities/$slug",
            params: { slug: r.slug },
          }))}
        />
      );
    default:
      return (
        <LocationEditorial
          kicker="Related"
          title={lead.nav}
          body={lead.tagline}
          image={lead.hero}
          imageAlt={lead.heroAlt}
          cta={{ to: cap.pillarHref, label: "View the division" }}
        />
      );
  }
}

function reG(p: RePillar, i: number): Pic {
  return pic(p.gallery, i, { image: p.hero, alt: p.heroAlt });
}

function reOthers(p: RePillar) {
  return rePillars.filter((x) => x.slug !== p.slug);
}

function reStrip(p: RePillar) {
  return reOthers(p)
    .slice(0, 4)
    .map((o) => ({
      kind: o.eyebrow,
      title: o.nav,
      body: o.tagline,
      image: o.hero,
      imageAlt: o.heroAlt,
      to: "/real-estate/$slug",
      params: { slug: o.slug },
    }));
}

function reTrio(p: RePillar) {
  return reOthers(p)
    .slice(0, 3)
    .map((o) => ({
      image: o.hero,
      imageAlt: o.heroAlt,
      title: o.nav,
      body: o.tagline,
      to: "/real-estate/$slug",
      params: { slug: o.slug },
    }));
}

function reLinks(p: RePillar): Nav[] {
  return reOthers(p)
    .slice(0, 4)
    .map((o) => ({ to: "/real-estate/$slug", params: { slug: o.slug }, label: o.nav }));
}

/** Unique visual close for each real-estate pillar, keyed by layout + slug. */
export function ReAtelier({ p }: { p: RePillar }) {
  return <ReInstitutional p={p} />;
}

function ReAtelierInner({ p }: { p: RePillar }) {
  const seq = (p.layout + hashKey(p.slug)) % 8;
  const g = (i: number) => reG(p, i);
  const others = reOthers(p);
  const first = others[0];

  switch (seq) {
    case 0:
      return (
        <>
          <NotchedFeature
            kicker={`Real Estate · ${p.eyebrow}`}
            title={p.tagline}
            body={p.blurb}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={talk}
          />
          <InsightStrip
            eyebrow="Connected practices"
            title="Continue across the real estate practice."
            items={reStrip(p)}
            more={{ to: "/real-estate", label: "All real estate solutions" }}
          />
        </>
      );
    case 1:
      return (
        <>
          <MazeFeature
            image={g(0).image}
            imageAlt={g(0).alt}
            title={p.tagline}
            body={p.overview[0] ?? p.blurb}
            cta={{ to: "/contact", label: "Request a consultation" }}
          />
          <PracticeTrio kicker="Connected practices" items={reTrio(p)} />
        </>
      );
    case 2:
      return (
        <>
          <CinemaBanner
            image={g(1).image}
            imageAlt={g(1).alt}
            title={p.title}
            body={p.tagline}
            cta={talk}
          />
          <LocationEditorial
            kicker="Our locations"
            title="H-Hunters in the property market."
            body={p.blurb}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={{ to: "/real-estate", label: "Read the brief" }}
          />
        </>
      );
    case 3:
      return (
        <>
          <FramedBanner
            title={p.nav}
            body={p.tagline}
            image={g(0).image}
            imageAlt={g(0).alt}
            overlay={p.eyebrow}
            cta={talk}
          />
          <DualImpact
            kicker="Client impact"
            items={[
              {
                image: g(1).image,
                imageAlt: g(1).alt,
                title: p.services[0]?.name ?? p.nav,
                body: p.services[0]?.body ?? p.blurb,
              },
              {
                image: first?.hero ?? g(2).image,
                imageAlt: first?.heroAlt ?? g(2).alt,
                title: first?.nav ?? p.services[1]?.name ?? p.nav,
                body: first?.tagline ?? p.blurb,
                cta: first
                  ? { to: "/real-estate/$slug", params: { slug: first.slug }, label: "Read the brief" }
                  : talk,
              },
            ]}
          />
        </>
      );
    case 4:
      return (
        <>
          <InterviewNote
            title={p.tagline}
            body={p.overview[0] ?? p.blurb}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={{ to: "/contact", label: "Learn about our process" }}
          />
          <LinkSplit
            image={g(1).image}
            imageAlt={g(1).alt}
            title="Connected practices"
            body={p.blurb}
            links={reLinks(p)}
          />
        </>
      );
    case 5:
      return (
        <>
          <MarketOutlook
            kicker={`Real Estate · ${p.eyebrow}`}
            title={`Indicators this ${p.nav.toLowerCase()} practice is built to move.`}
            body={p.tagline}
            stats={p.stats}
          />
          <FacesSplit
            title={p.services[0]?.name ?? p.nav}
            body={p.services[0]?.body ?? p.blurb}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={talk}
          />
          <InsightStrip items={reStrip(p)} more={{ to: "/real-estate", label: "More insights" }} />
        </>
      );
    case 6:
      return (
        <>
          <OpsStrip
            title="Our operations services"
            items={p.services.slice(0, 3).map((s, i) => ({
              image: g(i).image,
              imageAlt: g(i).alt,
              label: s.name,
            }))}
          />
          <BriefPanel
            kicker="Practice note"
            title={p.title}
            body={p.blurb}
            links={reLinks(p)}
            panelTitle={p.nav}
            panelImage={g(2).image}
            panelAlt={g(2).alt}
          />
        </>
      );
    default:
      return (
        <>
          <ImageQuad
            kicker="Market context"
            title={`The visual language of ${p.nav.toLowerCase()}.`}
            images={[g(0), g(1), g(2), g(3)]}
          />
          <LinkSplit
            flip
            image={first?.hero ?? g(0).image}
            imageAlt={first?.heroAlt ?? g(0).alt}
            title="Continue across the practice."
            body={p.tagline}
            links={reLinks(p)}
          />
        </>
      );
  }
}

function vis(role: DomesticRole) {
  return getDomesticVisual(role);
}

function domG(role: DomesticRole, i: number): Pic {
  const v = vis(role);
  const list: Pic[] = [
    { image: v.hero, alt: v.heroAlt },
    { image: v.secondary, alt: v.secondaryAlt },
    ...v.gallery,
  ];
  return pic(list, i, { image: role.heroImage, alt: role.title });
}

function domOthers(role: DomesticRole) {
  return domesticRoles.filter((r) => r.slug !== role.slug);
}

function domTrio(role: DomesticRole) {
  return domOthers(role)
    .slice(0, 3)
    .map((r) => {
      const v = vis(r);
      return {
        image: v.hero,
        imageAlt: v.heroAlt,
        title: r.title,
        body: r.tagline,
        to: "/domestic-staffing/$slug",
        params: { slug: r.slug },
      };
    });
}

function domStrip(role: DomesticRole) {
  return domOthers(role)
    .slice(0, 4)
    .map((r) => {
      const v = vis(r);
      return {
        kind: r.category,
        title: r.title,
        body: r.tagline,
        image: v.hero,
        imageAlt: v.heroAlt,
        to: "/domestic-staffing/$slug",
        params: { slug: r.slug },
      };
    });
}

export function DomesticAtelier({ role, visualKind }: { role: DomesticRole; visualKind: string }) {
  return <DomesticInstitutional role={role} />;
}

function DomesticAtelierInner({ role, visualKind }: { role: DomesticRole; visualKind: string }) {
  const g = (i: number) => domG(role, i);
  const others = domOthers(role);
  const first = others[0];
  const seq = (hashKey(role.slug) + visualKind.length) % 8;

  switch (seq) {
    case 0:
      return (
        <>
          <InterviewNote
            title={getRoleVoice(role.slug)?.judged ?? `How the ${role.title.toLowerCase()} seat is judged.`}
            body={role.whyTrust}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={{ to: "/contact", label: "Learn about our process" }}
          />
          <InsightStrip
            eyebrow="Related roles"
            title="Other household seats we recruit."
            items={domStrip(role)}
            more={{ to: "/domestic-staffing", label: "All domestic roles" }}
          />
        </>
      );
    case 1:
      return (
        <>
          <FacesSplit
            title={`${role.title} recruitment`}
            body={role.tagline}
            image={g(1).image}
            imageAlt={g(1).alt}
            cta={talk}
          />
          <PracticeTrio kicker="Related household roles" items={domTrio(role)} />
        </>
      );
    case 2:
      return (
        <>
          <LocationEditorial
            kicker={role.category}
            title={`H-Hunters · ${role.title}`}
            body={role.overview[0] ?? role.tagline}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={{ to: "/contact", label: `Request a ${role.title.toLowerCase()}` }}
          />
          <LinkSplit
            image={g(1).image}
            imageAlt={g(1).alt}
            title="Other household roles"
            body="Private residences staffed with institutional method — referenced, not forwarded."
            links={others.slice(0, 4).map((r) => ({
              to: "/domestic-staffing/$slug",
              params: { slug: r.slug },
              label: r.title,
            }))}
          />
        </>
      );
    case 3:
      return (
        <>
          <MazeFeature
            image={g(0).image}
            imageAlt={g(0).alt}
            title={role.tagline}
            body={role.whyTrust}
            cta={talk}
          />
          <DualImpact
            kicker="In the residence"
            items={[
              { image: g(1).image, imageAlt: g(1).alt, title: role.title, body: role.tagline },
              {
                image: first ? vis(first).hero : g(2).image,
                imageAlt: first ? vis(first).heroAlt : g(2).alt,
                title: first?.title ?? role.title,
                body: first?.tagline ?? role.overview[0] ?? role.tagline,
                cta: first
                  ? {
                      to: "/domestic-staffing/$slug",
                      params: { slug: first.slug },
                      label: "Read the brief",
                    }
                  : talk,
              },
            ]}
          />
        </>
      );
    case 4:
      return (
        <>
          <NotchedFeature
            kicker={role.category}
            title={role.tagline}
            body={role.overview[0] ?? role.whyTrust}
            image={g(0).image}
            imageAlt={g(0).alt}
            cta={talk}
          />
          <OpsStrip
            title="Related household roles"
            items={others.slice(0, 3).map((r) => {
              const v = vis(r);
              return {
                image: v.hero,
                imageAlt: v.heroAlt,
                label: r.title,
                to: "/domestic-staffing/$slug",
                params: { slug: r.slug },
              };
            })}
          />
        </>
      );
    case 5:
      return (
        <>
          <CinemaBanner
            image={g(0).image}
            imageAlt={g(0).alt}
            title={`${role.title} recruitment`}
            body={role.tagline}
            cta={talk}
          />
          <BriefPanel
            kicker="Private household"
            title={`H-Hunters on the ${role.title.toLowerCase()}.`}
            body={role.whyTrust}
            links={others.slice(0, 4).map((r) => ({
              to: "/domestic-staffing/$slug",
              params: { slug: r.slug },
              label: r.title,
            }))}
            panelTitle={role.title}
            panelImage={g(1).image}
            panelAlt={g(1).alt}
          />
        </>
      );
    case 6:
      return (
        <>
          <FramedBanner
            title={role.title}
            body={role.tagline}
            image={g(0).image}
            imageAlt={g(0).alt}
            overlay={role.category}
            cta={talk}
          />
          <ImageQuad kicker="Visual language of the role" images={[g(0), g(1), g(2), g(3)]} />
        </>
      );
    default:
      return (
        <>
          <QuoteRule text={role.tagline} attrib={`H-Hunters · ${role.title}`} />
          <InsightStrip
            eyebrow="Related roles"
            items={domStrip(role)}
            more={{ to: "/domestic-staffing", label: "All domestic roles" }}
          />
        </>
      );
  }
}

export type StandalonePage =
  | "home"
  | "about"
  | "services"
  | "consultancy"
  | "hospitality"
  | "employers"
  | "jobs"
  | "management"
  | "people"
  | "brand"
  | "digital"
  | "training"
  | "real-estate"
  | "domestic"
  | "solutions"
  | "contact";

/** Unique closing compositions for every standalone page. */
export function StandaloneAtelier({ page }: { page: StandalonePage }) {
  return <StandaloneDepth page={page} />;
}

function StandaloneClose({ page }: { page: StandalonePage }) {
  switch (page) {
    case "home":
      return (
        <>
          <PracticeTrio
            kicker="Featured practices"
            items={[
              {
                image: photos.recHiringPanel,
                imageAlt: "Recruitment interview in session",
                title: "Recruitment",
                body: "Permanent, contract, volume and international hiring — verified against track record, not forwarded from a database.",
                to: "/services",
              },
              {
                image: photos.strategySession,
                imageAlt: "Consultancy working session",
                title: "Consultancy",
                body: "People systems a board can fund — structure, compliance, brand and capability, with an owner and a date.",
                to: "/consultancy",
              },
              {
                image: photos.reLuxuryVillaPool,
                imageAlt: "Residential towers on the water",
                title: "Real Estate",
                body: "The business behind the listing: talent, floor, occupancy and launch — recruited and advised as one system.",
                to: "/real-estate",
              },
            ]}
          />
          <LinkSplit
            image={photos.execConversation}
            imageAlt="Confidential client conversation"
            title="Our social responsibility is operational, not decorative."
            body="A recommendation someone will still defend in twelve months. Models help. Someone still has to put a name on the table."
            links={[
              { to: "/about", label: "Overview" },
              { to: "/services", label: "Recruitment" },
              { to: "/consultancy", label: "Consultancy" },
              { to: "/domestic-staffing", label: "Private households" },
            ]}
          />
        </>
      );
    case "about":
      return (
        <>
          <FacesSplit
            title="Faces of the work ›"
            body="The firm is judged in rooms, under time pressure, by people who will still have to live with the appointment. Process protects that judgement. It does not replace it."
            image={photos.roundTable}
            imageAlt="Partners in a working conversation"
            cta={{ to: "/contact", label: "Start a conversation" }}
          />
          <InterviewNote
            title="Getting ready for the first meeting."
            body="Bring the role, the cost of being wrong, and who can close. We will tell you the model — and whether we should decline."
            image={photos.reviewMeeting}
            imageAlt="Intake conversation at the table"
            cta={{ to: "/employers", label: "Learn about our process" }}
          />
          <LocationEditorial
            kicker="Our locations"
            title="H-Hunters, headquartered in Dubai."
            body="An international professional-services firm across recruitment, consultancy, real estate and private household staffing — from Dubai to the world."
            image={photos.heroSkyline}
            imageAlt="Dubai skyline at dusk"
            cta={{ to: "/contact", label: "Read the brief" }}
          />
        </>
      );
    case "services":
      return (
        <>
          <InsightStrip
            eyebrow="Search models"
            title="How a serious recruitment house actually works."
            items={[
              {
                kind: "Retained",
                title: "Executive search",
                body: "One partner, a mapped market, a shortlist that is an argument.",
                image: photos.recInterviewLight,
                imageAlt: "Retained search interview",
                to: "/capabilities/executive-search",
              },
              {
                kind: "Permanent",
                title: "Professional hiring",
                body: "Specified seats, referenced people, landing through day 100.",
                image: photos.recHiringPanel,
                imageAlt: "Permanent recruitment conversation",
                to: "/capabilities/permanent-recruitment",
              },
              {
                kind: "Contract",
                title: "Interim capacity",
                body: "Named professionals for a defined window — not a bench of CVs.",
                image: photos.recInterviewTwo,
                imageAlt: "Contract briefing",
                to: "/capabilities/contract-staffing",
              },
              {
                kind: "Volume",
                title: "Scale without theatre",
                body: "A system that can hire in tens without treating people as inventory.",
                image: photos.recPanelInterview,
                imageAlt: "Assessment panel",
                to: "/capabilities/volume-hiring",
              },
            ]}
            more={{ to: "/employers", label: "Brief a vacancy" }}
          />
          <FramedBanner
            title="Search & selection"
            body="Every model is a different craft. We choose the one the brief can survive — or we decline."
            image={photos.recQuietOffice}
            imageAlt="Quiet office used for confidential search"
            overlay="Recruitment"
            cta={{ to: "/contact", label: "Read the brief" }}
          />
        </>
      );
    case "consultancy":
      return (
        <>
          <BriefPanel
            kicker="Practice"
            title="H-Hunters on people systems."
            body="Advisory that hands over a working system — structure, compliance, brand and capability — with an owner and a date."
            links={[
              { to: "/capabilities/hr-strategy-advisory", label: "HR strategy" },
              { to: "/capabilities/organisational-design", label: "Organisational design" },
              { to: "/capabilities/employer-branding", label: "Employer branding" },
              { to: "/people-hr-technology", label: "People, HR & technology" },
            ]}
            panelTitle="Consultancy"
            panelImage={photos.strategyGlassBoard}
            panelAlt="Strategy work on glass"
          />
          <NumberedFindings
            title="What a people system has to make explicit."
            items={[
              {
                title: "The decision it is for",
                body: "If the board cannot name the decision, the work is a workshop, not a system.",
              },
              {
                title: "The owner after we leave",
                body: "A framework without an owner is a PDF. We name the seat that will run it.",
              },
              {
                title: "The date it must be usable",
                body: "Advisory that cannot survive a calendar is theatre.",
              },
              {
                title: "The cost of being wrong",
                body: "If nothing happens when the system fails, it was never a mandate.",
              },
            ]}
          />
          <DualImpact
            kicker="Client impact"
            items={[
              {
                image: photos.strategySession,
                imageAlt: "Advisory working session",
                title: "A people plan the CFO can price",
                body: "Outcomes, owners, cost and a date — not a slogan about culture.",
                cta: { to: "/capabilities/hr-strategy-advisory", label: "Read the brief" },
              },
              {
                image: studio.orgWorkshop,
                imageAlt: "Organisation design workshop",
                title: "Structure that can actually hire",
                body: "Boxes on a chart are not an operating model. Reporting lines and decision rights are.",
                cta: { to: "/capabilities/organisational-design", label: "Read the brief" },
              },
            ]}
          />
        </>
      );
    case "hospitality":
      return (
        <>
          <CinemaBanner
            image={photos.restaurantInterior}
            imageAlt="Fine dining room before service"
            title="Hospitality leadership is judged on the floor, not the CV."
            body="Luxury hotels, F&B and clubs — we recruit the people who hold the standard when the critic is in the room and when they are not."
            cta={{ to: "/contact", label: "Discuss a hospitality brief" }}
          />
          <OpsStrip
            title="Where we place"
            items={[
              {
                image: photos.resortPool,
                imageAlt: "Resort pool terrace",
                label: "Hotels & resorts",
                to: "/contact",
              },
              {
                image: photos.fineDining,
                imageAlt: "Fine dining service",
                label: "Restaurants & F&B",
                to: "/contact",
              },
              {
                image: photos.banquetHall,
                imageAlt: "Banquet hall before an event",
                label: "Clubs & events",
                to: "/contact",
              },
            ]}
          />
          <MazeFeature
            image={photos.resortNight}
            imageAlt="Hotel at night"
            title="Navigating a hospitality hire."
            body="The brief is the Tuesday service, not the launch night. We search for people who already know that."
            cta={{ to: "/employers", label: "Brief a vacancy" }}
          />
        </>
      );
    case "employers":
      return (
        <>
          <InterviewNote
            title="Getting ready for your interview with us."
            body="Tell us the role, the cost of being wrong, and who can close. We will tell you the model — retained, permanent, volume, RPO or interim — and whether we should decline."
            image={photos.clientMeeting}
            imageAlt="Employer briefing"
            cta={{ to: "/contact", label: "Learn about our process" }}
          />
          <MarketOutlook
            kicker="For employers"
            title="What a serious brief has to contain."
            body="A committee that cannot decide will burn the only names that were ever going to move."
            stats={[
              { value: "Owner", label: "Who can close" },
              { value: "Date", label: "When it must land" },
              { value: "Cost", label: "Of a ninety-day miss" },
              { value: "Line", label: "What would make you walk away" },
            ]}
          />
        </>
      );
    case "jobs":
      return (
        <>
          <FacesSplit
            title="A candidate relationship, not a database."
            body="We would rather represent fewer people well than decorate a file. If we cannot see a market for you, we will say so."
            image={photos.candidateProfessional}
            imageAlt="Candidate in a confidential conversation"
            cta={{ to: "/contact", label: "Register confidentially" }}
          />
          <BriefPanel
            kicker="For candidates"
            title="What you can expect from us."
            body="The work before the logo. Feedback that is specific enough to use. A process you can trust with your current employer."
            links={[
              { to: "/services", label: "Search models" },
              { to: "/hospitality", label: "Hospitality" },
              { to: "/real-estate", label: "Real estate" },
              { to: "/contact", label: "Register" },
            ]}
            panelTitle="Candidates"
            panelImage={photos.recCandidateWalk}
            panelAlt="Candidate arriving"
          />
        </>
      );
    case "management":
      return (
        <>
          <FramedBanner
            title="Management consultancy"
            body="Operating questions a board can fund — not a slide that dies in the inbox."
            image={photos.consultancy}
            imageAlt="Management consultancy papers"
            overlay="Advisory"
            cta={{ to: "/consultancy", label: "Read the brief" }}
          />
          <DualImpact
            kicker="Client impact"
            items={[
              {
                image: photos.analytics,
                imageAlt: "Operating analysis",
                title: "A diagnosis the operator can use on Monday",
                body: "We write what is broken, who owns the fix, and the date it has to move.",
                cta: { to: "/contact", label: "Read the brief" },
              },
              {
                image: studio.orgFloor,
                imageAlt: "Organisation on the floor",
                title: "Implementation is the product",
                body: "A framework without a handover is a brochure. We stay until the system runs.",
                cta: { to: "/capabilities/organisational-design", label: "Read the brief" },
              },
            ]}
          />
          <InsightStrip
            eyebrow="Related practices"
            items={[
              {
                kind: "HR",
                title: "HR strategy",
                body: "A people plan the board can price.",
                image: photos.strategySession,
                imageAlt: "HR strategy session",
                to: "/capabilities/hr-strategy-advisory",
              },
              {
                kind: "Structure",
                title: "Organisational design",
                body: "Decision rights, not decoration.",
                image: studio.orgWorkshop,
                imageAlt: "Design workshop",
                to: "/capabilities/organisational-design",
              },
              {
                kind: "People",
                title: "Performance",
                body: "What good looks like, written down.",
                image: photos.reviewMeeting,
                imageAlt: "Performance conversation",
                to: "/capabilities/performance-management",
              },
              {
                kind: "Technology",
                title: "People, HR & technology",
                body: "Systems that operators will actually use.",
                image: photos.crm,
                imageAlt: "HR systems work",
                to: "/people-hr-technology",
              },
            ]}
            more={{ to: "/consultancy", label: "All consultancy" }}
          />
        </>
      );
    case "people":
      return (
        <>
          <OpsStrip
            title="People, HR and the systems underneath."
            items={[
              {
                image: photos.hrPaperwork,
                imageAlt: "HR operating papers",
                label: "HR operations",
                to: "/capabilities/hr-outsourcing",
              },
              {
                image: photos.crm,
                imageAlt: "People technology",
                label: "HR technology",
                to: "/contact",
              },
              {
                image: studio.assessCentre,
                imageAlt: "Assessment centre",
                label: "Assessment",
                to: "/capabilities/assessment-referencing",
              },
            ]}
          />
          <NotchedFeature
            kicker="Technology with an owner"
            title="A system is only real if someone runs it on Tuesday."
            body="We specify the operating problem first — payroll, WPS, onboarding, the employee file — then the platform. Tools without owners are expensive shelves."
            image={photos.screensTeam}
            imageAlt="Team working with people systems"
            cta={{ to: "/contact", label: "Discuss a systems brief" }}
          />
          <ImageQuad
            kicker="Working context"
            images={[
              { image: photos.documentsDesk, alt: "People files on a desk", caption: "The file" },
              { image: photos.hrPaperwork, alt: "HR paperwork", caption: "The process" },
              { image: studio.digitalCorridor, alt: "Digital workplace", caption: "The system" },
              { image: photos.smallTeamTalk, alt: "HR team conversation", caption: "The owners" },
            ]}
          />
        </>
      );
    case "brand":
      return (
        <>
          <MazeFeature
            image={photos.womanPresenting}
            imageAlt="Employer brand presentation"
            title="Navigating employer brand."
            body="A career site is not a brand. The brand is whether a candidate still believes you after the process."
            cta={{ to: "/capabilities/employer-branding", label: "Read the brief" }}
          />
          <FacesSplit
            flip
            title="The promise has to survive the interview."
            body="We write the offer the market will actually hear — then we make the process match it. Anything else is advertising."
            image={photos.handsTeam}
            imageAlt="Team working on brand materials"
            cta={{ to: "/contact", label: "Start a conversation" }}
          />
          <CinemaBanner
            image={photos.citySkylineNight}
            imageAlt="City at night"
            title="Employer brand that operators can keep."
            body="Position, proof and the interview the candidate actually sits. We do not separate them."
            cta={{ to: "/capabilities/employer-branding", label: "Read the brief" }}
          />
        </>
      );
    case "digital":
      return (
        <>
          <NotchedFeature
            kicker="Digital transformation"
            title="Technology is a people problem wearing a software invoice."
            body="We specify the operating change first — who decides, who runs, what stops — then the stack. Implementations fail in the handover, not the demo."
            image={photos.analytics}
            imageAlt="Digital operating analysis"
            cta={talk}
          />
          <MarketOutlook
            title="What a transformation brief must name."
            body="If the owner, the date and the process being replaced are not written down, this is a purchase, not a transformation."
            stats={[
              { value: "Owner", label: "Named after go-live" },
              { value: "Date", label: "When it must run" },
              { value: "Process", label: "What it replaces" },
              { value: "Decline", label: "When we walk away" },
            ]}
          />
          <PracticeTrio
            kicker="Related work"
            items={[
              {
                image: photos.crm,
                imageAlt: "People technology",
                title: "People, HR & technology",
                body: "Systems operators will actually use.",
                to: "/people-hr-technology",
              },
              {
                image: studio.orgWorkshop,
                imageAlt: "Operating design",
                title: "Organisational design",
                body: "Decision rights before the platform.",
                to: "/capabilities/organisational-design",
              },
              {
                image: photos.strategySession,
                imageAlt: "Advisory session",
                title: "Management consultancy",
                body: "Operating questions a board can fund.",
                to: "/management-consultancy",
              },
            ]}
          />
        </>
      );
    case "training":
      return (
        <>
          <InterviewNote
            title="Training that has to survive Monday morning."
            body="We design programmes around the work people actually do — interviews, briefings, floor standards — not a catalogue of modules."
            image={photos.coachingOneToOne}
            imageAlt="Coaching conversation"
            cta={{ to: "/capabilities/corporate-training", label: "Corporate training" }}
          />
          <OpsStrip
            title="How capability is built"
            items={[
              {
                image: photos.recCoachingChairs,
                imageAlt: "Coaching chairs",
                label: "Executive coaching",
                to: "/capabilities/executive-coaching",
              },
              {
                image: photos.womanPresenting,
                imageAlt: "Leadership session",
                label: "Leadership development",
                to: "/capabilities/leadership-development",
              },
              {
                image: studio.leadForum,
                imageAlt: "Leadership forum",
                label: "Corporate training",
                to: "/capabilities/corporate-training",
              },
            ]}
          />
          <DualImpact
            kicker="In the room"
            items={[
              {
                image: photos.execBoardroomSenior,
                imageAlt: "Leadership development session",
                title: "Leaders are judged in the rooms they already occupy",
                body: "We train against those rooms, not a generic curriculum.",
                cta: { to: "/capabilities/leadership-development", label: "Read the brief" },
              },
              {
                image: studio.assessCentre,
                imageAlt: "Assessment centre",
                title: "Assessment before the programme, not after the spend",
                body: "If we cannot name the gap, we will not decorate a calendar.",
                cta: { to: "/contact", label: "Discuss a programme" },
              },
            ]}
          />
        </>
      );
    case "real-estate":
      return (
        <>
          <LocationEditorial
            kicker="Our locations"
            title="H-Hunters in the property market."
            body="Talent, operations, sales and the asset — recruited and advised as one system across Dubai, Abu Dhabi and the wider GCC."
            image={photos.citySkylineNight}
            imageAlt="City towers at night"
            cta={{ to: "/contact", label: "Read the brief" }}
          />
          <InsightStrip
            eyebrow="Practices"
            title="Our insights on the property business."
            items={rePillars.slice(0, 4).map((o) => ({
              kind: o.eyebrow,
              title: o.nav,
              body: o.tagline,
              image: o.hero,
              imageAlt: o.heroAlt,
              to: "/real-estate/$slug",
              params: { slug: o.slug },
            }))}
            more={{ to: "/contact", label: "Speak with a consultant" }}
          />
          <MazeFeature
            image={photos.rePenthouseView}
            imageAlt="Penthouse view across the city"
            title="Navigating a property business."
            body="Listing rights, lead distribution and the desk are design problems. Agents are the throughput."
            cta={{ to: "/real-estate/$slug", params: { slug: "recruitment" }, label: "Read the brief" }}
          />
        </>
      );
    case "domestic":
      return (
        <>
          <FacesSplit
            title="Private households, recruited as a practice."
            body="Estate, culinary, childcare and care — referenced, discreet, and specified before anyone is approached."
            image={photos.chauffeurNightCar}
            imageAlt="Private household mobility"
            cta={{ to: "/contact", label: "Start a confidential search" }}
          />
          <PracticeTrio
            kicker="Featured roles"
            items={domesticRoles.slice(0, 3).map((r) => {
              const v = vis(r);
              return {
                image: v.hero,
                imageAlt: v.heroAlt,
                title: r.title,
                body: r.tagline,
                to: "/domestic-staffing/$slug",
                params: { slug: r.slug },
              };
            })}
          />
          <InterviewNote
            title="Getting ready for a household brief."
            body="Role, live-in or live-out, languages, family composition, start window. We will tell you whether the seat is one we should search."
            image={photos.execConversation}
            imageAlt="Confidential household briefing"
            cta={{ to: "/contact", label: "Learn about our process" }}
          />
        </>
      );
    case "solutions":
      return (
        <>
          <FramedBanner
            title="Solutions"
            body="The firm as a single instruction: search, systems, property and household — specified, not assembled from products."
            image={photos.towersUp}
            imageAlt="Towers from below"
            overlay="H-Hunters"
            cta={{ to: "/contact", label: "Read the brief" }}
          />
          <LinkSplit
            image={photos.glassTower}
            imageAlt="Glass tower"
            title="Enter the practices."
            body="Four houses. One standard of evidence. A named partner on every file."
            links={[
              { to: "/services", label: "Recruitment" },
              { to: "/consultancy", label: "Consultancy" },
              { to: "/real-estate", label: "Real estate" },
              { to: "/domestic-staffing", label: "Domestic staffing" },
            ]}
          />
          <DualImpact
            kicker="How clients typically start"
            items={[
              {
                image: photos.recHiringPanel,
                imageAlt: "Hiring conversation",
                title: "A seat that cannot sit empty",
                body: "Retained search, permanent hiring or a household appointment — specified before the market is opened.",
                cta: { to: "/employers", label: "Brief a vacancy" },
              },
              {
                image: photos.strategySession,
                imageAlt: "Advisory conversation",
                title: "A system that has to run without us",
                body: "People, structure, compliance or technology — with an owner and a date.",
                cta: { to: "/consultancy", label: "Read the brief" },
              },
            ]}
          />
        </>
      );
    case "contact":
      return (
        <>
          <BriefPanel
            kicker="How to reach us"
            title="A useful first message contains four facts."
            body="Role or decision, location, timeline, and whether the work is confidential. A consultant will reply — usually within a working day."
            links={[
              { to: "/employers", label: "Employers" },
              { to: "/job-seekers", label: "Candidates" },
              { to: "/services", label: "Recruitment" },
              { to: "/consultancy", label: "Consultancy" },
            ]}
            panelTitle="H-Hunters"
            panelImage={studio.contactDesk}
            panelAlt="Contact desk"
          />
          <LocationEditorial
            kicker="Our locations"
            title="Dubai, and the work beyond it."
            body="Headquartered in Dubai. Mandates across the UAE, GCC and international relocation into the region."
            image={photos.heroSkyline}
            imageAlt="Dubai skyline"
            cta={{ to: "/about", label: "About the firm" }}
          />
        </>
      );
  }
}
