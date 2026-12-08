import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { serviceHead } from "@/lib/service-seo";
import { servicePages } from "@/lib/site-data";

const service = servicePages.find((page) => page.slug === "sala-de-videoconferencia-audiencias")!;

export const Route = createFileRoute("/sala-de-videoconferencia-audiencias")({
  head: () => serviceHead(service),
  component: SalaDeVideoconferenciaRoute,
});

function SalaDeVideoconferenciaRoute() {
  return <ServicePage service={service} />;
}
