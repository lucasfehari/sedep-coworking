import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { VisitProvider } from "@/components/site/VisitDialog";
import {
  Faq,
  FinalCta,
  Footer,
  Forense,
  Hero,
  Location,
  Manifesto,
  Needs,
  Plans,
  RoomSimulator,
  Spaces,
  StickyActions,
  Testimonials,
  VideoHighlight,
} from "@/components/site/Sections";
import { faq, PENDENTE, plans, rooms, site } from "@/lib/site-data";

const title = "Sedep Coworking | Escritório virtual e salas em frente ao Fórum de Campo Grande/MS";
const description =
  "Escritório virtual a partir de R$ 170,00/mês, salas por hora e videoconferência para audiências na Rua da Paz, 17, em frente ao Fórum Heitor Medeiros, Campo Grande/MS.";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  legalName: site.companyName,
  identifier: { "@type": "PropertyValue", name: "CNPJ", value: site.cnpj },
  url: site.url,
  telephone: site.phone.number,
  email: site.email,
  openingHours: site.openingHours,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.address.lat, longitude: site.address.lng },
  priceRange: "R$ 60,00 a R$ 1.000,00",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Planos e salas",
    itemListElement: [
      ...plans.map((p) => ({
        "@type": "Offer",
        name: `Escritório Virtual: ${p.name}`,
        price: p.price.toFixed(2),
        priceCurrency: "BRL",
      })),
      ...rooms.flatMap((r) =>
        r.prices.map((p) => ({
          "@type": "Offer",
          name: `${r.name}: ${p.label}`,
          price: p.price.toFixed(2),
          priceCurrency: "BRL",
        })),
      ),
    ],
  },
};
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq
    .filter((f) => !f.a.includes(PENDENTE))
    .map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusiness) },
      { type: "application/ld+json", children: JSON.stringify(faqLd) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <VisitProvider>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Manifesto />
        <Forense />
        <Needs />
        <Spaces />
        <VideoHighlight />
        <Plans />
        <RoomSimulator />
        <Location />
        <Faq />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
      <StickyActions />
    </VisitProvider>
  );
}
