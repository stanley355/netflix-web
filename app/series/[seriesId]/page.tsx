
import { Suspense } from "react";
import { notFound } from "next/navigation";
// import { Player } from "./_components/player";
// import { Credits } from "./_components/credits";
// import { Recommendations } from "./_components/recommendation";

import type { Metadata } from "next";
import { tmdbApi } from "@/lib/api";
import { createMetadata } from "@/lib/util/seo/create-metadata";
import { parseReleaseYear } from "@/lib/util/parse-release-year";
import {
  SEO_DESCRIPTION_FALLBACK,
  SEO_TITLE_FALLBACK,
} from "@/lib/constants/seo-fallback";
import { env } from "@/lib/env";
import { Preview } from "./_components/preview";

type PageProps = {
  params: Promise<{ seriesId: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { seriesId } = await params;

  const seriesDetail = await tmdbApi.findTvSeriesDetail(seriesId);
  const series = seriesDetail?.data;
  if (series) {
    const releaseYear = parseReleaseYear(series.first_air_date);
    const title = `Nonton Serial ${series.name} ${releaseYear && `(${releaseYear})`}`;
    return createMetadata({
      title: `${title} / Pilm`,
      description: `${title} online HD di Pilm. ${series.overview}`,
      image: `${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${series.poster_path}`,
      path: `/series/${seriesId}`,
    });
  }

  return createMetadata({
    title: SEO_TITLE_FALLBACK,
    description: SEO_DESCRIPTION_FALLBACK,
    path: `/series/${seriesId}`,
  });
}

async function SeriesDetailPage({ params }: PageProps) {
  const { seriesId } = await params;
  if (!seriesId) notFound();

  return (
    <div className="flex flex-col mt-16">
      <Preview seriesId={seriesId} />
      {/*<Player movieId={movieId} />
      <Credits movieId={movieId} />
      <Recommendations movieId={movieId} />*/}
    </div>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <SeriesDetailPage params={params} />
    </Suspense>
  );
}
