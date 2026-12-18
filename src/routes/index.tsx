import { createFileRoute } from "@tanstack/react-router";

import heroImage from "@/assets/hero-produce.jpg.asset.json";
import { AboutSection } from "@/components/site/AboutSection";
import { CtaSection } from "@/components/site/CtaSection";
import { Hero } from "@/components/site/Hero";
import { HowItWorksSection } from "@/components/site/HowItWorksSection";
import { InternshipsSection } from "@/components/site/InternshipsSection";

const title = "Nativer Internship Portal | Grow where fresh food begins";
const description =
  "Apply for internships at Nativer in marketing, field operations, software, business development and supply chain.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(heroImage.url.startsWith("https://")
        ? [
            { property: "og:image", content: heroImage.url },
            { name: "twitter:image", content: heroImage.url },
          ]
        : []),
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <AboutSection />
      <InternshipsSection />
      <HowItWorksSection />
      <CtaSection />
    </>
  );
}
