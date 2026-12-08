import { site } from "./site-data";

export const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const waMessages = {
  general: () => "Olá! Vim pelo site do Sedep Coworking e gostaria de mais informações.",
  plan: (name: string, price: number) =>
    `Olá! Quero contratar o ${name} do Escritório Virtual (${brl(price)}/mês).`,
  room: (room: string, duration: string, price: number) =>
    `Olá! Quero reservar a ${room} por ${duration}, no valor de ${brl(price)}. Quais horários estão disponíveis?`,
  visit: (name: string, date: string, period: string) =>
    `Olá! Meu nome é ${name}. Gostaria de agendar uma visita ao Sedep Coworking${date ? ` no dia ${date}` : ""}, no período da ${period}.`,
  service: (service: string) =>
    `Olá! Vim pelo site do Sedep Coworking e gostaria de informações sobre ${service}.`,
};

// Pronto para Vercel Analytics: chama window.va se estiver presente.
export function track(event: string, props?: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { va?: (...a: unknown[]) => void };
  w.va?.("event", { name: event, data: props });
}
