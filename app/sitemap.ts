
import { tmdbApi } from "@/lib/api";
import { env } from "@/lib/env";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const movies = await tmdbApi.findPopularMovieList({page: 1});
  const lastMod = movies?.results[0].release_date ?? "";
  return [
    {
      url: env.NEXT_PUBLIC_HOST_URL,
      lastModified: new Date(lastMod),
    },
    {
      url: env.NEXT_PUBLIC_HOST_URL + "/movies",
      lastModified: new Date(lastMod),
    },
  ];
}
