import { UniquePageTail } from "@/components/site/unique-page-tail";

import { createFileRoute, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { getSector } from "@/lib/sectors";
import { sectorPages } from "@/components/site/sectors";

export const Route = createFileRoute("/sectors/$slug")({
  loader: ({ params }) => {
    const sector = getSector(params.slug);
    if (!sector || !sectorPages[params.slug]) throw notFound();
    return { sector };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Sector not found | H-Hunters" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const s = loaderData.sector;
    const title = `${s.label} | Sectors | H-Hunters`;
    return {
      meta: [
        { title },
        { name: "description", content: `${s.label} — what H-Hunters provides to organisations in this industry: talent, leadership and advisory.` },
        { property: "og:title", content: title },
        { property: "og:description", content: `Capabilities and services for ${s.label}.` },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/sectors/${s.slug}` },
      ],
      links: [{ rel: "canonical", href: `/sectors/${s.slug}` }],
    };
  },
  notFoundComponent: SectorNotFound,
  component: SectorRoute,
});

function SectorNotFound() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="font-display text-4xl">Sector not found</h1>
        <p className="mt-4 text-muted-foreground">That industry briefing does not exist. Browse the sector register.</p>
        <div className="mt-10 flex justify-center">
          <ButtonLink to="/sectors" variant="burgundy">
            All sectors
          </ButtonLink>
        </div>
      </div>
                      <UniquePageTail seed={Route.useParams().slug} />
    </Layout>
  );
}

function SectorRoute() {
  const { sector } = Route.useLoaderData();
  const Page = sectorPages[sector.slug]!;
  return <Page />;
}
