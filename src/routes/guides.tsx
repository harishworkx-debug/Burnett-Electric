import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CTASection } from "@/components/site/CTASection";
import { JsonLd } from "@/components/site/JsonLd";
import { BUSINESS, IMG } from "@/lib/business";

export const Route = createFileRoute("/guides")({
  head: () => ({
    meta: [
      { title: "Residential Electrical Guides | Burnett Electric Tuscaloosa, AL" },
      { name: "description", content: "Practical electrical safety guides for Tuscaloosa and West Alabama homeowners: panel upgrades, tripping breakers, 200A upgrade costs, and EV charger requirements." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Residential Electrical Guides | Burnett Electric" },
      { property: "og:url", content: `${BUSINESS.domain}/guides` },
      { property: "og:image", content: `${BUSINESS.domain}${IMG.hero}` },
    ],
    links: [{ rel: "canonical", href: `${BUSINESS.domain}/guides` }],
  }),
  component: GuidesIndex,
});

const guides = [
  {
    to: "/guides/signs-home-needs-electrical-panel-upgrade",
    title: "7 Signs Your Home Needs an Electrical Panel Upgrade",
    desc: "Learn how to spot overloaded 100A panels, flickering lights, warm breaker boxes, and outdated fuse panels.",
  },
  {
    to: "/guides/why-circuit-breaker-keeps-tripping",
    title: "Why Does My Circuit Breaker Keep Tripping?",
    desc: "Understand circuit overloads, short circuits, ground faults, and when to call a licensed electrician.",
  },
  {
    to: "/guides/200-amp-panel-upgrade-cost-alabama",
    title: "How Much Does a 200 Amp Panel Upgrade Cost in Alabama?",
    desc: "A transparent breakdown of panel equipment, utility disconnects, permitting, and grounding factors.",
  },
  {
    to: "/guides/ev-charger-installation-home-requirements",
    title: "Level 2 EV Charger Installation: What Your Home Needs",
    desc: "NEC load calculations, 240V dedicated circuits, and panel capacity checks for home EV charging.",
  },
];

function GuidesIndex() {
  return (
    <div className="bg-background text-foreground">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Residential Electrical Guides",
          url: `${BUSINESS.domain}/guides`,
        }}
      />
      <Header />
      <FloatingCTA />

      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-dark" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-white">
          <div className="mb-4">
            <Breadcrumbs items={[{ label: "Guides" }]} />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-dark text-primary text-xs font-semibold uppercase tracking-widest mb-4">
            <BookOpen className="h-3.5 w-3.5" /> Homeowner Resources
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold">Residential Electrical Guides</h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl">
            Clear, practical electrical safety and upgrade guides for homeowners in Tuscaloosa, Northport, Buhl, and West Alabama.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {guides.map((g) => (
            <Link key={g.to} to={g.to as any} className="group p-8 rounded-2xl bg-card border border-border shadow-card hover:border-primary transition flex flex-col justify-between">
              <div>
                <h2 className="font-display font-bold text-xl text-secondary group-hover:text-primary transition">{g.title}</h2>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{g.desc}</p>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary group-hover:text-primary">
                Read Guide <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
