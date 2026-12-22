import { tmdbApi } from "@/lib/api";
import { env } from "@/lib/env";
import type { MetadataRoute } from "next";

const BASE_URL = env.NEXT_PUBLIC_HOST_URL;

export async function generateSitemaps() {
  const movies = await tmdbApi.discoverMovies();

  return Array.from({ length: movies?.total_pages ?? 1 }, (_, index) => ({
    id: index + 1,
  }));
}

export default async function sitemap(props: {
  id: Promise<number>;
}): Promise<MetadataRoute.Sitemap> {
  const pageNumber = Number(await props.id);

  const movies = await tmdbApi.discoverMovies({
    page: pageNumber,
  });

  if (movies?.results) {
    return movies?.results.map((movie) => ({
      url: `${BASE_URL}/movies/${movie.id}`,
      lastModified: new Date(movie.release_date),
    }));
  }

  return [{ url: `${BASE_URL}/movies` }];
}
