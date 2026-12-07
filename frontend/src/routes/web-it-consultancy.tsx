import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/web-it-consultancy")({
  beforeLoad: () => {
    throw redirect({ to: "/people-hr-technology", replace: true });
  },
});
