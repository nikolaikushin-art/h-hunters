import { Link } from "@tanstack/react-router";

type Card = {
  eyebrow?: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  to: string;
};

/**
 * Dark, institutional "how we help" triad — a large strategic statement above
 * three image-led solution cards. Used to replace generic white 3-column blocks.
 */
export function SolutionsTriad({
  kicker,
  statement,
  cards,
}: {
  kicker: string;
  statement: string;
  cards: Card[];
}) {
  return (
    <section className="surface-ink">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8 lg:px-10 py-24 sm:py-28">
        <p className="text-center text-xs uppercase tracking-[0.28em] text-ink-muted">{kicker}</p>
        <h2 className="mx-auto mt-8 max-w-4xl text-center font-display text-4xl leading-[1.08] text-ink-foreground sm:text-5xl">
          {statement}
        </h2>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {cards.map((c) => (
            <Link
              key={c.title}
              to={c.to}
              resetScroll
              data-testid={`solutions-triad-${c.title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/(^-|-$)/g, "")}`}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img loading="lazy" decoding="async"
                  src={c.image}
                  alt={c.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 pt-16">
                  {c.eyebrow && (
                    <p className="text-[0.62rem] uppercase tracking-[0.24em] text-burgundy-bright">{c.eyebrow}</p>
                  )}
                  <h3 className="mt-2 font-display text-xl text-white">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{c.body}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
