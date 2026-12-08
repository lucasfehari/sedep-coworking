import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { serviceHead } from "@/lib/service-seo";
import { servicePages } from "@/lib/site-data";

const service = servicePages.find((page) => page.slug === "endereco-fiscal-campo-grande")!;

export const Route = createFileRoute("/endereco-fiscal-campo-grande")({
  head: () => serviceHead(service),
  component: EnderecoFiscalRoute,
});

function EnderecoFiscalRoute() {
  return <ServicePage service={service} />;
}
