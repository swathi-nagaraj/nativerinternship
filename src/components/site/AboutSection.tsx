import { Milk, Truck, Wifi, type LucideIcon } from "lucide-react";

import aboutImage from "@/assets/about-farm.jpg.asset.json";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const pillars: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Wifi, title: "Connected Farming", text: "Less waste and lower emissions on every farm." },
  { icon: Truck, title: "Digital Supply Chain", text: "Swift, accurate and transparent logistics." },
  { icon: Milk, title: "Modern Milk Tech", text: "Better quality and ethical dairy production." },
];

export function AboutSection() {
  return (
    <section className="bg-about relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute -right-16 top-24 size-56 rounded-[55%_45%_40%_60%] bg-leaf/50" />
        <div className="animate-float-delayed absolute -left-20 bottom-10 size-72 rounded-[40%_60%_55%_45%] bg-background/50" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:py-28 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative">
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 h-full w-full rounded-[2rem] bg-linear-to-br from-fresh/50 to-green/30"
          />
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift">
            <img
              src={aboutImage.url}
              alt="A Nativer partner farmer with freshly harvested vegetables"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About Us"
            title="We are Nativers"
            align="left"
            description="We promote healthy living by reliably delivering fresh groceries within their natural shelf life, reaching doorsteps within 2–12 hours of harvest. We leverage modern tech, natural nativity and an efficient supply chain for a stronger, sustainable society."
          />
          <ul className="mt-8 space-y-4">
            {pillars.map((pillar, index) => (
              <li key={pillar.title}>
                <Reveal
                  delay={index * 110}
                  className="flex items-start gap-4 rounded-2xl border border-background/70 bg-background/70 p-4 shadow-soft backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-background"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-green to-green-dark text-primary-foreground shadow-glow">
                    <pillar.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-forest">{pillar.title}</span>
                    <span className="text-sm text-muted-foreground">{pillar.text}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
