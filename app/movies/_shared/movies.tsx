"use client";

import { MovieCard } from "@/app/movies/_shared/movie-card";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbHooks } from "@/lib/hooks";
import { Tmdb } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { FilterDialog } from "../_components/filter-dialog";
import { MoviesPagination } from "../_components/pagination";

const MoviesLoading = () => {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: 20 }).map((_, index) => (
        <Skeleton className="w-full h-40 animate-pulse rounded" key={index} />
      ))}
    </div>
  );
};

const MoviesList = ({
  data,
}: {
  data: Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined;
}) => {
  if (!data || !data.results) {
    return <>Something went wrong</>;
  }

  if (data.results.length === 0) {
    return <>Not found</>;
  }

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5 gap-y-4">
      {data.results.map((movie, index) => (
        <MovieCard key={movie.id} movie={movie} index={index} />
      ))}
    </div>
  );
};

export const Movies = ({ filter }: { filter: Tmdb.DiscoverMoviesFilter }) => {
  const { data, isLoading } = useQuery(tmdbHooks.discoverMoviesOptions(filter));

  return (
    <section className="p-4 flex flex-col gap-8" id="movies">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Movies</h3>
        <FilterDialog filter={filter} />
      </div>
      {isLoading ? <MoviesLoading /> : <MoviesList data={data} />}
      <MoviesPagination
        filter={filter}
        currentPage={data?.page}
        totalPage={data?.total_pages}
      />
    </section>
  );
};
