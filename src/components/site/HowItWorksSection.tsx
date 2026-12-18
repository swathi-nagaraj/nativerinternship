import { ClipboardCheck, MessagesSquare, Search, Sprout, type LucideIcon } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Search, title: "Explore roles", text: "Browse the five internship teams and find your fit." },
  { icon: ClipboardCheck, title: "Apply online", text: "Sign in and send your application in a few minutes." },
  { icon: MessagesSquare, title: "Meet the team", text: "Have a friendly conversation with your future mentors." },
  { icon: Sprout, title: "Start growing", text: "Join Nativer and learn on real farm-to-home projects." },
];

export function HowItWorksSection() {
  return (
    <section className="bg-steps relative overflow-hidden">
      <div
        aria-hidden="true"
        className="animate-glow pointer-events-none absolute left-1/2 top-0 size-[32rem] -translate-x-1/2 rounded-full bg-background/40 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From application to your first day"
          description="Four simple steps take you from curious to part of the team."
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-7 top-0 h-full w-0.5 bg-linear-to-b from-green-dark via-green to-fresh/40 md:left-[12.5%] md:top-7 md:h-0.5 md:w-3/4 md:bg-linear-to-r"
          />
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal
                delay={index * 180}
                className="relative flex gap-5 md:flex-col md:items-center md:text-center"
              >
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-green-dark to-forest text-primary-foreground shadow-glow ring-4 ring-mint transition-transform duration-300 hover:scale-110">
                  <step.icon className="size-6" />
                </span>
                <div className="rounded-2xl border border-background/70 bg-background/75 p-5 shadow-soft backdrop-blur-sm md:mt-2 md:w-full">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-green">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-forest">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
