import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { resetPicks } from "./components/site/pool";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultHashScrollIntoView: false,
    defaultPreloadStaleTime: 0,
  });

  router.subscribe("onBeforeNavigate", resetPicks);
  return router;
};
