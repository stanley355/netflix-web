import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { tmdbApi } from "@/lib/api";
import { createMetadata } from "@/lib/util/seo/create-metadata";
import {
  SEO_DESCRIPTION_FALLBACK,
  SEO_TITLE_FALLBACK,
} from "@/lib/constants/seo-fallback";
import { env } from "@/lib/env";
import { Credits } from "@/app/series/_shared/credits";
import { Player } from "./_components/playeer";
import { SeriesEpisodes } from "./_components/series-episodes";

type PageProps = {
  params: Promise<{
    seriesId: string;
    seasonNumber: string;
    episodeNumber: string;
  }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { seriesId, seasonNumber, episodeNumber } = await params;

  const seriesDetail = await tmdbApi.findTvSeriesDetail(seriesId);
  const series = seriesDetail?.data;
  if (series) {
    const title = `Nonton ${series.name} Season ${seasonNumber} Episode ${episodeNumber}`;
    return createMetadata({
      title: `${title} / Pilm`,
      description: `${title} online HD di Pilm. ${series.overview}`,
      image: `${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${series.backdrop_path}`,
      path: `/series/${seriesId}/seasons/${seasonNumber}/episodes/${episodeNumber}`,
    });
  }

  return createMetadata({
    title: SEO_TITLE_FALLBACK,
    description: SEO_DESCRIPTION_FALLBACK,
    path: `/series/${seriesId}/seasons/${seasonNumber}/episodes/${episodeNumber}`,
  });
}

async function EpisodeDetailPage({ params }: PageProps) {
  const { seriesId, episodeNumber, seasonNumber } = await params;
  if (!seriesId || isNaN(+episodeNumber) || isNaN(+seasonNumber)) notFound();

  return (
    <div className="flex flex-col mt-16">
      <Player
        seriesId={seriesId}
        episodeNumber={+episodeNumber}
        seasonNumber={+seasonNumber}
      />
      <SeriesEpisodes seriesId={seriesId} activeSeason={+seasonNumber} />
      <Credits seriesId={seriesId} />
    </div>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <EpisodeDetailPage params={params} />
    </Suspense>
  );
}
