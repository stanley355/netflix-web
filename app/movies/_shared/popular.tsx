"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/lib/env";
import { tmdbHooks } from "@/lib/hooks";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { TbStar } from "react-icons/tb";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay";
import type { Tmdb } from "@/lib/types";

const Preview = ({ movie }: { movie: Tmdb.MovieResult }) => {
  return (
    <div
      className="h-[75vh] relative "
      style={{
        backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-primary/25 backdrop-blur-lg p-4 absolute bottom-0 left-0 w-full ">
        <div className="lg:max-w-[50vw] mx-auto ">
          <h3 className="font-bold line-clamp-1 text-lg lg:text-xl">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 text-xs my-1 lg:text-sm">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            <span>
              {movie.vote_average} / {movie.vote_count} reviews
            </span>
          </div>
          <p className="text-sm line-clamp-3 lg:text-sm font-sans">
            {movie.overview}
          </p>

          <Link
            href={`/movies/${movie.id}`}
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full mt-4 lg:w-fit",
            )}
          >
            WATCH NOW
          </Link>
        </div>
      </div>
    </div>
  );
};

const MovieCarousel = ({ results }: { results: Tmdb.MovieResult[] }) => {
  return (
    <Carousel
      className="w-full"
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
    >
      <CarouselContent>
        {results.map((movie, index) => (
          <CarouselItem key={index}>
            <Preview movie={movie} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export const PopularMovies = () => {
  const { data, isLoading } = useQuery(
    tmdbHooks.popularMovieListOptions({ page: 1 }),
  );

  if (isLoading) {
    return <Skeleton className="w-full h-80 animate-pulse" />;
  }

  if (!data) {
    return <></>;
  }

  return <MovieCarousel results={data?.results} />;
};
