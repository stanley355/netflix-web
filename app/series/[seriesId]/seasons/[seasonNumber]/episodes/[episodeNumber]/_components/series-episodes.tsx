"use client";

import { Seasons } from "@/app/series/_shared/seasons";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbHooks } from "@/lib/hooks";
import { useQuery } from "@tanstack/react-query";

export const SeriesEpisodes = ({
  seriesId,
  activeSeason,
}: {
  seriesId: string;
  activeSeason: number;
}) => {
  const { data, isLoading } = useQuery(
    tmdbHooks.tvSeriesDetailOptions(seriesId),
  );

  if (isLoading) {
    return <Skeleton className="w-full h-96 animate-pulse" />;
  }

  if (!data?.data) {
    return <></>;
  }
  return (
    <Seasons
      seriesId={seriesId}
      activeSeason={activeSeason}
      numberOfSeasons={data?.data.number_of_seasons}
    />
  );
};
