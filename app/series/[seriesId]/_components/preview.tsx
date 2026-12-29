"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/lib/env";
import { tvSeriesDetailOptions } from "@/lib/hooks/tmdb";
import { useQuery } from "@tanstack/react-query";
import { TbStar } from "react-icons/tb";

export const Preview = ({ seriesId }: { seriesId: string }) => {
  const { data, isLoading } = useQuery(tvSeriesDetailOptions(seriesId));

  if (isLoading) {
    return (
      <section className="flex flex-col gap-4">
        <Skeleton className="w-full h-96 animate-pulse" />
      </section>
    );
  }

  if (!data?.data) {
    return <></>;
  }
  const series = data?.data;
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
        <div className="lg:max-w-[50vw] mx-auto">
          <p className="italic text-xs lg:text-sm">{series.tagline}</p>
          <h3 className="line-clamp-1 font-bold text-lg lg:text-xl">
            {series.name}
          </h3>

          <div className="text-xs flex items-center gap-2 lg:text-sm">
            <span className="px-1 py-0.5 bg-accent text-accent-foreground uppercase rounded">
              {series.original_language}
            </span>
            <span>{series.seasons.length + 1} Seasons</span>
          </div>
          <div className="flex items-center gap-2 text-xs my-1 lg:text-sm">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            <span>
              {series.vote_average} / {series.vote_count} reviews
            </span>
          </div>

          <ul className="text-xs my-1 font-geist-sans flex items-center list-disc gap-2 list-inside">
            {series.genres.map((m) => (
              <li key={m.name}>{m.name}</li>
            ))}
          </ul>
          <p className="text-sm line-clamp-3 lg:text-sm font-sans">
            {series.overview}
          </p>
        </div>
      </div>
    </div>
  );
};
