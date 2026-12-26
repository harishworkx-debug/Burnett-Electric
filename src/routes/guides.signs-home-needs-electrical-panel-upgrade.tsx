import { createFileRoute } from "@tanstack/react-router";
import { GuidePageLayout } from "@/components/site/GuidePageLayout";
import { BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/guides/signs-home-needs-electrical-panel-upgrade")({
  head: () => ({
    meta: [
      { title: "7 Signs Your Home Needs an Electrical Panel Upgrade | Burnett Electric" },
      { name: "description", content: "Is your breaker box outdated or overloaded? Learn the 7 warning signs your Tuscaloosa home needs a 200A electrical panel upgrade." },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: `${BUSINESS.domain}/guides/signs-home-needs-electrical-panel-upgrade` }],
  }),
  component: () => (
    <GuidePageLayout
      slug="guides/signs-home-needs-electrical-panel-upgrade"
      title="7 Signs Your Home Needs an Electrical Panel Upgrade"
      description="Learn how to spot an overloaded 100A panel, flickering lights, warm breaker boxes, and when to schedule a panel evaluation."
      h1="7 Signs Your Home Needs an Electrical Panel Upgrade"
      readTime="4 min read"
      serviceLink="/panel-upgrades-tuscaloosa-al"
      serviceLabel="Electrical Panel Upgrades in Tuscaloosa, AL"
      faqs={[
        { q: "How long do residential electrical panels last?", a: "Most modern breaker panels last 25 to 40 years, though corrosion, moisture, or obsolete brands may require earlier replacement." },
        { q: "Can I add an EV charger to a 100-amp panel?", a: "Often a 100A panel is already near capacity with HVAC and kitchen appliances. A load calculation determines if a 200A upgrade is needed." },
      ]}
    >
      <h2>1. Breakers Trip Repeatedly</h2>
      <p>If running a microwave, hair dryer, or space heater causes a breaker to trip, your circuits are overloaded or the breaker mechanism is wearing out.</p>
      <h2>2. Your Home Still Uses a 60A or 100A Panel (or Fuse Box)</h2>
      <p>Older Tuscaloosa homes built decades ago were not wired for modern HVAC systems, tankless water heaters, or Level 2 EV chargers.</p>
      <h2>3. Lights Dim or Flicker When Appliances Start</h2>
      <p>Noticeable dimming when your AC compressor kicks on indicates your electrical service is struggling with inrush current.</p>
      <h2>4. You Rely on Extension Cords & Power Strips</h2>
      <p>A shortage of outlets and open breaker spaces often points to an undersized panel.</p>
      <h2>5. Rust, Scorch Marks, or a Warm Panel Cover</h2>
      <p>Moisture intrusion or loose busbar connections create dangerous heat. Have a licensed electrician inspect any warm or buzzing panel immediately.</p>
      <h2>6. Obsolete Panel Brands (Federal Pacific / Zinsco)</h2>
      <p>Certain legacy panels have documented breaker-trip failures and are frequently flagged during home inspections and insurance renewals.</p>
      <h2>7. You Are Planning a Remodel, Workshop, or Generator</h2>
      <p>Adding major loads requires an NEC Article 220 load calculation and often a <a href="/panel-upgrades-tuscaloosa-al">200A service heavy-up</a>.</p>
    </GuidePageLayout>
  ),
});
