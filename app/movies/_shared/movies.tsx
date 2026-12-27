"use client";
import { tmdbHooks } from "@/lib/hooks";
import { TmdbQuery } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { FilterDialog } from "../_components/filter-dialog";
import { MoviesPagination } from "../_components/pagination";
import { MovieList } from "./movie-list";

export const Movies = ({
  filter,
}: {
  filter: TmdbQuery.DiscoverMovieQuery;
}) => {
  const { data, isLoading } = useQuery(tmdbHooks.discoverMoviesOptions(filter));

  return (
    <section className="p-4 flex flex-col gap-8" id="movies">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Movies</h3>
        <FilterDialog filter={filter} />
      </div>
      <MovieList data={data?.data} isLoading={isLoading} />
      <MoviesPagination
        filter={filter}
        currentPage={data?.data?.page}
        totalPage={data?.data?.total_pages}
      />
    </section>
  );
};
