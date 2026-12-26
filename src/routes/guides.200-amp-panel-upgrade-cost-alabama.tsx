import { createFileRoute } from "@tanstack/react-router";
import { GuidePageLayout } from "@/components/site/GuidePageLayout";
import { BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/guides/200-amp-panel-upgrade-cost-alabama")({
  head: () => ({
    meta: [
      { title: "How Much Does a 200 Amp Panel Upgrade Cost in Alabama? | Burnett Electric" },
      { name: "description", content: "Learn what affects the cost of a 200 amp electrical panel upgrade in Tuscaloosa and West Alabama: permits, meter base, grounding, and labor." },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: `${BUSINESS.domain}/guides/200-amp-panel-upgrade-cost-alabama` }],
  }),
  component: () => (
    <GuidePageLayout
      slug="guides/200-amp-panel-upgrade-cost-alabama"
      title="How Much Does a 200 Amp Panel Upgrade Cost in Alabama?"
      description="A transparent breakdown of panel equipment, utility disconnects, permitting, and grounding factors."
      h1="How Much Does a 200 Amp Panel Upgrade Cost in Alabama?"
      readTime="4 min read"
      serviceLink="/panel-upgrades-tuscaloosa-al"
      serviceLabel="Electrical Panel Upgrades in Tuscaloosa, AL"
      faqs={[
        { q: "Does a 200A panel upgrade require a permit?", a: "Yes. Municipal permits and inspections, plus Alabama Power disconnect/reconnect coordination, are required for service heavy-ups." },
        { q: "How long is power off during a panel upgrade?", a: "Typically 4 to 8 hours in a single day, with power restored the same evening after inspection." },
      ]}
    >
      <h2>Key Factors That Determine Panel Upgrade Cost</h2>
      <ul>
        <li><strong>Panel Brand & Breaker Requirements:</strong> Modern NEC codes often require AFCI and GFCI breakers for living areas, kitchens, and bedrooms.</li>
        <li><strong>Meter Base & Service Mast Condition:</strong> If your exterior meter base or weatherhead is corroded or undersized for 200A, it must be replaced alongside the panel.</li>
        <li><strong>Grounding & Bonding:</strong> Current code requires dual 8-foot copper ground rods and proper water-pipe bonding.</li>
        <li><strong>Permits & Utility Coordination:</strong> City of Tuscaloosa or Northport inspection fees and Alabama Power coordination.</li>
      </ul>
      <p>Request an on-site assessment for a firm, itemized quote on your <a href="/panel-upgrades-tuscaloosa-al">200A panel upgrade</a>.</p>
    </GuidePageLayout>
  ),
});
