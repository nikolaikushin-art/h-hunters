import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
} from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useState } from "react";
import { dedupePageImages } from "@/components/site/pool";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 rounded-[1.25rem]">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 rounded-full"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  // A transient failure (e.g. a chunk still loading) should never flash an error screen:
  // retry once silently, then show the message only if it fails again.
  const [retried, setRetried] = useState(() => {
    try { return sessionStorage.getItem("hh-retry") === window.location.pathname; } catch { return true; }
  });
  useEffect(() => {
    if (retried) return;
    try { sessionStorage.setItem("hh-retry", window.location.pathname); } catch { /* ignore */ }
    setRetried(true);
    router.invalidate();
    reset();
  }, [retried, router, reset]);
  if (!retried) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 rounded-[1.25rem]">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 rounded-full"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary rounded-full"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "H-Hunters | Recruitment, Real Estate, Domestic & Consultancy" },
      {
        name: "description",
        content:
          "H-Hunters is an international professional-services firm: recruitment, executive search, real estate talent, private household staffing and consultancy across the UAE, GCC, UK, Europe and wider international markets.",
      },
      { name: "author", content: "H-Hunters" },
      { property: "og:site_name", content: "H-Hunters" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),

  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function ScrollReset() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const t1 = window.setTimeout(dedupePageImages, 400);
    const t2 = window.setTimeout(dedupePageImages, 2000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      <ScrollReset />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet key={pathname} />
    </QueryClientProvider>
  );
}
