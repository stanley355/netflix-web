"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { tmdbHooks } from "@/lib/hooks";
import { useQuery } from "@tanstack/react-query";
import { Biography } from "./biography";
import { CreditMovies } from "./credit-movies";

export const Detail = ({ creditId }: { creditId: string }) => {
  const { data, isLoading } = useQuery(
    tmdbHooks.personDetailOptions(creditId, {
      append_to_response: "movie_credits",
    }),
  );

  if (isLoading) {
    return <Skeleton className="w-full h-80 animate-pulse rounded" />;
  }

  if (!data) return <></>;

  return (
    <div className="flex flex-col gap-16">
      <Biography data={data} />
      {data.movie_credits?.cast && data.movie_credits?.cast?.length > 0 && (
        <CreditMovies castedMovies={data.movie_credits?.cast} />
      )}
    </div>
  );
};
