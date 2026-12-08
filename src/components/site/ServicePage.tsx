import { Button } from "@/components/ui/button";
import { photos, plans, plansSection, rooms, serviceUi, type ServicePageData } from "@/lib/site-data";
import { brl, track, waLink, waMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Eyebrow, PhotoFrame, Reveal, Section } from "./Base";
import { Header } from "./Header";
import { FaqList, Footer, StickyActions } from "./Sections";
import { VisitProvider } from "./VisitDialog";

export function ServicePage({ service }: { service: ServicePageData }) {
  const selectedPlans = plans.filter((plan) => service.planIds?.includes(plan.id));
  const selectedRooms = rooms.filter((room) => service.roomIds?.includes(room.id));
  const generalMessage = waMessages.service(service.serviceType);

  return (
    <VisitProvider>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
      >
        {serviceUi.skip}
      </a>
      <Header />
      <main id="conteudo">
        <section aria-labelledby="service-h" className="overflow-hidden bg-ink-800">
          <div className="container-site grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
            <Reveal className="lg:col-span-6">
              <Eyebrow>{service.eyebrow}</Eyebrow>
              <h1 id="service-h" className="mt-6 text-balance">{service.h1}</h1>
              <p className="mt-7 max-w-xl text-[17px]">{service.intro}</p>
              <Button asChild size="lg" className="mt-9">
                <a
                  href={waLink(generalMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track("whatsapp_click", { source: service.slug })}
                >
                  {serviceUi.ctaButton}
                </a>
              </Button>
            </Reveal>
            <Reveal index={1} className="lg:col-span-6">
              <PhotoFrame
                image={{ ...photos[service.photo], sizes: "(min-width: 1024px) 50vw, 100vw" }}
                caption={service.serviceType}
                priority
                className="aspect-[4/3] rounded-3xl lg:aspect-[6/5]"
              />
            </Reveal>
          </div>
        </section>

        <Section tone="paper" labelledBy="service-prices">
          <Reveal className="max-w-3xl">
            <Eyebrow>{serviceUi.pricingEyebrow}</Eyebrow>
            <h2 id="service-prices" className="mt-5">{serviceUi.pricingTitle}</h2>
          </Reveal>
          {selectedPlans.length > 0 && (
            <ul className={cn("mt-12 grid gap-5", selectedPlans.length > 1 && "md:grid-cols-2")}>
              {selectedPlans.map((plan, i) => (
                <li
                  key={plan.id}
                  className={cn(
                    "flex flex-col rounded-3xl border bg-ink-800 p-7 sm:p-9",
                    plan.featured ? "border-primary" : "border-hairline",
                    selectedPlans.length === 1 && "max-w-2xl",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="eyebrow">{plan.name}</h3>
                    {plan.featured && <p className="eyebrow !text-subtle">{plansSection.fiscal}</p>}
                  </div>
                  <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
                    <span className="tabular text-[42px] font-bold leading-none tracking-tight text-heading">{brl(plan.price)}</span>
                    <span className="text-[13px] text-subtle">{plansSection.perMonth}</span>
                  </p>
                  <ul className="mt-8 flex-1 border-t border-hairline">
                    {plan.items.map((item) => (
                      <li key={item} className="border-b border-hairline py-3.5 text-[15px]">{item}</li>
                    ))}
                  </ul>
                  <Button asChild variant={plan.featured ? "default" : "outline"} className="mt-8 self-start">
                    <a
                      href={waLink(waMessages.plan(plan.name, plan.price))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${plansSection.cta}: ${plan.name}`}
                      onClick={() => track("plano_contratar", { plano: plan.id, source: service.slug })}
                    >
                      {plansSection.cta}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          )}
          {selectedRooms.map((room) => (
            <div key={room.id} className="mt-12 max-w-4xl rounded-3xl border border-hairline bg-ink-800 p-7 sm:p-9">
              <h3>{room.name}</h3>
              <Eyebrow className="mt-3">{room.capacity}</Eyebrow>
              <dl className="mt-7 border-t border-hairline">
                {room.prices.map((price) => (
                  <div key={price.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 border-b border-hairline py-4 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
                    <dt className="text-[15px]">{price.label}</dt>
                    <dd className="tabular text-[20px] font-bold text-heading">{brl(price.price)}</dd>
                    <dd className="col-span-2 sm:col-span-1">
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={waLink(waMessages.room(room.name, price.label, price.price))}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => track("sala_reservar", { sala: room.id, horas: price.hours, source: service.slug })}
                          aria-label={`${serviceUi.reserve} ${room.name}, ${price.label}, pelo WhatsApp`}
                        >
                          {serviceUi.reserve}
                        </a>
                      </Button>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </Section>

        <Section tone="ink-700" labelledBy="service-faq">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Eyebrow>{serviceUi.faqEyebrow}</Eyebrow>
              <h2 id="service-faq" className="mt-5">{serviceUi.faqTitle}</h2>
            </div>
            <div className="rounded-3xl border border-hairline bg-paper p-6 sm:p-8 lg:col-span-8">
              <FaqList items={service.faq} id={service.slug} />
            </div>
          </div>
        </Section>

        <Section tone="brand" labelledBy="service-cta" className="text-center">
          <div className="mx-auto max-w-3xl">
            <Eyebrow>{serviceUi.ctaEyebrow}</Eyebrow>
            <h2 id="service-cta" className="mt-5">{serviceUi.ctaTitle}</h2>
            <Button asChild variant="accent" size="lg" className="mt-9">
              <a href={waLink(generalMessage)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: `${service.slug}_cta` })}>
                {serviceUi.ctaButton}
              </a>
            </Button>
          </div>
        </Section>
      </main>
      <Footer />
      <StickyActions />
    </VisitProvider>
  );
}
