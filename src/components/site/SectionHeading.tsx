import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em]",
          tone === "dark" ? "bg-leaf/50 text-green-dark" : "bg-primary-foreground/10 text-leaf",
        )}
      >
        <span className="size-1.5 rounded-full bg-fresh" />
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-4 text-3xl font-semibold tracking-tight md:text-4xl",
          tone === "dark" ? "text-forest" : "text-primary-foreground",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            tone === "dark" ? "text-muted-foreground" : "text-primary-foreground/75",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function PageHead({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="bg-page-head relative overflow-hidden">
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none absolute -bottom-20 -left-10 size-64 rounded-full bg-leaf/15 blur-2xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-20 lg:px-8">
        <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.22em] text-leaf">
          {eyebrow}
        </p>
        <h1 className="animate-fade-up mt-3 text-3xl font-semibold tracking-tight text-primary-foreground md:text-5xl">
          {title}
        </h1>
        <p className="animate-fade-up mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/80">
          {description}
        </p>
      </div>
    </section>
  );
}
