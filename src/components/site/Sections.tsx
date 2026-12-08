import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Button } from "@/components/ui/button";
import {
  facts,
  workstations,
  faq,
  faqSection,
  finalCta,
  footer,
  forense,
  hero,
  locationSection,
  manifesto,
  nav,
  needs,
  PENDENTE,
  photos,
  plans,
  plansSection,
  rooms,
  roomsSection,
  serviceNav,
  shouldShowTestimonials,
  site,
  spaces,
  spacesSection,
  sticky,
  testimonialsSection,
  videoHighlight,
} from "@/lib/site-data";
import { brl, track, waLink, waMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import {
  ActionLink,
  Eyebrow,
  Hairline,
  PhotoFrame,
  PriceRow,
  Reveal,
  Section,
  WaActionLink,
  WaIcon,
} from "./Base";
import { Logo } from "./Header";
import { useVisit } from "./VisitDialog";

export { WaIcon };

export function Hero() {
  return (
    <section id="topo" aria-labelledby="hero-h" className="overflow-hidden bg-ink-900">
      <div className="container-site grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <Reveal className="lg:col-span-6">
          <p className="inline-flex items-center rounded-md border border-hairline-dark px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-on-dark">
            {hero.eyebrow}
          </p>
          <h1 id="hero-h" className="mt-7 max-w-[720px] text-balance !text-on-dark">
            {hero.titleLines[0]} <span className="text-cyan">{hero.titleLines[1]}</span>
          </h1>
          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-on-dark-subtle">{hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="accent">
              <a href="#precos" onClick={() => track("ver_planos", { source: "hero" })}>
                {hero.primary}
              </a>
            </Button>
            <Button asChild size="lg" variant="darkOutline">
              <a
                href={waLink(waMessages.general())}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { source: "hero" })}
              >
                {hero.whatsapp}
              </a>
            </Button>
          </div>
        </Reveal>
        <Reveal index={1} className="relative lg:col-span-6">
          <PhotoFrame
            image={{ ...photos.hero, sizes: "(min-width: 1024px) 50vw, 100vw" }}
            caption="Fachada do Sedep"
            priority
            className="aspect-[4/3] rounded-2xl border border-hairline-dark lg:aspect-[6/5]"
          />
        </Reveal>
      </div>
      <ul aria-label="Resumo" className="container-site grid grid-cols-2 border-t border-hairline-dark lg:grid-cols-4">
        {facts.map((f, i) => (
          <li key={f.label} className={cn("py-7 pr-4 lg:py-8", i % 2 === 1 && "pl-4 lg:pl-0", i >= 2 && "border-t border-hairline-dark lg:border-t-0")}>
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-cyan">{f.label}</p>
            <p className="mt-2 text-[15px] font-semibold leading-snug text-on-dark">{f.value}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Manifesto() {
  return (
    <Section tone="paper" labelledBy="manifesto-h">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-8">
          <Eyebrow>{manifesto.eyebrow}</Eyebrow>
          <h2 id="manifesto-h" className="mt-6 max-w-[850px] text-balance">
            {manifesto.lead} <span className="text-primary">{manifesto.highlight}</span>
          </h2>
        </Reveal>
        <Reveal index={1} className="lg:col-span-4 lg:self-end">
          <p className="max-w-[520px] text-[16px]">{manifesto.text}</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Forense() {
  return (
    <Section tone="brand" labelledBy="forense-h" className="!py-16 lg:!py-20">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <Eyebrow>{forense.eyebrow}</Eyebrow>
          <h2 id="forense-h" className="mt-5">{forense.title}</h2>
        </Reveal>
        <Reveal index={1} className="lg:col-span-6 lg:col-start-7 lg:self-end">
          <p className="max-w-xl text-[17px] text-on-dark">{forense.text}</p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Needs() {
  return (
    <Section labelledBy="needs-h">
      <h2 id="needs-h" className="eyebrow">{needs.eyebrow}</h2>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {needs.items.map((n, i) => (
          <Reveal
            as="li"
            index={i}
            key={n.title}
            className="flex flex-col rounded-2xl border border-hairline bg-paper p-6"
          >
            <span className="tabular text-[13px] font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-5 !text-[21px]">{n.title}</h3>
            <p className="mt-4 flex-1 text-[15px]">{n.text}</p>
            <p className="mt-6 text-[14px] font-medium text-subtle">{n.price}</p>
            <ActionLink href={n.href} className="mt-2">{n.link}</ActionLink>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Spaces() {
  return (
    <Section id="espacos" tone="paper" labelledBy="spaces-h">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <Eyebrow>{spacesSection.eyebrow}</Eyebrow>
          <h2 id="spaces-h" className="mt-5">
            {spacesSection.titleLines[0]}
            <br /> {spacesSection.titleLines[1]}
          </h2>
        </Reveal>
        <ActionLink href="#precos">{spacesSection.allPrices}</ActionLink>
      </div>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="Espaços">
        {spaces.map((s, i) => (
          <Reveal
            as="li"
            index={i}
            key={s.name}
            className="overflow-hidden rounded-2xl border border-hairline bg-ink-800"
          >
            <PhotoFrame image={photos[s.photo]} caption={s.caption} zoom className="aspect-[4/3]" />
            <div className="p-5">
              <h3 className="!text-[21px]">{s.name}</h3>
              <p className="mt-2 min-h-12 text-[14px]">{s.use}</p>
              {s.price && (
                <>
                  <p className="tabular mt-4 text-[14px] font-semibold text-primary">
                    {s.price.label}, {brl(s.price.value)}
                  </p>
                  <WaActionLink
                    className="mt-2"
                    event={`espaco_${s.price.roomId}`}
                    message={waMessages.room(s.name, s.price.label, s.price.value)}
                    ariaLabel={`${spacesSection.reserve}: ${s.name}`}
                  >
                    {spacesSection.reserve}
                  </WaActionLink>
                </>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

export function VideoHighlight() {
  const room = rooms.find((r) => r.id === "video")!;
  const first = room.prices[0]!;
  return (
    <Section labelledBy="video-h">
      <div className="relative isolate min-h-[540px] overflow-hidden rounded-3xl bg-ink-900">
        <PhotoFrame image={photos.videoWide} caption="Sala de videoconferência" overlay="left" className="absolute inset-0 -z-10" />
        <div className="flex min-h-[540px] items-center p-7 sm:p-12 lg:p-16">
          <Reveal className="max-w-[460px]">
            <Eyebrow className="!text-sky">{videoHighlight.eyebrow}</Eyebrow>
            <h2 id="video-h" className="mt-5 !text-on-dark">{videoHighlight.title}</h2>
            <p className="mt-6 text-on-dark">{videoHighlight.text}</p>
            <Button asChild variant="accent" size="lg" className="mt-8">
              <a
                href={waLink(waMessages.room(room.name, first.label, first.price))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { source: "destaque_video" })}
              >
                {videoHighlight.link}
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function Plans() {
  return (
    <Section id="planos" tone="paper" labelledBy="plans-h">
      <Reveal className="max-w-3xl">
        <Eyebrow>{plansSection.eyebrow}</Eyebrow>
        <h2 id="plans-h" className="mt-5">{plansSection.title}</h2>
      </Reveal>
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {plans.map((p, i) => (
          <Reveal
            as="li"
            index={i}
            key={p.id}
            className={cn(
              "flex flex-col rounded-3xl border bg-ink-800 p-7 sm:p-9",
              p.featured ? "border-primary" : "border-hairline",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="eyebrow">{p.name}</h3>
              {p.featured && <p className="eyebrow !text-subtle">{plansSection.fiscal}</p>}
            </div>
            <p className="mt-8 flex flex-wrap items-baseline gap-x-3">
              <span className="tabular text-[42px] font-bold leading-none tracking-tight text-heading">{brl(p.price)}</span>
              <span className="text-[13px] text-subtle">{plansSection.perMonth}</span>
            </p>
            <ul className="mt-8 flex-1 border-t border-hairline">
              {p.items.map((it) => (
                <li key={it} className="border-b border-hairline py-3.5 text-[15px]">{it}</li>
              ))}
            </ul>
            <Button asChild variant={p.featured ? "default" : "outline"} className="mt-8 self-start">
              <a
                href={waLink(waMessages.plan(p.name, p.price))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${plansSection.cta}: ${p.name}`}
                onClick={() => track("plano_contratar", { plano: p.id })}
              >
                {plansSection.cta}
              </a>
            </Button>
          </Reveal>
        ))}
      </ul>
      <div className="mt-10 rounded-2xl border border-hairline bg-paper p-6 lg:p-8">
        <h3>{workstations.title}</h3>
        <dl className="mt-4">
          {workstations.items.map((w) => (
            <PriceRow key={w.label} label={w.label} price={w.price} />
          ))}
        </dl>
        <p className="mt-3 text-[14px] text-subtle">{workstations.note}</p>
      </div>
    </Section>
  );
}

const selectCls =
  "max-w-full cursor-pointer appearance-none border-0 border-b-2 border-primary bg-transparent px-0 pb-0.5 font-bold text-heading underline-offset-8 focus-visible:outline-1 focus-visible:outline-primary [&>option]:bg-paper [&>option]:font-sans [&>option]:text-base";

export function RoomSimulator() {
  const [roomId, setRoomId] = useState(rooms[0]!.id);
  const room = rooms.find((r) => r.id === roomId)!;
  const [pi, setPi] = useState(0);
  const price = room.prices[Math.min(pi, room.prices.length - 1)]!;
  return (
    <Section id="precos" tone="ink-700" labelledBy="salas-h">
      <Reveal className="max-w-3xl">
        <Eyebrow>{roomsSection.eyebrow}</Eyebrow>
        <h2 id="salas-h" className="mt-5">{roomsSection.title}</h2>
      </Reveal>

      <div id="salas" className="mt-12 rounded-3xl border border-hairline bg-paper p-6 sm:p-10">
        <p className="text-[23px] font-semibold leading-[1.6] tracking-tight text-heading sm:text-[30px]">
          {roomsSection.sentenceStart}{" "}
          <label className="sr-only" htmlFor="sim-room">{roomsSection.roomLabel}</label>
          <select
            id="sim-room"
            className={selectCls}
            value={roomId}
            onChange={(e) => {
              setRoomId(e.target.value);
              setPi(0);
            }}
          >
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>{" "}
          {roomsSection.sentenceMid}{" "}
          <label className="sr-only" htmlFor="sim-dur">{roomsSection.durationLabel}</label>
          <select id="sim-dur" className={selectCls} value={pi} onChange={(e) => setPi(Number(e.target.value))}>
            {room.prices.map((p, i) => (
              <option key={p.label} value={i}>{p.label}</option>
            ))}
          </select>
          .
        </p>
        <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p aria-live="polite" className="tabular text-[42px] font-bold leading-none tracking-tight text-primary">
            {brl(price.price)}
          </p>
          <Button asChild size="lg">
            <a
              href={waLink(waMessages.room(room.name, price.label, price.price))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("sala_reservar", { sala: room.id, horas: price.hours })}
            >
              {roomsSection.cta}
            </a>
          </Button>
        </div>
      </div>

      <h3 className="sr-only">{roomsSection.tableTitle}</h3>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {rooms.map((r, i) => (
          <Reveal index={i} key={r.id} className="rounded-2xl border border-hairline bg-paper p-6">
            <h4 className="text-[22px]">{r.name}</h4>
            <Eyebrow className="mt-3">{r.capacity}</Eyebrow>
            <dl className="mt-6 border-t border-hairline">
              {r.prices.map((p) => (
                <PriceRow key={p.label} label={p.label} price={p.price} />
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  if (!shouldShowTestimonials(site.showTestimonials, site.testimonials.length)) return null;
  const t = site.testimonials[i]!;
  const n = site.testimonials.length;
  return (
    <Section tone="paper" labelledBy="dep-h">
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="dep-h" className="eyebrow">{testimonialsSection.eyebrow}</h2>
        <figure className="mt-10" aria-live="polite">
          <blockquote className="text-[24px] font-semibold leading-[1.4] tracking-tight text-heading sm:text-[30px]">“{t.quote}”</blockquote>
          <figcaption className="eyebrow mt-8">{t.name}, {t.role}</figcaption>
        </figure>
        <div className="mt-10 flex justify-center gap-6">
          <Button variant="outline" size="sm" onClick={() => setI((i - 1 + n) % n)} aria-label="Depoimento anterior">←</Button>
          <span className="tabular self-center text-[13px] text-subtle">{i + 1} / {n}</span>
          <Button variant="outline" size="sm" onClick={() => setI((i + 1) % n)} aria-label="Próximo depoimento">→</Button>
        </div>
      </div>
    </Section>
  );
}

export function Location() {
  const q = encodeURIComponent(site.address.full);
  const rows = [
    `${site.address.district}, ${site.address.city}/${site.address.state}`,
    `CEP ${site.address.zip}`,
    site.address.reference,
  ];
  return (
    <Section id="localizacao" tone="paper" labelledBy="loc-h">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="overflow-hidden rounded-3xl border border-hairline bg-ink-700 p-2 lg:col-span-7">
          <iframe
            title={`Mapa: ${site.name}, ${site.address.full}`}
            src={`https://www.google.com/maps?q=${q}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[340px] w-full rounded-2xl lg:h-full lg:min-h-[480px]"
          />
        </div>
        <Reveal className="lg:col-span-5">
          <Eyebrow>{locationSection.eyebrow}</Eyebrow>
          <h2 id="loc-h" className="mt-5">{locationSection.title}</h2>
          <address className="mt-8 border-t border-hairline not-italic">
            {rows.map((r) => (
              <p key={r} className="border-b border-hairline py-3.5 text-[15px]">{r}</p>
            ))}
            <p className="flex justify-between gap-4 border-b border-hairline py-3.5 text-[15px]">
              <span className="text-subtle">{locationSection.hoursLabel}</span>
              <span className="text-right">{site.hours}</span>
            </p>
            <p className="flex items-center justify-between gap-4 border-b border-hairline py-3.5 text-[15px]">
              <span className="text-subtle">{locationSection.whatsappLabel}</span>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="tabular inline-flex min-h-11 items-center font-semibold text-heading hover:text-primary">
                {site.whatsapp.display}
              </a>
            </p>
          </address>
          <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:gap-8">
            <ActionLink external href={`https://www.google.com/maps/search/?api=1&query=${q}`}>
              {locationSection.maps}
            </ActionLink>
            <ActionLink external href={`https://waze.com/ul?ll=${site.address.lat},${site.address.lng}&navigate=yes`}>
              {locationSection.waze}
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function FaqList({ items, id }: { items: { q: string; a: string }[]; id: string }) {
  return (
    <AccordionPrimitive.Root type="single" collapsible className="border-t border-hairline">
      {items.map((f, i) => (
        <AccordionPrimitive.Item key={f.q} value={`${id}-${i}`} className="border-b border-hairline">
          <AccordionPrimitive.Header asChild>
            <h3 className="!text-[18px] lg:!text-[20px]">
              <AccordionPrimitive.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-semibold text-heading transition-colors hover:text-primary">
                {f.q}
                <Plus className="size-5 shrink-0 text-primary group-data-[state=open]:hidden" strokeWidth={1.5} aria-hidden="true" />
                <Minus className="hidden size-5 shrink-0 text-primary group-data-[state=open]:block" strokeWidth={1.5} aria-hidden="true" />
              </AccordionPrimitive.Trigger>
            </h3>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <p className="max-w-2xl pb-6 text-[15px]">{f.a}</p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}

export function Faq() {
  return (
    <Section id="duvidas" tone="ink-700" labelledBy="faq-h">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow>{faqSection.eyebrow}</Eyebrow>
          <h2 id="faq-h" className="mt-5">{faqSection.title}</h2>
        </Reveal>
        <div className="rounded-3xl border border-hairline bg-paper p-6 sm:p-8 lg:col-span-8">
          <FaqList items={faq} id="home" />
        </div>
      </div>
    </Section>
  );
}

export function FinalCta() {
  const visit = useVisit();
  return (
    <section aria-labelledby="cta-h" className="relative isolate bg-ink-900">
      <PhotoFrame image={photos.recepcao} caption="Recepção do Sedep" overlay="deep" className="absolute inset-0 -z-10" />
      <div className="container-site section-y flex flex-col items-center text-center">
        <h2 id="cta-h" className="!text-on-dark">
          {finalCta.titleLines[0]}
          <br /> {finalCta.titleLines[1]}
        </h2>
        <p className="mt-6 text-on-dark">{finalCta.text}</p>
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button variant="accent" size="lg" onClick={() => visit("cta_final")}>{finalCta.visit}</Button>
          <Button asChild variant="darkOutline" size="lg">
            <a href={waLink(waMessages.general())} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "cta_final" })}>
              {finalCta.whatsapp}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const linkCls = "inline-flex min-h-11 items-center text-[14px] text-on-dark-subtle transition-colors hover:text-sky";
  return (
    <footer className="bg-ink-900 pb-28 pt-20 text-on-dark-subtle lg:pb-12">
      <div className="container-site grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-6 text-[14px] text-on-dark">{site.legalLabel}</p>
          <p className="mt-3 text-[14px]">{site.address.full}</p>
        </div>
        <nav aria-labelledby="f-nav">
          <h2 id="f-nav" className="eyebrow !text-sky">{footer.navTitle}</h2>
          <ul className="mt-4">
            {nav.map((n) => (
              <li key={n.label}><a href={n.href} className={linkCls}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="f-serv">
          <h2 id="f-serv" className="eyebrow !text-sky">{footer.servicesTitle}</h2>
          <ul className="mt-4">
            {serviceNav.map((n) => (
              <li key={n.label}><a href={n.href} className={linkCls}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow !text-sky">{footer.contactTitle}</h2>
          <ul className="mt-4 space-y-1 text-[14px]">
            <li>
              WhatsApp:{" "}
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={linkCls}>{site.whatsapp.display}</a>
            </li>
            <li>
              Telefone:{" "}
              <a href={`tel:${site.phone.number}`} className={linkCls}>{site.phone.display}</a>
            </li>
            <li>
              E-mail:{" "}
              <a href={`mailto:${site.email}`} className={linkCls}>{site.email}</a>
            </li>
            <li className="py-2"><a className="inline-flex min-h-11 items-center hover:text-sky" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram: @sedepcoworking</a></li>
            <li className="py-2">Horário: {site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="container-site mt-16">
        <Hairline tone="dark" />
        <div className="flex flex-col gap-2 pt-6 text-[13px] lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1">
            <p>Razão social: {site.companyName}</p>
            <p>CNPJ: {site.cnpj}</p>
            <p>© {new Date().getFullYear()} {site.name}</p>
          </div>
          <p className="flex flex-wrap gap-x-6">
            <a href={site.url} className="inline-flex min-h-11 items-center hover:text-sky">sedep.com.br</a>
            <span className="inline-flex min-h-11 items-center">{footer.privacy} {PENDENTE}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function StickyActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <a
        href={waLink(waMessages.general())}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", { source: "flutuante" })}
        aria-label="Falar no WhatsApp"
        className={cn(
          "fixed bottom-6 right-6 z-30 hidden size-12 items-center justify-center rounded-full border border-primary bg-primary text-on-dark transition-[opacity,background-color,color] duration-300 hover:bg-sky hover:text-ink-900 lg:flex",
          show ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        tabIndex={show ? 0 : -1}
      >
        <WaIcon className="size-6" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-hairline-dark bg-ink-900 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
        <Button asChild variant="accent">
          <a href={waLink(waMessages.general())} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { source: "barra_mobile" })}>
            {sticky.whatsapp}
          </a>
        </Button>
        <Button asChild variant="darkOutline">
          <a href="/#precos" onClick={() => track("ver_planos", { source: "barra_mobile" })}>{sticky.prices}</a>
        </Button>
      </div>
    </>
  );
}
