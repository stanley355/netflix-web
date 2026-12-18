"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbHooks } from "@/lib/hooks";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";
import { env } from "@/lib/env";

export const Credits = ({ movieId }: { movieId: string }) => {
  const { data, isLoading } = useQuery(tmdbHooks.movieCreditsOptions(movieId));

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
    <div className="flex flex-col gap-4 p-4">
      <div className="text-lg font-bold">Cast</div>
      <div className="flex flex-row gap-4 overflow-x-scroll">
        {data.cast.map((cast) => (
          <Link
            href={`/casts/${cast.id}`}
            key={cast.id}
            className="flex flex-col gap-4"
          >
            <div className="size-20">
              <Image
                src={
                  env.NEXT_PUBLIC_TMDB_IMAGE_URL +
                  "/original" +
                  cast.profile_path
                }
                alt={cast.name}
                width={200}
                height={200}
                className="rounded w-full h-full object-cover"
              />
            </div>
            <div className="text-sm font-bold">{cast.character}</div>
            <div className="text-xs italic">{cast.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};
