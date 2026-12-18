import { createFileRoute } from "@tanstack/react-router";

import { CtaSection } from "@/components/site/CtaSection";
import { HowItWorksSection } from "@/components/site/HowItWorksSection";
import { PageHead } from "@/components/site/SectionHeading";

const title = "How It Works | Nativer Internship Portal";
const description =
  "See the four steps from exploring Nativer internship roles to your first day with the team.";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <>
      <PageHead
        eyebrow="How It Works"
        title="Applying is simple"
        description="Here's what to expect once you choose a role."
      />
      <HowItWorksSection />
      <CtaSection />
    </>
  );
}
