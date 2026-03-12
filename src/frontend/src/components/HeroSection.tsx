import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertTriangle,
  ArrowRight,
  Battery,
  CheckCircle2,
  Clock,
  TrendingUp,
  Users,
  Wifi,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Mock UI Cards                                                        */
/* ------------------------------------------------------------------ */

function MobileCard() {
  return (
    <Card className="mock-card w-48 shadow-xl border-border/60 bg-card">
      <CardHeader className="pb-1 pt-3 px-3">
        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <Wifi size={10} />
            <Battery size={10} />
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground mt-1">Welcome back,</p>
        <CardTitle className="text-sm font-bold text-foreground">
          Sarah K.
        </CardTitle>
      </CardHeader>
      <CardContent className="px-3 pb-3">
        <div className="rounded-lg bg-primary/10 px-3 py-2 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-semibold text-primary">Clocked In</span>
        </div>
        <div className="mt-2 space-y-1">
          <div className="flex justify-between text-[10px]">
            <span className="text-muted-foreground">Shift start</span>
            <span className="font-medium">9:00 AM</span>
          </div>
          <div className="flex justify-between text-[10px]">
            <span className="text-muted-foreground">Duration</span>
            <span className="font-medium">3h 41m</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

const timesheetRows = [
  {
    id: "alex",
    name: "Alex Turner",
    hours: "40h",
    status: "Approved",
    color: "bg-green-500",
  },
  {
    id: "maya",
    name: "Maya Patel",
    hours: "38h",
    status: "Pending",
    color: "bg-yellow-400",
  },
  {
    id: "jordan",
    name: "Jordan Smith",
    hours: "44h",
    status: "Risk",
    color: "bg-red-400",
  },
  {
    id: "casey",
    name: "Casey Liu",
    hours: "36h",
    status: "Approved",
    color: "bg-green-500",
  },
];

function TimesheetCard() {
  return (
    <Card className="mock-card w-72 shadow-xl border-border/60 bg-card">
      <CardHeader className="pb-2 pt-3 px-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">
            Timesheet Approvals
          </CardTitle>
          <Badge variant="secondary" className="text-[10px]">
            Week 11
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-3">
        <div className="space-y-2">
          {timesheetRows.map((row) => (
            <div key={row.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6 text-[10px]">
                  <AvatarFallback className="text-[9px] bg-primary/10 text-primary">
                    {row.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs font-medium">{row.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-muted-foreground">
                  {row.hours}
                </span>
                <div className={`w-2 h-2 rounded-full ${row.color}`} />
                <span className="text-[10px] font-medium">{row.status}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-2 border-t border-border flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground">
            Coverage verified
          </span>
          <CheckCircle2 size={12} className="text-green-500" />
        </div>
      </CardContent>
    </Card>
  );
}

const employees = [
  { id: "emma", name: "Emma R.", status: "Active", dot: "bg-green-500" },
  { id: "liam", name: "Liam C.", status: "Leave", dot: "bg-amber-400" },
  { id: "zara", name: "Zara N.", status: "Active", dot: "bg-green-500" },
  { id: "omar", name: "Omar B.", status: "Remote", dot: "bg-blue-400" },
];

function EmployeeActivityCard() {
  return (
    <Card className="mock-card w-52 shadow-xl border-border/60 bg-card">
      <CardHeader className="pb-2 pt-3 px-3">
        <div className="flex items-center gap-2">
          <Users size={12} className="text-primary" />
          <CardTitle className="text-xs font-semibold">
            Employee Activity
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="px-3 pb-3 space-y-2">
        {employees.map((emp) => (
          <div key={emp.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-5 w-5">
                <AvatarFallback className="text-[8px] bg-accent text-accent-foreground">
                  {emp.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <span className="text-[10px] font-medium">{emp.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className={`w-1.5 h-1.5 rounded-full ${emp.dot}`} />
              <span className="text-[9px] text-muted-foreground">
                {emp.status}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

const bars = [
  { day: "M", height: 60 },
  { day: "Tu", height: 85 },
  { day: "W", height: 70 },
  { day: "Th", height: 90 },
  { day: "F", height: 55 },
];

function LookAheadCard() {
  return (
    <Card className="mock-card w-44 shadow-xl border-border/60 bg-card">
      <CardHeader className="pb-1 pt-3 px-3">
        <div className="flex items-center gap-2">
          <TrendingUp size={11} className="text-primary" />
          <CardTitle className="text-xs font-semibold">Look Ahead</CardTitle>
        </div>
        <p className="text-[9px] text-muted-foreground">Next 5 days coverage</p>
      </CardHeader>
      <CardContent className="px-3 pb-3">
        <div className="flex items-end gap-1 h-14">
          {bars.map((b) => (
            <div
              key={b.day}
              className="flex flex-col items-center gap-0.5 flex-1"
            >
              <div
                className="w-full rounded-sm bg-primary/80"
                style={{ height: `${b.height}%` }}
              />
              <span className="text-[8px] text-muted-foreground">{b.day}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AlertCardsStack() {
  return (
    <div className="flex flex-col gap-2">
      <Card className="mock-card w-52 shadow-xl border-border/60 bg-card">
        <CardContent className="px-3 py-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={14} className="text-red-500" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Risk Score</p>
            <p className="text-sm font-bold text-red-500">85%</p>
          </div>
          <div className="ml-auto">
            <div className="w-10 h-1.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-red-400 rounded-full"
                style={{ width: "85%" }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mock-card w-52 shadow-xl border-border/60 bg-card">
        <CardContent className="px-3 py-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
            <Clock size={14} className="text-amber-500" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-medium">
              Employee on Leave
            </p>
            <p className="text-[10px] text-amber-600">Tomorrow · 2 affected</p>
          </div>
        </CardContent>
      </Card>

      <Card className="mock-card w-52 shadow-xl border-border/60 bg-card">
        <CardContent className="px-3 py-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={14} className="text-red-400" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground font-medium">
              Overtime Exceeded
            </p>
            <p className="text-[10px] text-red-500">
              Jordan S. · +4h over limit
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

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

          {/* Right: floating cards cluster */}
          <div className="relative h-[520px] hidden lg:block">
            <div className="float-card-1 absolute top-12 left-8">
              <TimesheetCard />
            </div>
            <div className="float-card-2 absolute top-0 right-0">
              <EmployeeActivityCard />
            </div>
            <div className="float-card-3 absolute bottom-28 left-0">
              <LookAheadCard />
            </div>
            <div className="float-card-4 absolute bottom-0 right-0">
              <AlertCardsStack />
            </div>
            <div className="float-card-5 absolute bottom-8 left-28">
              <MobileCard />
            </div>
          </div>
        </div>

        {/* Mobile cards */}
        <div className="lg:hidden mt-12 flex flex-wrap gap-4 justify-center">
          <div className="float-card-1">
            <TimesheetCard />
          </div>
          <div className="float-card-2">
            <EmployeeActivityCard />
          </div>
          <div className="float-card-3">
            <LookAheadCard />
          </div>
          <div className="float-card-4">
            <AlertCardsStack />
          </div>
          <div className="float-card-5">
            <MobileCard />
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
