import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

export function CtaSection() {
  return (
    <section className="bg-cta-section relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-glow absolute right-[10%] top-[-30%] size-96 rounded-full bg-green/40 blur-3xl" />
        <div className="animate-float absolute bottom-[-4rem] left-[6%] size-48 rounded-[55%_45%_40%_60%] border border-leaf/20 bg-leaf/5" />
      </div>
      <Reveal className="relative mx-auto max-w-3xl px-5 py-20 text-center md:py-24">
        <h2 className="text-3xl font-semibold tracking-tight text-primary-foreground md:text-4xl">
          Discover the future of farming
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/75">
          Bring your curiosity. We'll bring the farms, the technology and the mentors.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button asChild variant="ctaLight" size="xl">
            <Link to="/internships">
              Apply for an internship <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outlineLight" size="xl">
            <Link to="/login">Login</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
