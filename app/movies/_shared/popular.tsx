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

const Preview = ({ multi }: { multi: Tmdb.Multi }) => {
  return (
    <div
      className="h-[75vh] relative "
      style={{
        backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${multi.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-primary/25 backdrop-blur-lg p-4 absolute bottom-0 left-0 w-full ">
        <div className="lg:max-w-[50vw] mx-auto ">
          {multi.media_type === "tv" && (
            <span className="bg-background rounded p-1 text-xs italic">
              TV SERIES
            </span>
          )}
          <h3 className="font-bold line-clamp-1 text-lg lg:text-xl">
            {multi.title || multi.name}
          </h3>

          <div className="flex items-center gap-2 text-xs my-1 lg:text-sm">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            <span>
              {multi.vote_average} / {multi.vote_count} reviews
            </span>
          </div>
          <p className="text-sm line-clamp-3 lg:text-sm font-sans">
            {multi.overview}
          </p>

          <Link
            href={
              multi.media_type === "movie"
                ? `/movies/${multi.id}`
                : `/series/${multi.id}`
            }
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

const TmdbCarousel = ({ results }: { results: Tmdb.Multi[] }) => {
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
        {results.map((multi, index) => (
          <CarouselItem key={index}>
            <Preview multi={multi} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export const PopularMovies = () => {
  const { data, isLoading } = useQuery(tmdbHooks.trendingOptions("day"));

  if (isLoading) {
    return <Skeleton className="w-full h-80 animate-pulse" />;
  }

  if (!data?.data) {
    return <></>;
  }

  return <TmdbCarousel results={data?.data.results} />;
};
