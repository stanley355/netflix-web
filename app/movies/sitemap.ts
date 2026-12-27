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
    const discoverMovies = await tmdbApi.discoverMovies({ page: pageNumber });
    const movies = discoverMovies?.data;

    if (Array.isArray(movies?.results) && movies.results.length > 0) {
      return movies.results.map((movie) => {
        const parsedDate = movie.release_date
          ? new Date(movie.release_date)
          : null;
        const isValidDate = parsedDate && !Number.isNaN(parsedDate.getTime());

        return {
          url: `${BASE_URL}/movies/${movie.id}`,
          ...(isValidDate ? { lastModified: parsedDate } : {}),
        };
      });
    }
    return [{ url: `${BASE_URL}/movies` }];
  } catch (err) {
    console.error(err);
    return [{ url: `${BASE_URL}/movies` }];
  }
}
