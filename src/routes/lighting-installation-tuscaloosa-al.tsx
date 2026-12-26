import { createFileRoute } from "@tanstack/react-router";
import { ServicePageLayout } from "@/components/site/ServicePageLayout";
import { IMG } from "@/lib/business";

export const Route = createFileRoute("/lighting-installation-tuscaloosa-al")({
  head: () => ({
    meta: [
      { title: "Lighting & Ceiling Fan Installation in Tuscaloosa, AL | Burnett Electric" },
      { name: "description", content: "Professional recessed LED lighting, fixtures, and ceiling fan installation in Tuscaloosa, AL. Safe wiring and upfront pricing. Call (205) 634-8185." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Lighting & Ceiling Fan Installation in Tuscaloosa, AL | Burnett Electric" },
      { property: "og:description", content: "Professional indoor lighting, LED retrofits, and ceiling fan installations in Tuscaloosa, AL." },
      { property: "og:url", content: "https://www.burnettelectrictuscaloosa.com/lighting-installation-tuscaloosa-al" },
      { property: "og:image", content: `https://www.burnettelectrictuscaloosa.com${IMG.bulb}` },
      { name: "twitter:image", content: `https://www.burnettelectrictuscaloosa.com${IMG.bulb}` },
    ],
    links: [{ rel: "canonical", href: "https://www.burnettelectrictuscaloosa.com/lighting-installation-tuscaloosa-al" }],
  }),
  component: () => (
    <ServicePageLayout
      slug="lighting-installation-tuscaloosa-al"
      metaTitle="Lighting & Ceiling Fan Installation in Tuscaloosa, AL | Burnett Electric"
      metaDescription="Expert lighting installation, recessed LED cans, and ceiling fan wiring in Tuscaloosa, AL."
      h1="Lighting & Ceiling Fan Installation in Tuscaloosa, AL"
      eyebrow="Brighten Your Home"
      hero={IMG.bulb}
      intro="The right lighting can transform your home. This site provides Tuscaloosa homeowners with expert residential electrical services for residential lighting design, installation, and LED upgrades."
      benefits={[
        { title: "Recessed Lighting", desc: "Sleek, modern can lights that evenly illuminate living rooms, kitchens, and basements in Tuscaloosa." },
        { title: "LED Upgrades", desc: "Switch to energy-efficient LED fixtures that last longer and drastically reduce your energy bills." },
        { title: "Chandelier Installation", desc: "Safe, secure hanging of heavy chandeliers in high-ceiling entryways or dining rooms." },
        { title: "Under-Cabinet Lighting", desc: "Enhance your kitchen's functionality and ambiance with hidden LED strip lighting." },
        { title: "Security Lighting", desc: "Motion-sensor floodlights and perimeter lighting to deter intruders and keep your property safe." },
        { title: "Dimmer Switches", desc: "Set the perfect mood in any room with the installation of smart or traditional dimmer switches." },
      ]}
      problems={[
        "Dark, gloomy rooms that rely on a single, outdated ceiling fixture",
        "High electricity bills from running old incandescent or halogen bulbs",
        "Wanting to install a heavy chandelier but worrying about ceiling support",
        "Lack of task lighting making it difficult to prep food in the kitchen",
        "Feeling unsafe at night due to poor exterior lighting around your home",
        "Flickering lights caused by incompatible dimmer switches",
      ]}
      process={[
        { title: "Design Consultation", desc: "We discuss your aesthetic goals and assess the current wiring in your Tuscaloosa home." },
        { title: "Fixture Selection", desc: "We help you choose the right fixtures, color temperatures, and smart controls." },
        { title: "Clean Installation", desc: "We run new wires if necessary and install the fixtures cleanly, protecting your drywall." },
        { title: "Testing", desc: "We verify everything works perfectly and show you how to use your new dimmers or smart switches." },
      ]}
      faqs={[
        { q: "Can you install recessed lighting in an older home in Tuscaloosa?", a: "Yes, we specialize in retrofitting recessed lighting into older homes. We fish wires carefully to minimize drywall patching." },
        { q: "Are LED lights really worth the upgrade?", a: "Absolutely. LEDs use up to 90% less energy than incandescent bulbs and can last for decades, paying for themselves quickly." },
        { q: "Can I put a ceiling fan where a light fixture currently is?", a: "Usually, yes. However, we must inspect the electrical box to ensure it is 'fan-rated' to support the weight and movement of a ceiling fan." },
        { q: "Do you install smart lighting systems?", a: "Yes, we can install smart switches and fixtures that allow you to control your lighting via smartphone or voice assistants." },
      ]}
      related={[
        { to: "/outdoor-wiring-tuscaloosa-al", label: "Outdoor Wiring" },
        { to: "/electrical-repairs-tuscaloosa-al", label: "Electrical Repairs" },
      ]}
          problemImage={IMG.bulb}
      problemImageAlt="Recessed LED lighting and ceiling fan installation in Tuscaloosa, AL"
    >
      <h2>Recessed Lighting, Ceiling Fans & LED Upgrades</h2>
      <p>
        Properly installed lighting and ceiling fans improve home comfort, lower summer cooling bills, and modernize older rooms. We handle both fixture replacements and new circuit layouts where no existing ceiling box is present.
      </p>
      <h3>What We Install</h3>
      <ul>
        <li><strong>Recessed LED Can & Wafer Lighting:</strong> Clean, low-profile IC-rated LED fixtures for kitchens, living rooms, and hallways—paired with compatible LED dimmer switches to prevent flickering or buzzing.</li>
        <li><strong>Ceiling Fan Bracing & Installation:</strong> Heavy-duty fan-rated ceiling boxes securely anchored to joists so heavy fans run quietly without wobbling.</li>
        <li><strong>Chandeliers, Pendants & Vanity Fixtures:</strong> Safe mounting and balanced wiring for dining rooms, foyers, and bathroom remodels.</li>
        <li><strong>Hardwired Smoke & Carbon Monoxide Detectors:</strong> Interconnected 120V detectors with battery backup to meet current residential safety codes.</li>
      </ul>
    </ServicePageLayout>
  ),
});
