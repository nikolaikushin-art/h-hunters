import { getSector, sectors } from "@/lib/sectors";
import { OpeningSequence } from "./opening-kit";
import type { SectorMagazine } from "@/lib/sector-magazine-types";
import { SectorShell } from "./sector-kit";
import { composeBlocks, type ComposeBlock } from "@/lib/compose";
import {
  ArchMatrix,
  CareersSplit,
  CloseBand,
  CompareFrame,
  DataLedger,
  ExecutiveTabs,
  FeaturedRows,
  HelpClients,
  InsightRail,
  MandateTimeline,
  MonumentHero,
  OutlookGrid,
  PhotoPlate,
  SplitHero,
  TypeHero,
  ValueChain,
} from "./sector-magazine";

const nonEmpty = (v: unknown): boolean => (Array.isArray(v) ? v.length > 0 : Boolean(v));

export function SectorBriefing({ data }: { data: SectorMagazine }) {
  const sector = getSector(data.slug);
  if (!sector) return null;

  const idx = Math.max(
    0,
    sectors.findIndex((s) => s.slug === data.slug),
  );
  const heroKind = idx % 3;

  // Hero — rotated by sector so the opening composition differs across the register.
  const hero =
    heroKind === 1 ? (
      <MonumentHero
        sector={sector}
        edition={data.edition}
        title={data.title}
        standfirst={data.standfirst}
        image={data.heroImage}
        alt={data.heroAlt}
      />
    ) : heroKind === 2 ? (
      <>
        <TypeHero
          sector={sector}
          edition={data.edition}
          kicker={data.kicker}
          title={data.title}
          standfirst={data.standfirst}
          meta={data.meta}
        />
        <PhotoPlate
          image={data.heroImage}
          alt={data.heroAlt}
          kicker={data.photoKicker}
          caption={data.photoCaption}
        />
      </>
    ) : (
      <SplitHero
        sector={sector}
        edition={data.edition}
        kicker={data.kicker}
        title={data.title}
        standfirst={data.standfirst}
        image={data.heroImage}
        alt={data.heroAlt}
        href={data.heroCta}
      />
    );

  // Data-driven middle sections — only included when the sector actually supplies the data,
  // then shuffled per-slug across three zones so every sector reads as its own publication.
  const candidates: (ComposeBlock | null)[] = [
    nonEmpty(data.outlook)
      ? {
          k: "outlook",
          zone: "a",
          opt: true,
          node: (
            <OutlookGrid
              kicker={data.outlookKicker}
              title={data.outlookTitle}
              items={data.outlook}
            />
          ),
        }
      : null,
    nonEmpty(data.insights)
      ? {
          k: "insights",
          zone: "a",
          node: (
            <InsightRail
              title={data.insightsTitle}
              items={data.insights}
              {...(data.insightsCta ? { cta: data.insightsCta } : {})}
            />
          ),
        }
      : null,
    nonEmpty(data.featured)
      ? {
          k: "featured",
          zone: "b",
          node: <FeaturedRows kicker={data.featuredKicker} rows={data.featured} />,
        }
      : null,
    nonEmpty(data.chain)
      ? {
          k: "chain",
          zone: "b",
          node: (
            <ValueChain
              kicker={data.chainKicker}
              title={data.chainTitle}
              body={data.chainBody}
              stages={data.chain}
            />
          ),
        }
      : null,
    nonEmpty(data.help)
      ? {
          k: "help",
          zone: "b",
          node: <HelpClients kicker={data.helpKicker} title={data.helpTitle} items={data.help} />,
        }
      : null,
    nonEmpty(data.matrixRows)
      ? {
          k: "matrix",
          zone: "b",
          opt: true,
          node: (
            <ArchMatrix
              image={sector.image}
              imageAlt={sector.label}
              kicker={data.matrixKicker}
              title={data.matrixTitle}
              columns={data.matrixCols}
              rows={data.matrixRows}
            />
          ),
        }
      : null,
    nonEmpty(data.timeline)
      ? {
          k: "timeline",
          zone: "b",
          opt: true,
          node: (
            <MandateTimeline
              kicker={data.timelineKicker}
              title={data.timelineTitle}
              steps={data.timeline}
            />
          ),
        }
      : null,
    nonEmpty(data.compareLeft)
      ? {
          k: "compare",
          zone: "b",
          opt: true,
          node: (
            <CompareFrame
              kicker={data.compareKicker}
              title={data.compareTitle}
              left={data.compareLeft}
              right={data.compareRight}
            />
          ),
        }
      : null,
    nonEmpty(data.tabs) ? { k: "tabs", zone: "c", node: <ExecutiveTabs tabs={data.tabs} /> } : null,
    nonEmpty(data.ledger)
      ? {
          k: "ledger",
          zone: "c",
          node: (
            <DataLedger
              image={sector.image}
              imageAlt={sector.label}
              kicker={data.ledgerKicker}
              title={data.ledgerTitle}
              rows={data.ledger}
            />
          ),
        }
      : null,
    nonEmpty(data.careersImage)
      ? {
          k: "careers",
          zone: "c",
          opt: true,
          node: (
            <CareersSplit
              kicker={data.careersKicker}
              title={data.careersTitle}
              body={data.careersBody}
              image={data.careersImage}
              alt={data.careersAlt}
              href={data.careersCta}
            />
          ),
        }
      : null,
  ];

  const blocks = candidates.filter((b): b is ComposeBlock => b !== null);
  const composed = composeBlocks(`sector:${data.slug}`, blocks, 1);

  return (
    <SectorShell sector={sector}>
      {hero}
      <OpeningSequence pathname={`/sectors/${data.slug}`} />
      {composed.map((b) => (
        <div key={b.k}>{b.node}</div>
      ))}
      <CloseBand
        title={data.closeTitle}
        body={data.closeBody}
        primary={data.closePrimary}
        secondary={data.closeSecondary}
        tone={data.closeTone}
      />
    </SectorShell>
  );
}
