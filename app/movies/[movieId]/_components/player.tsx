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

export const Player = ({ movieId }: { movieId: string }) => {
  const [showPlayer, setShowPlayer] = useState(false);
  const { data, isLoading } = useQuery(movieDetailOptions(movieId));

  const openInBackground = () => {
    const link = document.createElement("a");
    link.href = env.NEXT_PUBLIC_ADSTERRA_SMARTLINK;
    link.target = "_blank";
    link.rel = "nofollow sponsored noopener noreferrer";

    // Simulate Ctrl (Windows/Linux) and Cmd (Mac) click
    const clickEvent = new MouseEvent("click", {
      ctrlKey: true,
      metaKey: true,
      bubbles: true,
      cancelable: true,
    });

    link.dispatchEvent(clickEvent);
  };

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

  if (showPlayer) {
    return <Iframe movieId={movieId} />;
  }

  return (
    <Preview
      movie={data}
      onWatchClick={() => {
        setShowPlayer(true);
        openInBackground();
      }}
    />
  );
};
