import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Workflow,
  Plug,
  Layers,
  FileSpreadsheet,
  Unplug,
  EyeOff,
  TrendingDown,
  Route as RouteIcon,
  Truck,
  Container,
  Warehouse,
  PackageSearch,
  Network,
  Navigation,
  Users,
  Search,
  PenTool,
  Code2,
  Rocket,
  CreditCard,
  Calculator,
  MapPin,
  Contact,
  Bell,
  Cloud,
  RefreshCw,
  Ship,
  Bike,
  Boxes,
  Factory,
  Building2,
  ShieldCheck,
  Gauge,
  KeyRound,
  LifeBuoy,
  Mail,
  Phone,
  Check,
  Sparkles,
  Globe,
  MessageCircle,
} from "lucide-react";
import { Dashboard, MiniPreview } from "@/components/site/Dashboard";
import { Reveal, SectionHeader } from "@/components/site/Reveal";
import { AgentDemo } from "@/components/site/AgentDemo";
import { Automation } from "@/components/site/Automation";
import { ShipmentShowcase } from "@/components/site/ShipmentShowcase";
import { HelpChat } from "@/components/site/HelpChat";
import { SolutionPreview } from "@/components/site/SolutionPreview";
import { ConnectedOperations } from "@/components/site/ConnectedOperations";
import { FeatureShowcase } from "@/components/site/FeatureShowcase";
import movaraLogo from "@/assets/movara-logo.png";

const CONTACT_EMAIL = "info@eazisols.com";
const CONTACT_PHONE = "+92 345 4550929";
const CONTACT_PHONE_TEL = "+923454550929";
const CONTACT_WEB = "https://eazisols.com";
const WHATSAPP_URL = "https://wa.me/923454550929";
const CONTACT_PAGE = "https://eazisols.com/contact-us";
const ABOUT_PAGE = "https://eazisols.com/about-us";
const PORTFOLIO_PAGE = "https://eazisols.com/portfolio";

/** Scan saves phone, email, and website to contacts. */
const CONTACT_VCARD = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Eazisols;;;;",
  "FN:Eazisols",
  "ORG:Eazisols",
  `TEL;TYPE=CELL,VOICE:${CONTACT_PHONE_TEL}`,
  `EMAIL;TYPE=INTERNET:${CONTACT_EMAIL}`,
  `URL:${CONTACT_WEB}`,
  "END:VCARD",
].join("\n");

function qrSrc(data: string, size = 160) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}`;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Laneform — Custom Logistics Software Development" },
      {
        name: "description",
        content:
          "We design and build custom TMS, fleet, freight, warehouse and supply chain software around how your logistics business actually runs.",
      },
      { property: "og:title", content: "Laneform — Custom Logistics Software Development" },
      {
        property: "og:description",
        content:
          "Custom logistics software built around your business: TMS, fleet, freight, WMS, tracking and integrations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Services", "#solutions"],
  ["AI Agents", "#agents"],
  ["Automation", "#automation"],
  ["Industries", "#industries"],
  ["Our Work", "#work"],
  ["About Us", "#process"],
  ["Contact", "#contact"],
] as const;

function Logo() {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2.5 font-display text-lg font-semibold"
      aria-label="Laneform"
    >
      <img
        src={movaraLogo}
        alt=""
        className="h-10 w-10 rounded-full object-cover sm:h-11 sm:w-11"
      />
      <span className="text-signal">Laneform</span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 10);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header
      className={`sticky top-0 z-50 transition-all ${scrolled ? "border-b border-navy-border bg-navy/85 backdrop-blur-xl" : "bg-transparent"} text-navy-foreground`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {nav.map(([l, h]) => (
            <a
              key={l}
              href={h}
              className="text-sm font-medium text-navy-muted transition hover:text-signal"
            >
              {l}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-signal-foreground shadow-glow transition hover:-translate-y-0.5 lg:inline-flex"
        >
          Let's Discuss Your Project
        </a>
        <button
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          className="border-t border-navy-border bg-navy px-5 pb-6 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          {nav.map(([l, h]) => (
            <a
              key={l}
              href={h}
              onClick={() => setOpen(false)}
              className="block border-b border-navy-border py-3 font-medium"
            >
              {l}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-signal py-3 text-center font-semibold text-signal-foreground"
          >
            Let's Discuss Your Project
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative -mt-16 overflow-hidden bg-navy pt-16 text-navy-foreground"
    >
      <div className="pointer-events-none absolute inset-0 grid-dark" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[40rem] w-[40rem] rounded-full bg-signal/15 blur-3xl animate-glow" />
      <div className="pointer-events-none absolute -left-40 top-40 h-[30rem] w-[30rem] rounded-full bg-chart-2/15 blur-3xl animate-glow [animation-delay:1.5s]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden bg-navy-border">
        <div className="h-full w-1/4 bg-gradient-to-r from-transparent via-signal to-transparent animate-beam" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs font-medium text-navy-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-signal animate-glow" /> Software that moves
            your business forward
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-6xl">
            Custom Logistics Software Built Around{" "}
            <span className="text-gradient text-glow">Your Business.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-navy-muted">
            Transform complex logistics operations into streamlined digital workflows. We design and
            develop powerful software for transportation, freight, fleet, warehousing, and supply
            chain businesses.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 text-sm font-semibold text-signal-foreground shadow-glow transition hover:-translate-y-0.5"
            >
              Discuss Your Project <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#agents"
              className="inline-flex items-center gap-2 glass rounded-full px-6 py-3.5 text-sm font-semibold transition hover:border-signal"
            >
              See the AI Agent
            </a>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              ["Built Around Your Operations", Workflow],
              ["Seamless System Integrations", Plug],
              ["Scalable Enterprise Solutions", Layers],
            ].map(([t, I]) => {
              const Icon = I as typeof Workflow;
              return (
                <li key={t as string} className="flex items-center gap-2 text-sm font-medium">
                  <Icon className="h-4 w-4 shrink-0 text-signal" /> {t as string}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="animate-rise relative animate-float [animation-delay:200ms]">
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-signal/20 blur-3xl" />
          <Dashboard />
          <div className="absolute -bottom-6 -left-6 hidden glass rounded-2xl p-4 sm:block">
            <p className="text-xs text-navy-muted">Fleet overview</p>
            <div className="mt-1 flex items-center gap-3">
              <span className="font-display text-2xl font-semibold">128</span>
              <span className="text-xs text-navy-muted">vehicles · 94% active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const problems = [
  {
    t: "Manual Operations",
    d: "Disconnected spreadsheets and manual processes slow down daily operations.",
    i: FileSpreadsheet,
  },
  {
    t: "Disconnected Systems",
    d: "Different departments use separate systems that don't communicate.",
    i: Unplug,
  },
  {
    t: "Limited Visibility",
    d: "It's hard to monitor shipments, fleets, deliveries, and performance.",
    i: EyeOff,
  },
  {
    t: "Growing Operational Costs",
    d: "Inefficient workflows and outdated software keep pushing costs up.",
    i: TrendingDown,
  },
];

function Problem() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader
          eyebrow="The problem"
          title="Logistics Operations Shouldn't Be This Complicated."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, idx) => (
            <Reveal key={p.t} delay={idx * 80}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary transition group-hover:bg-accent">
                  <p.i className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const solutions = [
  {
    t: "Transportation Management System (TMS)",
    d: "Shipments, dispatching, carrier management, and delivery workflows.",
    i: RouteIcon,
  },
  {
    t: "Fleet Management Software",
    d: "Vehicles, drivers, maintenance schedules, fuel, and fleet performance.",
    i: Truck,
  },
  {
    t: "Freight Management Software",
    d: "Bookings, quotations, documentation, invoicing, and coordination.",
    i: Container,
  },
  {
    t: "Warehouse Management System (WMS)",
    d: "Inventory, stock movement, receiving, and dispatching.",
    i: Warehouse,
  },
  {
    t: "Shipment Tracking & Delivery",
    d: "Delivery statuses, proof of delivery, and real-time visibility.",
    i: PackageSearch,
  },
  {
    t: "Custom Logistics ERP",
    d: "Finance, operations, procurement, HR, and inventory in one platform.",
    i: Network,
  },
  {
    t: "Route & Dispatch Management",
    d: "Schedules, driver assignments, dispatch, and route planning.",
    i: Navigation,
  },
  {
    t: "Logistics Customer Portals",
    d: "Self-serve bookings, documents, invoices, and tracking for customers.",
    i: Users,
  },
];

function Solutions() {
  return (
    <section id="solutions" className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader
          eyebrow="Solutions"
          title="Everything Your Logistics Business Needs. Built Your Way."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s, idx) => (
            <Reveal key={s.t} delay={(idx % 4) * 80}>
              <a
                href="#contact"
                className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-chart-2/50 hover:shadow-float"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <s.i className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:rotate-45 group-hover:text-foreground" />
                </div>
                <h3 className="mt-5 text-base font-semibold">{s.t}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{s.d}</p>
                <div className="mt-5">
                  <SolutionPreview variant={idx} />
                </div>
                <span className="mt-4 text-sm font-semibold">Explore Solution →</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const whys = [
  { t: "Designed Around Your Workflow", i: Workflow },
  { t: "Integrations With Existing Systems", i: Plug },
  { t: "Complete Operational Visibility", i: Gauge },
  { t: "Scalable Architecture", i: Layers },
  { t: "Ownership and Flexibility", i: KeyRound },
  { t: "Long-Term Technical Support", i: LifeBuoy },
];

function Why() {
  return (
    <section id="why" className="py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/60">
            Why custom software
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">
            Your Business Is Unique. Your Software Should Be Too.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Off-the-shelf tools force you to work their way. We build around the processes that make
            your operation competitive — and you own the result.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {whys.map((w) => (
              <li key={w.t} className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/30 text-primary">
                  <w.i className="h-4 w-4" />
                </span>
                <span className="pt-1.5 text-sm font-semibold">{w.t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={150}>
          <div className="relative rounded-3xl bg-navy-glow p-8 shadow-float">
            <div className="grid grid-cols-3 gap-3 text-center text-xs text-navy-foreground">
              {["Customer Portal", "Driver App", "Ops Dashboard"].map((x) => (
                <div key={x} className="rounded-xl border border-navy-border bg-navy-2 p-3">
                  {x}
                </div>
              ))}
            </div>
            <div className="mx-auto my-4 h-8 w-px bg-signal" />
            <div className="rounded-2xl border border-signal/40 bg-navy-2 p-5 text-center text-navy-foreground">
              <Sparkles className="mx-auto h-5 w-5 text-signal" />
              <p className="mt-2 font-display font-semibold">Your Logistics Platform</p>
              <p className="text-xs text-navy-muted">Business rules · Workflows · Data</p>
            </div>
            <div className="mx-auto my-4 h-8 w-px bg-signal" />
            <div className="grid grid-cols-4 gap-3 text-center text-[11px] text-navy-muted">
              {["Accounting", "GPS", "ERP", "Email"].map((x) => (
                <div key={x} className="rounded-lg border border-navy-border p-2">
                  {x}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const steps = [
  {
    t: "Discover",
    d: "Understand your operations, challenges, requirements, and goals.",
    i: Search,
  },
  {
    t: "Design",
    d: "Plan workflows, system architecture, data structure, and user experience.",
    i: PenTool,
  },
  { t: "Develop", d: "Build, integrate, test, and deliver your custom solution.", i: Code2 },
  { t: "Scale", d: "Deploy, maintain, optimize, and continuously improve.", i: Rocket },
];

function Process() {
  return (
    <section id="process" className="bg-navy-glow py-24 text-navy-foreground">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader
          dark
          eyebrow="How we work"
          title="From Business Challenges to Powerful Software."
        />
        <div className="relative grid gap-6 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-navy-border md:block" />
          {steps.map((s, idx) => (
            <Reveal key={s.t} delay={idx * 120}>
              <div className="relative">
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-signal text-signal-foreground shadow-glow">
                  <s.i className="h-6 w-6" />
                </span>
                <p className="mt-6 text-xs font-semibold text-signal">0{idx + 1}</p>
                <h3 className="mt-1 text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-navy-muted">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const integrations = [
  { t: "QuickBooks integration", i: Calculator },
  { t: "Payment gateways", i: CreditCard },
  { t: "1099 tax preparation & filing workflows", i: Calculator },
  { t: "Descartes MacroPoint tracking", i: MapPin },
  { t: "CRM", i: Contact },
  { t: "Automated notifications", i: Bell },
  { t: "Cloud infrastructure", i: Cloud },
  { t: "Data synchronization", i: RefreshCw },
];

function Integrations() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader
          eyebrow="Integrations & automation"
          title="Connect Your Entire Logistics Ecosystem."
          text="We connect your software with the business applications, tracking services, accounting systems and communication tools you already rely on."
        />
        <Reveal>
          <div className="relative mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
            <div className="grid gap-3">
              {integrations.slice(0, 4).map((x) => (
                <Chip key={x.t} {...x} />
              ))}
            </div>
            <div className="mx-auto grid h-40 w-40 place-items-center rounded-full bg-navy text-center text-navy-foreground shadow-float ring-8 ring-accent/30">
              <div>
                <Navigation className="mx-auto h-7 w-7 text-signal" />
                <p className="mt-2 font-display text-sm font-semibold">
                  Central
                  <br />
                  Platform
                </p>
              </div>
            </div>
            <div className="grid gap-3">
              {integrations.slice(4).map((x) => (
                <Chip key={x.t} {...x} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Chip({ t, i: I }: { t: string; i: typeof Plug }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-card transition hover:border-primary/30">
      <I className="h-4 w-4 text-primary" />
      <span className="text-sm font-medium">{t}</span>
      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" />
    </div>
  );
}

const industries = [
  { t: "Freight & Cargo", i: Ship },
  { t: "Transportation", i: Truck },
  { t: "Courier & Delivery", i: Bike },
  { t: "Fleet Operations", i: Gauge },
  { t: "Warehousing", i: Boxes },
  { t: "Supply Chain", i: Network },
  { t: "Distribution", i: Factory },
];

function Industries() {
  return (
    <section id="industries" className="bg-secondary/60 py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader
          eyebrow="Industries"
          title="Technology Solutions for Every Part of Logistics."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {industries.map((x, idx) => (
            <Reveal key={x.t} delay={(idx % 4) * 70}>
              <div className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition hover:bg-primary hover:text-primary-foreground">
                <x.i className="h-6 w-6 text-primary transition group-hover:text-accent" />
                <span className="font-display font-semibold">{x.t}</span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={210}>
            <a
              href="#contact"
              className="flex h-full items-center justify-between rounded-2xl bg-accent p-5 font-display font-semibold text-accent-foreground"
            >
              Your industry? <ArrowRight className="h-5 w-5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const dieseltechModules = [
  "Loads & dispatch",
  "Carrier network",
  "Lane Maker & Truck Board",
  "Invoicing & Quick Pay",
  "QuickBooks sync",
  "Live driver tracking",
  "Agent leaderboard & pay",
  "1099 e-filing",
];
const flow = ["Book", "Cover", "Track", "Invoice", "Sync", "1099"];

function Work() {
  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeader eyebrow="Our work" title="Built for Real Business Operations." />
        <Reveal>
          <article className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-card lg:grid-cols-2">
            <div className="p-8 sm:p-10">
              <span className="rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold">
                Freight Brokerage
              </span>
              <h3 className="mt-4 text-3xl font-semibold">Dieseltech</h3>
              <p className="mt-3 text-muted-foreground">
                A freight brokerage TMS that runs the whole desk — customers, carriers, loads,
                documents, invoicing and QuickBooks in one system, with role-based access for
                brokers, dispatch and accounting.
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-2">
                {dieseltechModules.map((m) => (
                  <li key={m} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary" /> {m}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                Discuss a similar project <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="bg-navy-glow p-8 text-navy-foreground sm:p-10">
              <p className="text-xs uppercase tracking-[0.2em] text-signal">Desk workflow</p>
              <ol className="mt-5 flex flex-wrap items-center gap-2">
                {flow.map((f, i) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="rounded-lg border border-navy-border bg-navy-2 px-3 py-2 text-sm">
                      {f}
                    </span>
                    {i < flow.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-navy-muted" />}
                  </li>
                ))}
              </ol>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  ["Brokers", Building2],
                  ["Dispatch", Truck],
                  ["Accounting", Calculator],
                ].map(([t, I]) => {
                  const Icon = I as typeof Truck;
                  return (
                    <div key={t as string} className="rounded-xl bg-navy-2 p-4">
                      <Icon className="h-5 w-5 text-signal" />
                      <p className="mt-2 text-sm font-semibold">{t as string}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-6 rounded-xl border border-navy-border p-4 text-sm text-navy-muted">
                <ShieldCheck className="mb-2 h-5 w-5 text-signal" />
                Credit checks at booking, missing-POD reminders, auto-generated confirmations, BOLs
                and remittance PDFs.
              </div>
            </div>
          </article>
        </Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {["Fleet operations platform", "Warehouse & inventory system"].map((p, i) => (
            <Reveal key={p} delay={i * 100}>
              <div className="rounded-2xl border border-dashed border-input bg-secondary/50 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Placeholder project
                </p>
                <h3 className="mt-2 text-lg font-semibold">{p}</h3>
                <p className="mt-1 text-sm text-muted-foreground">Case study coming soon.</p>
                <div className="mt-4">
                  <MiniPreview variant={i} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contact" className="px-5 pb-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy-glow p-8 sm:p-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-semibold text-navy-foreground sm:text-5xl">
              Talk to us. Ask for a walkthrough.
            </h2>
            <p className="mt-5 text-lg text-navy-muted">
              Stop by the stall or scan a QR — we’ll show the desk live and talk about fitting it to
              your operation.
            </p>
            <div className="mt-8 space-y-4 text-base text-navy-foreground sm:text-lg">
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="flex items-center gap-3 transition hover:text-signal"
              >
                <Phone className="h-5 w-5 text-signal" /> {CONTACT_PHONE}
              </a>
              <a
                href={CONTACT_WEB}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition hover:text-signal"
              >
                <Globe className="h-5 w-5 text-signal" /> eazisols.com
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 transition hover:text-signal"
              >
                <Mail className="h-5 w-5 text-signal" /> {CONTACT_EMAIL}
              </a>
              <p className="flex items-center gap-3 font-semibold text-signal">
                <Check className="h-5 w-5" /> Ask for a walkthrough
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col items-center rounded-2xl border border-navy-border bg-navy-2/60 p-5 text-center">
              <img
                src={qrSrc(CONTACT_VCARD, 168)}
                alt="QR code with Eazisols contact vCard: phone, email, and website"
                width={168}
                height={168}
                className="rounded-lg bg-white p-2"
              />
              <p className="mt-4 font-display text-base font-semibold text-navy-foreground">
                Contact card
              </p>
              <p className="mt-1 text-sm text-navy-muted">
                Scan to save phone, email &amp; website
              </p>
            </div>
            <div className="flex flex-col items-center rounded-2xl border border-navy-border bg-navy-2/60 p-5 text-center">
              <img
                src={qrSrc(WHATSAPP_URL, 168)}
                alt="QR code to WhatsApp chat with Eazisols"
                width={168}
                height={168}
                className="rounded-lg bg-white p-2"
              />
              <p className="mt-4 flex items-center gap-2 font-display text-base font-semibold text-navy-foreground">
                <MessageCircle className="h-4 w-4 text-signal" /> WhatsApp
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-1 text-sm text-signal hover:underline"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols: [string, { label: string; href: string }[]][] = [
    [
      "Services",
      [
        { label: "Custom Development", href: CONTACT_PAGE },
        { label: "Integrations", href: CONTACT_PAGE },
        { label: "Modernization", href: CONTACT_PAGE },
        { label: "Support", href: CONTACT_PAGE },
      ],
    ],
    [
      "Solutions",
      [
        { label: "TMS", href: CONTACT_PAGE },
        { label: "Fleet Management", href: CONTACT_PAGE },
        { label: "WMS", href: CONTACT_PAGE },
        { label: "Logistics ERP", href: CONTACT_PAGE },
      ],
    ],
    [
      "Industries",
      [
        { label: "Freight & Cargo", href: CONTACT_PAGE },
        { label: "Courier", href: CONTACT_PAGE },
        { label: "Warehousing", href: CONTACT_PAGE },
        { label: "Supply Chain", href: CONTACT_PAGE },
      ],
    ],
    [
      "Company",
      [
        { label: "About Us", href: ABOUT_PAGE },
        { label: "Our Work", href: PORTFOLIO_PAGE },
        { label: "Contact", href: CONTACT_PAGE },
      ],
    ],
  ];
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-navy-border p-6 sm:flex-row sm:items-center">
          <p className="font-display text-xl font-semibold">Ready to map out your project?</p>
          <a
            href={CONTACT_PAGE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-semibold text-signal-foreground"
          >
            Ask for a walkthrough <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-6">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-navy-muted">
              Custom software for logistics, transportation, freight, fleet and supply chain
              businesses.
            </p>
            <div className="mt-5 space-y-2 text-sm text-navy-muted">
              <a href={`tel:${CONTACT_PHONE_TEL}`} className="block hover:text-signal">
                {CONTACT_PHONE}
              </a>
              <a
                href={CONTACT_WEB}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-signal"
              >
                eazisols.com
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="block hover:text-signal">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          {cols.map(([h, items]) => (
            <div key={h}>
              <p className="text-sm font-semibold">{h}</p>
              <ul className="mt-4 space-y-2">
                {items.map((i) => (
                  <li key={i.label}>
                    <a
                      href={i.href}
                      target={i.href.startsWith("http") ? "_blank" : undefined}
                      rel={i.href.startsWith("http") ? "noreferrer" : undefined}
                      className="text-sm text-navy-muted hover:text-navy-foreground"
                    >
                      {i.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-14 border-t border-navy-border pt-6 text-xs text-navy-muted">
          © {new Date().getFullYear()} Laneform · Built by Eazisols. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <FeatureShowcase />
        <AgentDemo />
        <ShipmentShowcase />
        <Solutions />
        <Why />
        <Automation />
        <ConnectedOperations />
        <Process />
        <Integrations />
        <Industries />
        <Work />
        <CTA />
      </main>
      <Footer />
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
        className="fixed bottom-24 right-5 z-[60] block h-14 w-14 transition hover:scale-105 max-sm:bottom-[5.75rem] max-sm:right-3"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-full w-full"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#25D366"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"
          />
        </svg>
      </a>
      <HelpChat />
    </>
  );
}
