import { createFileRoute } from "@tanstack/react-router";
import { servicePages } from "@/lib/site-data";

const paths = ["/", ...servicePages.map((service) => `/${service.slug}`)];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        const urls = paths.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
