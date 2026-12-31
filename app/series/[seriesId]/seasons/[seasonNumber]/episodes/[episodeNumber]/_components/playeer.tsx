"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/lib/env";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Preview } from "./preview";
import { tmdbHooks } from "@/lib/hooks";

const Iframe = ({
  seriesId,
  seasonNumber,
  episodeNumber,
}: {
  seriesId: string;
  seasonNumber: number;
  episodeNumber: number;
}) => {
  const url =
    env.NEXT_PUBLIC_VIDY_URL +
    "/tv" +
    `/${seriesId}/${seasonNumber}/${episodeNumber}`;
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

export const Player = ({
  seriesId,
  seasonNumber,
  episodeNumber,
}: {
  seriesId: string;
  seasonNumber: number;
  episodeNumber: number;
}) => {
  const [showPlayer, setShowPlayer] = useState(false);
  const { data, isLoading } = useQuery(
    tmdbHooks.tvEpisodeDetailOptions(seriesId, seasonNumber, episodeNumber),
  );

  if (isLoading) {
    return <Skeleton className="w-full h-96 animate-pulse" />;
  }

  if (!data?.data) {
    return <></>;
  }

  if (showPlayer) {
    return (
      <Iframe
        seriesId={seriesId}
        seasonNumber={seasonNumber}
        episodeNumber={episodeNumber}
      />
    );
  }

  return (
    <Preview
      episode={data?.data}
      onWatchClick={() => {
        setShowPlayer(true);
      }}
    />
  );
};
