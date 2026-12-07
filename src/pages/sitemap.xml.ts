import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
export const GET: APIRoute = async ({ site }) => {
  const urls =
    import.meta.env.MODE === "release"
      ? [
          "/",
          "/sobre/",
          "/psicoterapia/",
          "/primeira-sessao/",
          "/reflexoes/",
          "/contato/",
          "/privacidade/",
          ...(
            await getCollection(
              "reflexoes",
              ({ data }) => data.approved && !data.demo,
            )
          ).map(({ data }) => "/reflexoes/" + data.slug + "/"),
        ]
      : [];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls
        .map((path) => "<url><loc>" + new URL(path, site).href + "</loc></url>")
        .join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
