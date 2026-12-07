import { createFileRoute } from "@tanstack/react-router";
import { CapabilityPage, getCapability } from "@/components/site/CapabilityPage";

const cap = getCapability("employee-relations")!;

export const Route = createFileRoute("/capabilities/employee-relations")({
  component: () => <CapabilityPage cap={cap} />,
  head: () => ({
    meta: [
      { title: `${cap.title} | HR Advisory | H-Hunters` },
      { name: "description", content: cap.blurb },
      { property: "og:title", content: `${cap.title} | H-Hunters` },
      { property: "og:description", content: cap.blurb },
      { property: "og:type", content: "website" },
      { property: "og:image", content: cap.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: cap.hero },
    ],
    links: [
      { rel: "canonical", href: "https://www.h-hunters.ae/capabilities/employee-relations" },
    ],
  }),
});
