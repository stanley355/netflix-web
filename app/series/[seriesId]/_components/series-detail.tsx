"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { tvSeriesDetailOptions } from "@/lib/hooks/tmdb";
import { useQuery } from "@tanstack/react-query";
import { Preview } from "./preview";
import { Seasons } from "./seasons";

export const SeriesDetail = ({ seriesId }: { seriesId: string }) => {
  const { data, isLoading } = useQuery(tvSeriesDetailOptions(seriesId));

  if (isLoading) {
    return (
      <section className="flex flex-col gap-4">
        <Skeleton className="w-full h-96 animate-pulse" />
      </section>
    );
  }

  if (!data?.data) {
    return <></>;
  }

  return (
    <section>
      <Preview series={data?.data} />
      <Seasons
        seriesId={seriesId}
        numberOfSeasons={data?.data.number_of_seasons}
      />
    </section>
  );
};
