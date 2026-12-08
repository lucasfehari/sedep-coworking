import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { serviceHead } from "@/lib/service-seo";
import { servicePages } from "@/lib/site-data";

const service = servicePages.find((page) => page.slug === "sala-de-reuniao-campo-grande")!;

export const Route = createFileRoute("/sala-de-reuniao-campo-grande")({
  head: () => serviceHead(service),
  component: SalaDeReuniaoRoute,
});

function SalaDeReuniaoRoute() {
  return <ServicePage service={service} />;
}
