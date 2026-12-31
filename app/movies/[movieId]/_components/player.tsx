"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/lib/env";
import { movieDetailOptions } from "@/lib/hooks/tmdb";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Preview } from "./preview";

const Iframe = ({ movieId }: { movieId: string }) => {
  const url = env.NEXT_PUBLIC_VIDY_URL + "/movie/" + movieId;
  return (
    <div className="flex flex-col">
      <div className="h-[60vh] sm:h-[75vh]">
        <iframe
          src={url}
          width="100%"
          height="100%"
          allow="encrypted-media; autoplay *; fullscreen *"
        />
      </div>
      <p className="p-4 mx-auto bg-primary text-primary-foreground text-xs w-full text-center">
        Subtitle: Klik CC lalu &quot;Search OpenSubtitles&quot;
      </p>
    </div>
  );
};

export const Player = ({ movieId }: { movieId: string }) => {
  const [showPlayer, setShowPlayer] = useState(false);
  const { data, isLoading } = useQuery(movieDetailOptions(movieId));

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

  if (showPlayer) {
    return <Iframe movieId={movieId} />;
  }

  return (
    <Preview
      movie={data?.data}
      onWatchClick={() => {
        setShowPlayer(true);
      }}
    />
  );
};
