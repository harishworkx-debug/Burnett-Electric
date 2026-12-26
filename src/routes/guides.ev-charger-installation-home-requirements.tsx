import { createFileRoute } from "@tanstack/react-router";
import { GuidePageLayout } from "@/components/site/GuidePageLayout";
import { BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/guides/ev-charger-installation-home-requirements")({
  head: () => ({
    meta: [
      { title: "Level 2 EV Charger Installation: What Your Home Needs | Burnett Electric" },
      { name: "description", content: "Preparing for a home EV charger in Tuscaloosa? Learn about 240V circuits, panel capacity, NEMA 14-50 outlets vs hardwired chargers." },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: `${BUSINESS.domain}/guides/ev-charger-installation-home-requirements` }],
  }),
  component: () => (
    <GuidePageLayout
      slug="guides/ev-charger-installation-home-requirements"
      title="Level 2 EV Charger Installation: What Your Home Needs"
      description="NEC load calculations, 240V dedicated circuits, and panel capacity checks for home EV charging."
      h1="Level 2 EV Charger Installation: What Your Home Needs"
      readTime="3 min read"
      serviceLink="/ev-charger-installation-tuscaloosa-al"
      serviceLabel="EV Charger Installation in Tuscaloosa, AL"
      faqs={[
        { q: "Should I hardwire my EV charger or use a NEMA 14-50 outlet?", a: "Hardwiring is often preferred for 48A–60A charging because it eliminates plug/receptacle heat points and avoids nuisance GFCI trips." },
      ]}
    >
      <h2>1. Dedicated 240V Circuit</h2>
      <p>Level 2 chargers require a dedicated 240V breaker (typically 40A, 50A, or 60A) sized at 125% of the charger's continuous output.</p>
      <h2>2. Electrical Panel Capacity</h2>
      <p>We perform an NEC load calculation on your existing panel. If your 100A panel is full, we can discuss a <a href="/panel-upgrades-tuscaloosa-al">200A upgrade</a> or load-management options.</p>
      <h2>3. Garage Location & Conduit Routing</h2>
      <p>Mounting near your vehicle's charge port minimizes cord strain. Schedule your <a href="/ev-charger-installation-tuscaloosa-al">EV charger installation</a> with our team for a clean, code-compliant setup.</p>
    </GuidePageLayout>
  ),
});
