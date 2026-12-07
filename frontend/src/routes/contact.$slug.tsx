import { UniquePageTail } from "@/components/site/unique-page-tail";

import { createFileRoute, notFound } from "@tanstack/react-router";
import { Layout } from "@/components/site/Layout";
import { ButtonLink } from "@/components/site/ui";
import { ContactFolio } from "@/components/site/firm-folios";
import { getContactPage } from "@/lib/firm-pages";

export const Route = createFileRoute("/contact/$slug")({
  loader: ({ params }) => {
    const page = getContactPage(params.slug);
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
    const title = `${p.label} | Contact | H-Hunters`;
    return {
      meta: [
        { title },
        { name: "description", content: p.standfirst },
        { property: "og:title", content: title },
        { property: "og:description", content: p.desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/contact/${p.slug}` },
        { property: "og:image", content: p.image },
      ],
      links: [{ rel: "canonical", href: `/contact/${p.slug}` }],
    };
  },
  notFoundComponent: ContactNotFound,
  component: ContactSlug,
});

function ContactNotFound() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="font-display text-4xl">This desk is not on the register</h1>
        <p className="mt-4 text-muted-foreground">
          That correspondence page does not exist. Return to the principal desk.
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink to="/contact" variant="burgundy">
            Contact H-Hunters
          </ButtonLink>
        </div>
      </div>
                      <UniquePageTail seed={Route.useParams().slug} />
    </Layout>
  );
}

function ContactSlug() {
  const { page } = Route.useLoaderData();
  return <ContactFolio page={page} />;
}
