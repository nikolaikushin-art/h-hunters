import { createFileRoute } from "@tanstack/react-router";
import { CapabilityPage, getCapability } from "@/components/site/CapabilityPage";

const cap = getCapability("employer-branding")!;

export const Route = createFileRoute("/capabilities/employer-branding")({
  component: () => <CapabilityPage cap={cap} />,
  head: () => ({
    meta: [
      { title: `${cap.title} | Strategy & Transformation | H-Hunters` },
      { name: "description", content: cap.blurb },
      { property: "og:title", content: `${cap.title} | H-Hunters` },
      { property: "og:description", content: cap.blurb },
      { property: "og:type", content: "website" },
      { property: "og:image", content: cap.hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: cap.hero },
    ],
    links: [{ rel: "canonical", href: "https://www.h-hunters.ae/capabilities/employer-branding" }],
  }),
});
