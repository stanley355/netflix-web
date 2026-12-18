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
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import Autoplay from "embla-carousel-autoplay"
import { tmdb } from "@/lib/types";


const MovieCarousel = ({results}: {results: tmdb.MovieResult[]}) => {
  return (
    <Carousel className="w-full"
      plugins={[
              Autoplay({
                delay: 2000,
              }),
            ]}
    >
      <CarouselContent>
        {results.map((movie, index) => (
          <CarouselItem
            key={index}
            className="h-[60vh] cursor-grab"
            style={{
              backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${movie.backdrop_path})`,
              backgroundSize: "cover",
              backgroundPosition: "top",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="px-4">
              <div
                className="
                  flex flex-col  p-4 rounded mt-44 mx-auto sm:mx-0 sm:max-w-96 lg:max-w-[35%] sm:mt-60 xl:ml-20 2xl:ml-40
                  bg-primary/20 text-primary-foreground backdrop-blur backdrop-saturate-150
                "
              >
                <h3 className="font-bold line-clamp-1 xl:text-lg">{movie.title}</h3>
                <div className="flex items-center gap-2 text-xs my-1 xl:text-sm">
                  <TbStar className="text-yellow-500" />
                  <span>
                    {movie.vote_average} / {movie.vote_count} reviews
                  </span>
                </div>
                <p className="text-xs line-clamp-5 xl:text-sm">{movie.overview}</p>

                <Link
                  href={`/movies/${movie.id}`}
                  className={cn(buttonVariants({ size: "lg" }), "w-fit mt-4 ")}
                >
                  Watch Now
                </Link>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}

export const PopularMovies = () => {
  const { data, isLoading } = useQuery(tmdbHooks.popularMovieListOptions());

  if (isLoading) {
    return (
      <section className="flex flex-col gap-4">
        <Skeleton className="w-full h-96 animate-pulse" />
      </section>
    );
  }

  if (!data) {
    return <></>
  }

  return (
    <section>
      <MovieCarousel results={data?.results} />
    </section>
  );
};
