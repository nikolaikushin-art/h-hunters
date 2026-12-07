import { renderToString } from "react-dom/server";
import { RouterProvider, createMemoryHistory, createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";
import { routeTree } from "../src/routeTree.gen";
import { resetPicks } from "../src/components/site/pool";

export async function render(url: string) {
  resetPicks();
  const router = createRouter({
    routeTree,
    context: { queryClient: new QueryClient() },
    history: createMemoryHistory({ initialEntries: [url] }),
  });
  await router.load();
  const notFound = router.state.matches.some((m) => m.status === "notFound" || m.globalNotFound);
  const html = renderToString(<RouterProvider router={router} />);
  const metas = router.state.matches.flatMap((m) => m.meta ?? []).filter(Boolean) as any[];
  const links = router.state.matches.flatMap((m) => (m as any).links ?? []) as any[];
  return { html, metas, links, notFound };
}
