"use client";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/lib/env";
import { tmdbHooks } from "@/lib/hooks";
import { Tmdb } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { TbStar } from "react-icons/tb";

const SearchResult = ({
  isLoading,
  data,
}: {
  isLoading: boolean;
  data: Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined;
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="w-full h-16 animate-pulse rounded" />
        <Skeleton className="w-full h-16 animate-pulse rounded" />
        <Skeleton className="w-full h-16 animate-pulse rounded" />
        <Skeleton className="w-full h-16 animate-pulse rounded" />
      </div>
    );
  }

  if (!data || !data.results || data.results.length === 0) {
    return <>No movie found</>;
  }

  return (
    <div className="max-h-96 flex flex-col gap-4 overflow-y-scroll pr-2 ">
      {data.results.map((movie) => {
        const releaseDate = movie.release_date.split("-");
        const releaseYear = releaseDate.length > 0 ? releaseDate[0] : "";
        return (
          <Link
            href={`/movies/${movie.id}`}
            key={movie.id}
            className="flex gap-4 hover:bg-primary hover:text-primary-foreground rounded"
          >
            <Image
              src={`${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${movie.poster_path}`}
              alt={movie.title}
              width={64}
              height={32}
              className="rounded"
            />

            <div className="flex flex-col gap-2">
              <p className="line-clamp-1 font-bold">
                {movie.title} {releaseYear && `(${releaseYear})`}
              </p>
              <div className="text-xs flex gap-1">
                <TbStar className="fill-yellow-500 stroke-yellow-500" />
                {movie.vote_average} / {movie.vote_count} reviews
              </div>
              <p className="line-clamp-3 text-xs italic">{movie.overview}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export const SearchForm = () => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [keyword, setKeyword] = useState("");
  const { data, isLoading } = useQuery(
    tmdbHooks.searchMovieOptions({ query: keyword }),
  );

  const handleInputChange = (value: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setKeyword(value);
    }, 500);
  };

  return (
    <form className="flex flex-col gap-4">
      <Input
        type="text"
        placeholder="Search movies"
        onChange={(e) => handleInputChange(e.target.value)}
      />

      {keyword && <SearchResult isLoading={isLoading} data={data} />}
    </form>
  );
};
