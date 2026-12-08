import { PENDENTE, plans, rooms, site, type ServicePageData } from "./site-data";

export function serviceOffers(service: ServicePageData) {
  const planOffers = (service.planIds ?? []).flatMap((id) => {
    const plan = plans.find((item) => item.id === id);
    return plan ? [{ name: plan.name, price: plan.price, label: `${plan.name} por mês` }] : [];
  });
  const roomOffers = (service.roomIds ?? []).flatMap((id) => {
    const room = rooms.find((item) => item.id === id);
    return (
      room?.prices.map((price) => ({
        name: room.name,
        price: price.price,
        label: `${room.name}: ${price.label}`,
      })) ?? []
    );
  });
  return [...planOffers, ...roomOffers];
}

export function serviceHead(service: ServicePageData) {
  const path = `/${service.slug}`;
  const pageUrl = `${site.url}${path}`;
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.h1,
    description: service.description,
    serviceType: service.serviceType,
    url: pageUrl,
    provider: {
      "@type": "LocalBusiness",
      name: site.name,
      legalName: site.companyName,
      identifier: { "@type": "PropertyValue", name: "CNPJ", value: site.cnpj },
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
    },
    areaServed: { "@type": "City", name: site.address.city },
    offers: serviceOffers(service).map((offer) => ({
      "@type": "Offer",
      name: offer.label,
      price: offer.price.toFixed(2),
      priceCurrency: "BRL",
      url: pageUrl,
    })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq
      .filter((item) => !item.a.includes(PENDENTE))
      .map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
  };

  return {
    meta: [
      { title: service.title },
      { name: "description", content: service.description },
      { property: "og:title", content: service.title },
      { property: "og:description", content: service.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(serviceLd) },
      { type: "application/ld+json", children: JSON.stringify(faqLd) },
    ],
  };
}
