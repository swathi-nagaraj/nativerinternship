import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0 drop-shadow-sm" aria-hidden="true">
        <defs>
          <linearGradient id="nativer-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--green)" />
            <stop offset="1" stopColor="var(--forest)" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#nativer-mark)" />
        <path
          d="M46 16C28 16 18 26 18 40c0 3 .6 5.6 1.6 8C22 36 30 28 40 24c-8 6-14 14-16 25 2 .6 4 1 6 1 12 0 20-12 16-34z"
          fill="var(--leaf)"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-bold tracking-tight",
            tone === "dark" ? "text-forest" : "text-primary-foreground",
          )}
        >
          Nativer
        </span>
        <span
          className={cn(
            "mt-1 text-[0.65rem] font-medium uppercase tracking-[0.22em]",
            tone === "dark" ? "text-green" : "text-leaf",
          )}
        >
          Internships
        </span>
      </span>
    </span>
  );
}
