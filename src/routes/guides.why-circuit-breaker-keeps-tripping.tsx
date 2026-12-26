import { createFileRoute } from "@tanstack/react-router";
import { GuidePageLayout } from "@/components/site/GuidePageLayout";
import { BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/guides/why-circuit-breaker-keeps-tripping")({
  head: () => ({
    meta: [
      { title: "Why Does My Circuit Breaker Keep Tripping? | Burnett Electric" },
      { name: "description", content: "Find out why your circuit breaker keeps tripping—overloads, short circuits, ground faults, and when to call a Tuscaloosa electrician." },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: `${BUSINESS.domain}/guides/why-circuit-breaker-keeps-tripping` }],
  }),
  component: () => (
    <GuidePageLayout
      slug="guides/why-circuit-breaker-keeps-tripping"
      title="Why Does My Circuit Breaker Keep Tripping?"
      description="Understand circuit overloads, short circuits, ground faults, and when to call a licensed electrician."
      h1="Why Does My Circuit Breaker Keep Tripping?"
      readTime="3 min read"
      serviceLink="/electrical-repairs-tuscaloosa-al"
      serviceLabel="Electrical Repairs in Tuscaloosa, AL"
      faqs={[
        { q: "Is it safe to keep resetting a tripping breaker?", a: "Resetting once after unplugging a heavy appliance is normal, but repeatedly resetting a breaker that trips immediately can overheat wiring and create a fire hazard." },
        { q: "Can a bad breaker cause nuisance tripping?", a: "Yes. Breakers weaken over time and can trip below their rated amperage, requiring replacement." },
      ]}
    >
      <h2>1. Circuit Overload</h2>
      <p>The most common cause: too many high-wattage devices (space heaters, microwaves, vacuums) drawing power on the same 15A or 20A circuit.</p>
      <h2>2. Short Circuit</h2>
      <p>A hot wire touches a neutral wire or metal box, causing a sudden surge of current and an immediate trip—often accompanied by a pop or burning smell.</p>
      <h2>3. Ground Fault</h2>
      <p>Similar to a short circuit, occurring when a hot wire contacts a ground wire or wet area (common in bathrooms, kitchens, and outdoor outlets).</p>
      <h2>When to Call an Electrician</h2>
      <p>If a breaker trips immediately with everything unplugged, or feels warm to the touch, schedule <a href="/electrical-repairs-tuscaloosa-al">electrical troubleshooting</a> right away.</p>
    </GuidePageLayout>
  ),
});
