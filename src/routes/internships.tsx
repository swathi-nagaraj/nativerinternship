import { createFileRoute } from "@tanstack/react-router";

import { CtaSection } from "@/components/site/CtaSection";
import { InternshipsSection } from "@/components/site/InternshipsSection";
import { PageHead } from "@/components/site/SectionHeading";

const title = "Internships | Nativer Internship Portal";
const description =
  "Explore Nativer internships in marketing, agri field operations, software development, business development and supply chain.";

export const Route = createFileRoute("/internships")({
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
  component: InternshipsPage,
});

function InternshipsPage() {
  return (
    <>
      <PageHead
        eyebrow="Internship"
        title="Open internship roles"
        description="Real projects, hands-on mentoring and a front-row seat to how fresh food reaches homes."
      />
      <InternshipsSection />
      <CtaSection />
    </>
  );
}
