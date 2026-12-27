"use client";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { env } from "@/lib/env";
import { tmdbHooks } from "@/lib/hooks";
import { Tmdb } from "@/lib/types";
import { parseReleaseYear } from "@/lib/util/parse-release-year";
import { useQuery } from "@tanstack/react-query";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { TbStar } from "react-icons/tb";

const SearchResult = ({
  isDialog,
  isLoading,
  data,
  onLinkClick,
}: {
  isDialog: boolean;
  isLoading: boolean;
  data: Tmdb.Pagination<Tmdb.Movie> | null | undefined;
  onLinkClick?: () => void;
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
    <div
      className={cn(
        "flex flex-col gap-4 pr-2 ",
        isDialog && "max-h-96 overflow-y-scroll",
      )}
    >
      {data.results.map((movie) => {
        const releaseYear = movie?.release_date
          ? parseReleaseYear(movie.release_date)
          : "";
        return (
          <Link
            href={`/movies/${movie.id}`}
            key={movie.id}
            className="flex gap-4 hover:bg-primary hover:text-primary-foreground rounded"
            onClick={onLinkClick}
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

export const SearchForm = ({
  defaultQuery,
  closeDialog,
  isDialog,
}: {
  defaultQuery?: string;
  closeDialog?: () => void;
  isDialog: boolean;
}) => {
  const router = useRouter();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [keyword, setKeyword] = useState(defaultQuery ?? "");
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
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        closeDialog?.();
        router.push(`/movies/search?q=${e.target.keyword.value}`);
      }}
    >
      <Input
        type="text"
        name="keyword"
        placeholder={keyword || defaultQuery || "Search movies"}
        onChange={(e) => handleInputChange(e.target.value)}
      />

      {keyword && (
        <SearchResult
          isLoading={isLoading}
          data={data?.data}
          isDialog={isDialog}
          onLinkClick={closeDialog}
        />
      )}
    </form>
  );
};
