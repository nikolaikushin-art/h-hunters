import { UniquePageTail } from "@/components/site/unique-page-tail";

import { createFileRoute, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { AboutFolio } from "@/components/site/firm-folios";
import { getAboutPage } from "@/lib/firm-pages";

export const Route = createFileRoute("/about/$slug")({
  loader: ({ params }) => {
    const page = getAboutPage(params.slug);
    if (!page) throw notFound();
    return { page };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Page not found | H-Hunters" }, { name: "robots", content: "noindex" }],
      };
    }
    const p = loaderData.page;
    const title = `${p.label} | About | H-Hunters`;
    return {
      meta: [
        { title },
        { name: "description", content: p.standfirst },
        { property: "og:title", content: title },
        { property: "og:description", content: p.desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/about/${p.slug}` },
        { property: "og:image", content: p.image },
      ],
      links: [{ rel: "canonical", href: `/about/${p.slug}` }],
    };
  },
  notFoundComponent: AboutNotFound,
  component: AboutSlug,
});

function AboutNotFound() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="font-display text-4xl">This briefing is not on the register</h1>
        <p className="mt-4 text-muted-foreground">
          That About page does not exist. Return to the firm overview.
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink to="/about" variant="burgundy">
            About H-Hunters
          </ButtonLink>
        </div>
      </div>
    
                        <UniquePageTail seed={Route.useParams().slug} />
    </Layout>
  );
}

function AboutSlug() {
  const { page } = Route.useLoaderData();
  return <AboutFolio page={page} />;
}
