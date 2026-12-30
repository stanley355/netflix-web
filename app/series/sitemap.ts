
import { tmdbApi } from "@/lib/api";
import { env } from "@/lib/env";
import type { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

const BASE_URL = env.NEXT_PUBLIC_HOST_URL;

export async function generateSitemaps() {
  return Array.from({ length: 500 }, (_, index) => ({
    id: index + 1,
  }));
}

export default async function sitemap(props: {
  id: Promise<number>;
}): Promise<MetadataRoute.Sitemap> {
  const pageNumber = Number(await props.id) || 1;

  try {
    const discoverSeroes = await tmdbApi.discoverSeries({ page: pageNumber });
    const series = discoverSeroes?.data;

    if (Array.isArray(series?.results) && series.results.length > 0) {
      return series.results.map((series) => {
        const parsedDate = series.first_air_date
          ? new Date(series.first_air_date)
          : null;
        const isValidDate = parsedDate && !Number.isNaN(parsedDate.getTime());

        return {
          url: `${BASE_URL}/series/${series.id}`,
          ...(isValidDate ? { lastModified: parsedDate } : {}),
        };
      });
    }
    return [{ url: `${BASE_URL}/series` }];
  } catch (err) {
    console.error(err);
    return [{ url: `${BASE_URL}/series` }];
  }
}
