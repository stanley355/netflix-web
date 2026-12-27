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
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { useState } from "react";
import { MovieCard } from "../../movies/_shared/movie-card";

const TrendingCarousel = ({ results }: { results: Tmdb.Movie[] }) => {
  return (
    <Carousel className="w-full">
      <CarouselContent className="ml-1">
        {results.map((movie, index) => (
          <CarouselItem
            key={movie.title}
            className="basis-1/2 pl-1 sm:basis-1/4 lg:basis-1/6 xl:basis-1/8 2xl:basis-1/10"
          >
            <MovieCard movie={movie} index={index} />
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

export const TrendingMovies = () => {
  const [timeWindow, setTimeWindow] = useState<"day" | "week">("day");
  const { data, isLoading } = useQuery(
    tmdbHooks.trendingMovieOptions(timeWindow),
  );

  return (
    <section className="p-4 flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4 ">
        <h3 className="text-xl font-bold">Trending Movies</h3>
        <NativeSelect
          defaultValue={timeWindow}
          onChange={(e) => setTimeWindow(e.target.value as "day" | "week")}
        >
          <NativeSelectOption value="day">Day</NativeSelectOption>
          <NativeSelectOption value="week">Week</NativeSelectOption>
        </NativeSelect>
      </div>
      <TrendingList isLoading={isLoading} data={data?.data} />
    </section>
  );
};
