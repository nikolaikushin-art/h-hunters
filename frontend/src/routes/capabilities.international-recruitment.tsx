import { createFileRoute } from "@tanstack/react-router";
import { CapabilityPage, getCapability } from "@/components/site/CapabilityPage";

const cap = getCapability("international-recruitment")!;

export const Route = createFileRoute("/capabilities/international-recruitment")({
  component: () => <CapabilityPage cap={cap} />,
  head: () => ({
    meta: [
      { title: `${cap.title} | Cross-Border Talent | H-Hunters` },
      { name: "description", content: cap.blurb },
      { property: "og:title", content: `${cap.title} | H-Hunters` },
      { property: "og:description", content: cap.blurb },
      { property: "og:type", content: "website" },
      { property: "og:image", content: cap.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: cap.hero },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.h-hunters.ae/capabilities/international-recruitment",
      },
    ],
  }),
});
