"use client";
import { CreditsCarousel } from "@/app/credits/[creditId]/_components/credits-carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbHooks } from "@/lib/hooks";
import { useQuery } from "@tanstack/react-query";

export const Credits = ({ seriesId }: { seriesId: string }) => {
  const { data, isLoading } = useQuery(
    tmdbHooks.tvSeriesCreditsOptions(seriesId),
  );

  return (
    <div className="flex flex-col gap-4 p-4">
      <h3 className="text-lg font-bold">Cast</h3>
      {isLoading ? (
        <Skeleton className="w-full h-96 animate-pulse" />
      ) : (
        <CreditsCarousel data={data?.data} />
      )}
    </div>
  );
};
