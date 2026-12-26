import { createFileRoute } from "@tanstack/react-router";
import { ServicePageLayout } from "@/components/site/ServicePageLayout";
import { IMG } from "@/lib/business";

export const Route = createFileRoute("/generator-installation-tuscaloosa-al")({
  head: () => ({
    meta: [
      { title: "Generator Installation in Tuscaloosa, AL | Burnett Electric" },
      { name: "description", content: "Residential whole-home generator installations in Tuscaloosa, AL for storm-related backup power." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Generator Installation in Tuscaloosa, AL | Burnett Electric" },
      { property: "og:description", content: "Residential standby generator installations in Tuscaloosa." },
      { property: "og:url", content: "https://www.burnettelectrictuscaloosa.com/generator-installation-tuscaloosa-al" },
      { property: "og:image", content: `https://www.burnettelectrictuscaloosa.com${IMG.home}` },
      { name: "twitter:image", content: `https://www.burnettelectrictuscaloosa.com${IMG.home}` },
    ],
    links: [{ rel: "canonical", href: "https://www.burnettelectrictuscaloosa.com/generator-installation-tuscaloosa-al" }],
  }),
  component: () => (
    <ServicePageLayout
      slug="generator-installation-tuscaloosa-al"
      metaTitle="Generator Installation in Tuscaloosa, AL"
      metaDescription="Professional whole-home generator installation in Tuscaloosa, AL."
      h1="Generator Installation in Tuscaloosa, AL"
      eyebrow="Backup Power Solutions"
      hero={IMG.home}
      intro="Alabama weather can be unpredictable. Protect your home and family with a reliable whole-home standby generator. Burnett Electric provides expert generator sizing, installation, and maintenance in Tuscaloosa, AL."
      benefits={[
        { title: "Automatic Transfer", desc: "Your generator turns on automatically within seconds of a power outage in your Tuscaloosa home." },
        { title: "Whole-Home Power", desc: "We size generators to keep your AC, refrigerator, and essential circuits running perfectly." },
        { title: "Increased Home Value", desc: "A standby generator is a premium addition that increases the resale value of your property." },
        { title: "Residential Backup", desc: "Schedule an expert residential electrician for whole-home backup power." },
        { title: "Expert Installation", desc: "Our licensed electricians handle the concrete pad, electrical connections, and gas coordination." },
        { title: "Routine Maintenance", desc: "We offer ongoing service plans to ensure your generator is always ready for the next storm." },
      ]}
      problems={[
        "Losing power frequently during severe Alabama thunderstorms or hurricanes",
        "Spoiled food in refrigerators and freezers due to prolonged outages",
        "Needing continuous power for critical medical equipment at home",
        "Home routines being disrupted when the grid fails",
        "Manually hauling out a portable generator and dealing with messy gas cans",
        "Worrying about frozen or burst pipes if heating systems fail in winter",
      ]}
      process={[
        { title: "Home Assessment", desc: "Discuss your home's electrical load and a suitable generator location with our electrician." },
        { title: "Custom Sizing", desc: "We recommend the exact wattage and brand that fits your specific backup power needs." },
        { title: "Permitting", desc: "We handle all local permits and coordinate with Tuscaloosa gas and utility companies." },
        { title: "Installation", desc: "We install the transfer switch, set the generator, and perform a full simulated power outage test." },
      ]}
      faqs={[
        { q: "How long does a generator installation take?", a: "Once permits are approved, the physical installation at your Tuscaloosa home typically takes 1 to 2 days." },
        { q: "Do I need a portable or standby generator?", a: "Standby generators offer automatic, seamless power for the whole home. Portable generators require manual setup and fuel management." },
        { q: "Do you service generators after installation?", a: "Yes, we offer preventative maintenance plans to ensure your generator runs flawlessly when you need it most." },
        { q: "Can a generator power my whole house?", a: "Yes, with a properly sized standby generator and automatic transfer switch, your entire home can run as normal." },
      ]}
      related={[
        { to: "/electrical-repairs-tuscaloosa-al", label: "Electrical Repairs" },
        { to: "/wiring-upgrades-tuscaloosa-al", label: "Wiring Upgrades" },
      ]}
          problemImage={IMG.outdoor}
      problemImageAlt="Standby generator and outdoor electrical installation in Tuscaloosa, AL"
    >
      <h2>Standby Generators, Transfer Switches & Installation Factors</h2>
      <p>
        Severe thunderstorms, straight-line winds, and winter ice events across Tuscaloosa County and rural West Alabama frequently knock out overhead utility lines. A properly sized backup power system protects your home's HVAC, refrigeration, medical devices, and well pumps without relying on extension cords.
      </p>
      <h3>Automatic Transfer Switches (ATS) vs. Manual Interlock Kits</h3>
      <ul>
        <li><strong>Whole-Home Automatic Standby Systems:</strong> Permanently installed outside your home and connected to natural gas or propane. When utility power drops, the Automatic Transfer Switch (ATS) isolates your home from the grid and restores power within seconds.</li>
        <li><strong>Manual Transfer Switches & Panel Interlocks:</strong> A cost-effective option for homeowners using a portable generator. We install a dedicated exterior power inlet box and a code-compliant mechanical interlock on your main breaker panel so you can safely power essential circuits without back-feeding utility lines.</li>
      </ul>
      <h3>What Affects Generator Installation Cost?</h3>
      <p>
        Total project cost depends on generator kW capacity (based on an NEC load calculation of your HVAC, water heater, and appliances), distance from the gas meter and main electrical panel, and whether a <a href="/panel-upgrades-tuscaloosa-al">service panel upgrade</a> is needed to accommodate the transfer switch. We provide a firm, itemized quote after an on-site assessment.
      </p>
    </ServicePageLayout>
  ),
});
