import { Link } from "@tanstack/react-router";
import { Globe, MapPin, MessageCircle } from "lucide-react";

import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-footer relative overflow-hidden text-primary-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-80 rounded-full bg-fresh/15 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            Fresh Choices, Healthier Living, Brighter Days. Learn how farm-fresh groceries reach
            homes within hours of harvest.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-leaf">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/about" className="text-primary-foreground/80 transition-colors hover:text-leaf">
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/internships"
                className="text-primary-foreground/80 transition-colors hover:text-leaf"
              >
                Internship
              </Link>
            </li>
            <li>
              <Link
                to="/how-it-works"
                className="text-primary-foreground/80 transition-colors hover:text-leaf"
              >
                How It Works
              </Link>
            </li>
            <li>
              <Link to="/login" className="text-primary-foreground/80 transition-colors hover:text-leaf">
                Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-leaf">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-fresh" /> Erode, Tamil Nadu
            </li>
            <li>
              <a
                href="https://wa.me/7399267399"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-leaf"
              >
                <MessageCircle className="size-4 shrink-0 text-fresh" /> WhatsApp 73992 67399
              </a>
            </li>
            <li>
              <a
                href="https://nativer.in"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-leaf"
              >
                <Globe className="size-4 shrink-0 text-fresh" /> nativer.in
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-primary-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-primary-foreground/60 lg:px-8">
          © {new Date().getFullYear()} Nativer. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
