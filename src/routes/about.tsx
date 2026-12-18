import { createFileRoute } from "@tanstack/react-router";
import { Leaf, Milk, ShieldCheck, Timer, Truck, Wifi, type LucideIcon } from "lucide-react";

import { AboutSection } from "@/components/site/AboutSection";
import { CtaSection } from "@/components/site/CtaSection";
import { Reveal } from "@/components/site/Reveal";
import { PageHead, SectionHeading } from "@/components/site/SectionHeading";

const title = "About Nativer | Nativer Internship Portal";
const description =
  "Nativer delivers farm-fresh groceries within 2–12 hours of harvest using connected farming and a digital supply chain.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Wifi,
    title: "Connected Farming",
    text: "Connected farming reduces waste and carbon emissions. It's a solution for a sustainable future.",
  },
  {
    icon: Timer,
    title: "Natural Shelf Life",
    text: "Products that keep their freshness without additives, for longer-lasting, nutrient-rich food.",
  },
  {
    icon: Truck,
    title: "Digital Supply Chain",
    text: "Cutting-edge technology for swift, accurate and resilient operations.",
  },
  {
    icon: Milk,
    title: "Modern Milk Tech",
    text: "Transforming milking, health monitoring and farm efficiency for ethical dairy production.",
  },
  {
    icon: ShieldCheck,
    title: "Zero Preservatives",
    text: "Unstored, preservative-less products that go straight from nature to your plate.",
  },
  {
    icon: Leaf,
    title: "Natural Nativity",
    text: "Native, nutritious produce cultivated sustainably and sourced locally.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow="About Us"
        title="Fresh food, modern tech, stronger communities"
        description="Get to know the company you'll be learning with."
      />
      <AboutSection />
      <section className="bg-roles">
        <div className="mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
          <SectionHeading eyebrow="Why Nativer" title="What makes us different" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, index) => (
              <li key={reason.title}>
                <Reveal
                  delay={(index % 3) * 110}
                  className="h-full rounded-3xl border border-border/70 bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-linear-to-br from-mint to-leaf text-green-dark">
                    <reason.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-green-dark">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
