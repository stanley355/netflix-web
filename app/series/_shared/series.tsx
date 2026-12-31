"use client";
import { tmdbHooks } from "@/lib/hooks";
import { TmdbQuery } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { FilterDialog } from "../_components/filter-dialog";
import { SeriesPagination } from "../_components/pagination";
import { SeriesList } from "./series-list";

export const Series = ({ filter }: { filter: TmdbQuery.DiscoverQuery }) => {
  const { data, isLoading } = useQuery(tmdbHooks.discoverSeriesOptions(filter));


  return (
    <section className="p-4 flex flex-col gap-8" id="movies">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Series</h3>
        <FilterDialog filter={filter} />
      </div>
      <SeriesList data={data?.data} isLoading={isLoading} />
      <SeriesPagination
        filter={filter}
        currentPage={data?.data?.page}
        totalPage={data?.data?.total_pages}
      />
    </section>
  );
};
