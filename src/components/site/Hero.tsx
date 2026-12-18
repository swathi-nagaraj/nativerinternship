import { Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Timer } from "lucide-react";

import heroImage from "@/assets/hero-produce.jpg.asset.json";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="bg-hero relative isolate overflow-hidden">
      {/* layered organic shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float absolute -left-24 top-16 size-72 rounded-[45%_55%_60%_40%] bg-fresh/15 blur-xl" />
        <div className="animate-float-delayed absolute bottom-[-6rem] left-1/3 size-80 rounded-[60%_40%_45%_55%] bg-leaf/10 blur-2xl" />
        <svg
          className="absolute bottom-0 left-0 w-full text-background"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
        >
          <path
            fill="var(--mint)"
            d="M0 50c180 40 360 40 540 14S900 4 1080 22s270 44 360 38v30H0z"
          />
        </svg>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-32 pt-16 md:pt-24 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8 lg:pb-40">
        <div>
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-leaf backdrop-blur-sm">
            <Leaf className="size-3.5" /> Nativer Internship Portal
          </p>
          <h1
            className="animate-fade-up mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-primary-foreground md:text-5xl"
            style={{ animationDelay: "120ms" }}
          >
            Grow your career where <span className="text-gradient-light">fresh food</span> begins
          </h1>
          <p
            className="animate-fade-up mt-4 text-lg font-medium text-leaf"
            style={{ animationDelay: "220ms" }}
          >
            Fresh Choices, Healthier Living, Brighter Days.
          </p>
          <p
            className="animate-fade-up mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/80"
            style={{ animationDelay: "300ms" }}
          >
            Intern with the team that brings fruits, vegetables, milk and more from local farms to
            doorsteps within hours of harvest, using modern tech and an efficient supply chain.
          </p>
          <div
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "400ms" }}
          >
            <Button asChild variant="ctaLight" size="xl">
              <Link to="/internships">
                Explore internships <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="xl">
              <Link to="/how-it-works">How it works</Link>
            </Button>
          </div>
        </div>

        <div className="animate-slide-in relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="animate-glow absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,var(--leaf),transparent)] opacity-60 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 h-full w-full rounded-[2.75rem] border border-leaf/40 bg-leaf/10"
          />
          <div className="relative overflow-hidden rounded-[2.75rem] border border-primary-foreground/25 shadow-lift">
            <img
              src={heroImage.url}
              alt="Fresh fruits, vegetables, milk and nuts from Nativer farms"
              width={1024}
              height={1024}
              fetchPriority="high"
              className="aspect-square w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>

          <div className="animate-float absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl bg-background/95 px-4 py-3 shadow-lift backdrop-blur-sm sm:-left-8">
            <span className="flex size-10 items-center justify-center rounded-xl bg-mint text-green-dark">
              <Timer className="size-5" />
            </span>
            <span className="text-sm leading-tight text-forest">
              <span className="block font-semibold">2–12 hours</span>
              <span className="text-xs text-muted-foreground">from harvest to doorstep</span>
            </span>
          </div>
          <div className="animate-float-delayed absolute -right-2 top-8 rounded-2xl bg-forest/85 px-4 py-2.5 text-xs font-medium text-leaf shadow-soft backdrop-blur-sm sm:-right-6">
            Zero preservatives
          </div>
        </div>
      </div>
    </section>
  );
}
