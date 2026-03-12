import { Button } from "@/components/ui/button";
import { ArrowRight, Clock } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Hero Section                                                         */
/* ------------------------------------------------------------------ */

export default function HeroSection() {
  return (
    <section
      data-ocid="hero.section"
      className="relative min-h-screen overflow-hidden bg-background"
    >
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 70% 50%, oklch(0.72 0.12 195 / 0.12) 0%, transparent 70%)",
        }}
      />

      {/* Nav */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Clock size={14} className="text-primary-foreground" />
          </div>
          <span
            className="font-bold text-lg tracking-tight"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          >
            ArcTime
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <button
            type="button"
            className="hover:text-foreground transition-colors"
          >
            Product
          </button>
          <button
            type="button"
            className="hover:text-foreground transition-colors"
          >
            Pricing
          </button>
          <button
            type="button"
            className="hover:text-foreground transition-colors"
          >
            Docs
          </button>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-sm">
            Sign in
          </Button>
          <Button size="sm" className="text-sm">
            Get started
          </Button>
        </div>
      </header>

      {/* Hero body */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 pt-10 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <div className="max-w-xl">
            <div className="animate-fade-slide-up delay-0 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-xs font-medium text-primary">
                Coverage-first workforce management
              </span>
            </div>

            <h1
              className="animate-fade-slide-up delay-150 text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight text-foreground"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              Coverage-First
              <span className="block text-primary">Time Off</span>
              <span className="block text-3xl lg:text-4xl font-semibold text-foreground/70 mt-1">
                and Risk-Aware Timesheet Approval
              </span>
            </h1>

            <p className="animate-fade-slide-up delay-300 mt-6 text-base text-muted-foreground leading-relaxed">
              ArcTime helps managers run the week with confidence. Approve
              timesheets, flag overtime risks, and ensure coverage before anyone
              goes on leave — all in one intelligent dashboard.
            </p>

            <div className="animate-fade-slide-up delay-300 mt-8 flex items-center gap-4">
              <Button
                data-ocid="hero.primary_button"
                size="lg"
                className="group gap-2 text-base px-7 rounded-full"
              >
                Get started
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-base rounded-full"
              >
                See how it works
              </Button>
            </div>

            <p className="animate-fade-slide-up delay-500 mt-6 text-xs text-muted-foreground">
              No credit card required · Free 14-day trial
            </p>
          </div>

          {/* Right: product screenshot */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="float-card-1 relative w-full max-w-[580px]">
              {/* Browser chrome frame */}
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  boxShadow:
                    "0 32px 80px -12px oklch(0.15 0.05 220 / 0.35), 0 8px 24px -4px oklch(0.15 0.05 220 / 0.18)",
                  border: "1px solid oklch(0.75 0.04 220 / 0.18)",
                }}
              >
                {/* Fake browser bar */}
                <div className="flex items-center gap-2 px-4 py-3 bg-muted/80 backdrop-blur-sm border-b border-border/50">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                    <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-background/60 rounded-md px-3 py-1 text-[10px] text-muted-foreground text-center">
                      app.arctime.io/dashboard
                    </div>
                  </div>
                </div>
                {/* Screenshot */}
                <div className="bg-background">
                  <img
                    src="/assets/uploads/image-1.png"
                    alt="ArcTime dashboard screenshot"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile screenshot */}
        <div className="lg:hidden mt-12">
          <div className="float-card-1 relative w-full max-w-lg mx-auto">
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                boxShadow:
                  "0 24px 60px -8px oklch(0.15 0.05 220 / 0.30), 0 6px 18px -3px oklch(0.15 0.05 220 / 0.15)",
                border: "1px solid oklch(0.75 0.04 220 / 0.18)",
              }}
            >
              <div className="flex items-center gap-2 px-4 py-3 bg-muted/80 backdrop-blur-sm border-b border-border/50">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                </div>
                <div className="flex-1 mx-3">
                  <div className="bg-background/60 rounded-md px-3 py-1 text-[10px] text-muted-foreground text-center">
                    app.arctime.io/dashboard
                  </div>
                </div>
              </div>
              <div className="bg-background">
                <img
                  src="/assets/uploads/image-1.png"
                  alt="ArcTime dashboard screenshot"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border px-8 py-5 max-w-7xl mx-auto flex items-center justify-between text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} ArcTime</span>
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          className="hover:text-foreground transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built with ♥ using caffeine.ai
        </a>
      </footer>
    </section>
  );
}
