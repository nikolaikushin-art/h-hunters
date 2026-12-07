import { createFileRoute } from "@tanstack/react-router";
import { CapabilityPage, getCapability } from "@/components/site/CapabilityPage";

const cap = getCapability("interim-management")!;

export const Route = createFileRoute("/capabilities/interim-management")({
  component: () => <CapabilityPage cap={cap} />,
  head: () => ({
    meta: [
      { title: `${cap.title} | Scale & Reach | H-Hunters` },
      { name: "description", content: cap.blurb },
      { property: "og:title", content: `${cap.title} | H-Hunters` },
      { property: "og:description", content: cap.blurb },
      { property: "og:type", content: "website" },
      { property: "og:image", content: cap.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: cap.hero },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/interim-management" }],
  }),
});
