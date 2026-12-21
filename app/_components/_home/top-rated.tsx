"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbHooks } from "@/lib/hooks";
import { useQuery } from "@tanstack/react-query";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Tmdb } from "@/lib/types";
import { MovieCard } from "../../movies/_components/movie-card";

const TopRatedCarousel = ({ results }: { results: Tmdb.MovieResult[] }) => {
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

const TopRatedList = ({
  isLoading,
  data,
}: {
  isLoading: boolean;
  data: Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined;
}) => {
  if (isLoading) {
    return <Skeleton className="w-full h-60 animate-pulse rounded" />;
  }

  if (!data) {
    return <>Something went wrong!</>;
  }

  return <TopRatedCarousel results={data.results} />;
};

export const TopRatedMovies = () => {
  const { data, isLoading } = useQuery(
    tmdbHooks.topRatedMoviesOptions({
      page: 1,
    }),
  );

  return (
    <section className="p-4 flex flex-col gap-8">
      <h3 className="text-xl font-bold">Top Rated</h3>
      <TopRatedList isLoading={isLoading} data={data} />
    </section>
  );
};
