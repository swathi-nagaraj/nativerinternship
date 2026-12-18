import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Lock, Mail } from "lucide-react";
import type { FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const title = "Login | Nativer Internship Portal";
const description = "Sign in to the Nativer Internship Portal to apply and follow your application.";

export const Route = createFileRoute("/login")({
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
  component: LoginPage,
});

function LoginPage() {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.info("Sign-in isn't switched on yet", {
      description: "This screen is a preview of the design. Accounts will be added next.",
    });
  };

  return (
    <section className="bg-login relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute -left-16 top-20 size-64 rounded-[45%_55%_60%_40%] bg-leaf/50" />
        <div className="animate-float-delayed absolute -right-10 bottom-10 size-56 rounded-[60%_40%_45%_55%] bg-background/60" />
      </div>

      <div className="relative mx-auto grid max-w-5xl items-stretch gap-0 px-5 py-16 md:py-24 lg:grid-cols-2 lg:px-8">
        <div className="bg-panel animate-fade-up relative hidden overflow-hidden rounded-l-[2rem] p-10 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
          <div
            aria-hidden="true"
            className="animate-glow absolute -right-16 -top-16 size-64 rounded-full bg-fresh/30 blur-3xl"
          />
          <span className="relative flex size-12 items-center justify-center rounded-2xl bg-primary-foreground/10 text-leaf">
            <Leaf className="size-6" />
          </span>
          <div className="relative">
            <h2 className="text-3xl font-semibold leading-tight">Welcome back to Nativer</h2>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75">
              Sign in to apply for an internship and keep track of your application.
            </p>
          </div>
          <p className="relative text-sm font-medium text-leaf">
            Fresh Choices, Healthier Living, Brighter Days.
          </p>
        </div>

        <div className="animate-fade-up rounded-[2rem] border border-border/70 bg-card p-8 shadow-lift sm:p-10 lg:rounded-l-none">
          <h1 className="text-2xl font-semibold tracking-tight text-forest">Login</h1>
          <p className="mt-2 text-sm text-muted-foreground">Enter your details to continue.</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-green-dark">
                Email
              </Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-green" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="h-12 rounded-xl bg-pale pl-10 focus-visible:ring-2"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-green-dark">
                Password
              </Label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-green" />
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="Your password"
                  className="h-12 rounded-xl bg-pale pl-10 focus-visible:ring-2"
                />
              </div>
            </div>
            <Button type="submit" variant="cta" size="xl" className="w-full">
              Login
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link to="/internships" className="font-semibold text-green-dark hover:underline">
              Browse internships
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
