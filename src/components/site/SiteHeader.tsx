import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/internships", label: "Internship" },
  { to: "/how-it-works", label: "How It Works" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-300",
        scrolled ? "border-border bg-background/90 shadow-soft" : "border-transparent bg-pale/80",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">
        <Link to="/" aria-label="Nativer Internships home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: true }}
              className="nav-link text-sm font-medium text-forest/80 transition-colors hover:text-forest data-[status=active]:text-green-dark"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="cta" className="hidden px-6 md:inline-flex">
            <Link to="/login">Login</Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-forest transition-colors hover:bg-mint md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="animate-fade-up border-t border-border bg-background px-5 pb-5 pt-2 md:hidden"
          aria-label="Mobile"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-sm font-medium text-forest transition-colors hover:bg-mint data-[status=active]:bg-mint data-[status=active]:text-green-dark"
            >
              {link.label}
            </Link>
          ))}
          <Button asChild variant="cta" className="mt-3 w-full">
            <Link to="/login" onClick={() => setOpen(false)}>
              Login
            </Link>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
