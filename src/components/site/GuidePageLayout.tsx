import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Phone } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingCTA } from "@/components/site/FloatingCTA";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CTASection } from "@/components/site/CTASection";
import { FAQ } from "@/components/site/FAQ";
import { JsonLd } from "@/components/site/JsonLd";
import { BUSINESS } from "@/lib/business";

export function GuidePageLayout({
  slug,
  title,
  description,
  h1,
  readTime,
  serviceLink,
  serviceLabel,
  faqs,
  children,
}: {
  slug: string;
  title: string;
  description: string;
  h1: string;
  readTime: string;
  serviceLink: string;
  serviceLabel: string;
  faqs: { q: string; a: string }[];
  children: React.ReactNode;
}) {
  const url = `${BUSINESS.domain}/${slug}`;
  return (
    <div className="bg-background text-foreground">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: h1,
            description,
            url,
            author: { "@type": "Organization", name: BUSINESS.name },
            publisher: { "@type": "Organization", name: BUSINESS.name, url: BUSINESS.domain },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${BUSINESS.domain}/` },
              { "@type": "ListItem", position: 2, name: "Electrical Guides", item: `${BUSINESS.domain}/guides` },
              { "@type": "ListItem", position: 3, name: h1, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <Header />
      <FloatingCTA />

      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-dark" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-white">
          <div className="mb-4">
            <Breadcrumbs items={[{ label: "Guides", to: "/guides" }, { label: h1 }]} />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-dark text-primary text-xs font-semibold uppercase tracking-widest mb-4">
            <BookOpen className="h-3.5 w-3.5" /> Homeowner Guide • {readTime}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">{h1}</h1>
          <p className="mt-4 text-lg text-white/80">{description}</p>
        </div>
      </section>

      <article className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 prose prose-lg prose-headings:font-display prose-headings:font-bold prose-headings:text-secondary prose-a:text-primary prose-p:text-muted-foreground prose-li:text-muted-foreground max-w-none">
          {children}

          <div className="not-prose mt-12 p-7 rounded-2xl bg-surface border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary">Need Professional Help?</div>
              <div className="font-display font-bold text-xl text-secondary mt-1">{serviceLabel}</div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to={serviceLink as any} className="inline-flex items-center gap-2 px-5 py-3 rounded-full gradient-primary text-secondary font-semibold text-sm">
                View Service Details <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-secondary text-white font-semibold text-sm">
                <Phone className="h-4 w-4" /> {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </article>

      <section className="py-16 bg-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary mb-8">Frequently Asked Questions</h2>
          <FAQ items={faqs} />
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
