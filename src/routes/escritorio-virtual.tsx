import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { serviceHead } from "@/lib/service-seo";
import { servicePages } from "@/lib/site-data";

const service = servicePages.find((page) => page.slug === "escritorio-virtual")!;

export const Route = createFileRoute("/escritorio-virtual")({
  head: () => serviceHead(service),
  component: EscritorioVirtualRoute,
});

function EscritorioVirtualRoute() {
  return <ServicePage service={service} />;
}
