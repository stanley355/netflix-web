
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

const Preview = ({ series }: { series: Tmdb.TvSeries}) => {
  return (
    <div
      className="h-[75vh] relative "
      style={{
        backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${series.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-primary/25 backdrop-blur-lg p-4 absolute bottom-0 left-0 w-full ">
        <div className="lg:max-w-[50vw] mx-auto ">
          <h3 className="font-bold line-clamp-1 text-lg lg:text-xl">
            {series.name}
          </h3>

          <div className="flex items-center gap-2 text-xs my-1 lg:text-sm">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            <span>
              {series.vote_average} / {series.vote_count} reviews
            </span>
          </div>
          <p className="text-sm line-clamp-3 lg:text-sm font-sans">
            {series.overview}
          </p>

          <Link
            href={`/series/${series.id}`}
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

const TmdbCarousel = ({ results }: { results: Tmdb.TvSeries[] }) => {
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
        {results.map((series, index) => (
          <CarouselItem key={index}>
            <Preview series={series} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export const PopularSeries = () => {
  const { data, isLoading } = useQuery(tmdbHooks.trendingTvOptions("day"));

  if (isLoading) {
    return <Skeleton className="w-full h-80 animate-pulse" />;
  }

  if (!data?.data) {
    return <></>;
  }

  return <TmdbCarousel results={data?.data.results} />;
};
