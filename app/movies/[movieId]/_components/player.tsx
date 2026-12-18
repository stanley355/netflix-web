"use client";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/lib/env";
import { movieDetailOptions } from "@/lib/hooks/tmdb";
import { tmdb } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { cn } from "cn";
import Link from "next/link";
import React, { useState } from "react";
import { TbStar } from "react-icons/tb";

const MovieIframe = ({ movieId }: { movieId: string }) => {
  const url = env.NEXT_PUBLIC_VIDY_URL + "/movie/" + movieId;
  return (
    <div className="h-[60vh] sm:h-[75vh]">
      <iframe
        src={url}
        width="100%"
        height="100%"
        allow="encrypted-media; autoplay *; fullscreen *"
      />
    </div>
  );
};

const MoviePreview = ({
  movie,
  onWatchClick,
}: {
  movie: tmdb.MovieDetail;
  onWatchClick: () => void;
}) => {
  return (
    <div
      className="h-[60vh] border border-red-500"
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
            flex flex-col  p-4 rounded mt-40 mx-auto sm:mx-0 sm:max-w-96 lg:max-w-[35%] sm:mt-60  xl:ml-20 2xl:ml-40
            bg-primary/20 text-primary-foreground backdrop-blur backdrop-saturate-150
          "
        >
          <h3 className="font-bold line-clamp-1 xl:text-lg">{movie.title}</h3>
          <ul className="text-xs my-1 font-geist-sans flex items-center list-disc gap-1 list-inside">
            {movie.genres.map((m) => (
              <li key={m.name}>{m.name}</li>
            ))}
          </ul>
          <div className="flex items-center gap-2 text-xs mb-1 xl:text-sm">
            <TbStar className="text-yellow-500" />
            <span>
              {movie.vote_average} / {movie.vote_count} reviews
            </span>
          </div>
          <p className="text-xs line-clamp-5 xl:text-sm">{movie.overview}</p>

          <Button onClick={onWatchClick} className="w-fit mt-4 ">
            Watch Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export const MoviePlayer = ({ movieId }: { movieId: string }) => {
  const [showPlayer, setShowPlayer] = useState(false);
  const { data, isLoading } = useQuery(movieDetailOptions(movieId));
  if (isLoading) {
    return (
      <section className="flex flex-col gap-4">
        <Skeleton className="w-full h-96 animate-pulse" />
      </section>
    );
  }

  if (!data) {
    return <></>;
  }
  return (
    <section>
      {showPlayer ? (
        <MovieIframe movieId={movieId} />
      ) : (
        <MoviePreview movie={data} onWatchClick={() => setShowPlayer(true)} />
      )}
    </section>
  );
};
