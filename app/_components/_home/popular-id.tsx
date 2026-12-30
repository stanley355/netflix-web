"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbHooks } from "@/lib/hooks";
import { useQuery } from "@tanstack/react-query";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Tmdb, TmdbQuery } from "@/lib/types";
import { MovieCard } from "../../movies/_shared/movie-card";

const TrendingCarousel = ({ results }: { results: Tmdb.Movie[] }) => {
  return (
    <Carousel className="w-full max-w-screen">
      <CarouselContent className="ml-1">
        {results.map((movie, index) => (
          <CarouselItem
            key={movie.title}
            className="basis-1/2 pl-1 sm:basis-1/4 lg:basis-1/6 xl:basis-1/8 2xl:basis-1/10"
          >
            <div className="pl-2 ">
              <MovieCard movie={movie} index={index} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

const TrendingList = ({
  isLoading,
  data,
}: {
  isLoading: boolean;
  data: Tmdb.Pagination<Tmdb.Movie> | null | undefined;
}) => {
  if (isLoading) {
    return <Skeleton className="w-full h-60 animate-pulse rounded" />;
  }

  if (!data) {
    return <>Something went wrong!</>;
  }

  return <TrendingCarousel results={data.results} />;
};

export const TrendingInIndoMovies = () => {
  const { data, isLoading } = useQuery(
    tmdbHooks.discoverMoviesOptions({
      page: 1,
      language: "id",
      with_origin_country: "id",
      sort_by: TmdbQuery.DiscoverMovieSortBy.PopularityDesc,
    }),
  );

  return (
    <section className="p-4 flex flex-col gap-8">
      <h3 className="text-xl font-bold">Popular Indonesian Movies</h3>
      <TrendingList isLoading={isLoading} data={data?.data} />
    </section>
  );
};
