import { tmdbApi } from "@/lib/api";
import { env } from "@/lib/env";

const BASE_URL = env.NEXT_PUBLIC_HOST_URL;
export async function GET() {
  const discoverMovies = await tmdbApi.discoverMovies();
  const movieSitemaps = discoverMovies?.data;

  const sitemapUrls = [
    `${BASE_URL}/sitemap.xml`,
    ...Array.from({ length: movieSitemaps?.total_pages ?? 1 }).map(
      (_, index) => `${BASE_URL}/movies/sitemap/${index + 1}.xml`,
    ),
  ];

  const lastMod = new Date(movieSitemaps?.results[0].release_date ?? "");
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
