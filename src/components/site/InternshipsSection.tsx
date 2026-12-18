import { Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { internships } from "@/lib/internships";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function InternshipsSection() {
  return (
    <section className="bg-roles relative">
      <div className="mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="Internship"
          title="Five ways to grow with Nativer"
          description="Pick the team that fits you and learn by doing real work with farmers, technology and fresh food."
        />

        <ul className="mt-14 flex flex-wrap justify-center gap-6">
          {internships.map((role, index) => (
            <li
              key={role.slug}
              className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(20%-1.2rem)]"
            >
              <Reveal delay={index * 100} className="h-full">
                <article className="group/card flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-card transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-lift">
                  <div className="relative overflow-hidden">
                    <img
                      src={role.image}
                      alt={role.alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-108"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[0.7rem] font-semibold text-green-dark shadow-soft backdrop-blur-sm">
                      {role.team}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="h-1 w-10 rounded-full bg-linear-to-r from-fresh to-leaf transition-all duration-500 group-hover/card:w-16" />
                    <h3 className="mt-4 text-lg font-semibold leading-snug text-green-dark">
                      {role.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {role.summary}
                    </p>
                    <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-green">
                      <MapPin className="size-3.5" /> Erode, Tamil Nadu
                    </p>
                    <Button
                      asChild
                      variant="cta"
                      className="mt-5 w-full group-hover/card:[background-position:100%_0%]"
                    >
                      <Link to="/login" aria-label={`Apply now for ${role.title}`}>
                        Apply Now <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
