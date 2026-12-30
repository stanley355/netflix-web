import { env } from "@/lib/env";

export const dynamic = "force-dynamic";
const BASE_URL = env.NEXT_PUBLIC_HOST_URL;
export async function GET() {
  const sitemapUrls = [
    `${BASE_URL}/sitemap.xml`,
    ...Array.from({ length: 500 }).map(
      (_, index) => `${BASE_URL}/movies/sitemap/${index + 1}.xml`,
    ),
    ...Array.from({ length: 500 }).map(
      (_, index) => `${BASE_URL}/series/sitemap/${index + 1}.xml`,
    ),
  ];

  const lastMod = new Date();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://sitemaps.org">
  ${sitemapUrls
    .map(
      (url) => `
    <sitemap>
      <loc>${url}</loc>
      <lastmod>${lastMod.toISOString()}</lastmod>
    </sitemap>`,
    )
    .join("")}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
