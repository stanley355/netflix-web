"use client";

import { tmdbHooks } from "@/lib/hooks";
import { useQuery } from "@tanstack/react-query";
import { MovieList } from "../../_shared/movie-list";

export const Recommendations = ({ movieId }: { movieId: string }) => {
  const { data, isLoading } = useQuery(
    tmdbHooks.movieRecommendationsOptions(movieId, { page: 1 }),
  );
  return (
    <section className="flex flex-col gap-4 p-4">
      <h3 className="text-lg font-bold">Recommendations</h3>
      <MovieList isLoading={isLoading} data={data?.data} />
    </section>
  );
};
