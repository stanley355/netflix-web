import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Player } from "./_components/player";
import { Credits } from "./_components/credits";
import { Recommendations } from "./_components/recommendation";
import type { Metadata } from "next";
import { tmdbApi } from "@/lib/api";
import { createMetadata } from "@/lib/util/seo/create-metadata";
import { parseReleaseYear } from "@/lib/util/parse-release-year";
import {
  SEO_DESCRIPTION_FALLBACK,
  SEO_TITLE_FALLBACK,
} from "@/lib/constants/seo-fallback";
import { env } from "@/lib/env";
import { cacheLife } from "next/cache";
import { cacheTag } from "next/cache";

type PageProps = {
  params: Promise<{ movieId: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  "use cache";
  const { movieId } = await params;
  cacheTag(`/movies/${movieId}`);
  cacheLife("hours");

  const movie = await tmdbApi.findMovieDetail(movieId);
  if (movie) {
    const releaseYear = parseReleaseYear(movie.release_date);
    const title = `Nonton ${movie.title} ${releaseYear && `(${releaseYear})`}`;
    return createMetadata({
      title: `${title} / Pilm`,
      description: `${title} online HD di Pilm. ${movie.overview}`,
      image: `${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${movie.poster_path}`,
      path: `/movies/${movieId}`,
    });
  }

  return createMetadata({
    title: SEO_TITLE_FALLBACK,
    description: SEO_DESCRIPTION_FALLBACK,
    path: `/movies/${movieId}`,
  });
}

async function MovieDetailPage({ params }: PageProps) {
  const { movieId } = await params;
  if (!movieId) notFound();

  return (
    <div className="flex flex-col ">
      <Player movieId={movieId} />
      <Credits movieId={movieId} />
      <Recommendations movieId={movieId} />
    </div>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <MovieDetailPage params={params} />
    </Suspense>
  );
}
