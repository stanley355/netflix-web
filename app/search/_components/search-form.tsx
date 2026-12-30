"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbApi } from "@/lib/api";
import { env } from "@/lib/env";
import { Tmdb } from "@/lib/types";
import { parseReleaseYear } from "@/lib/util/parse-release-year";
import { useInfiniteQuery } from "@tanstack/react-query";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
import { TbStar } from "react-icons/tb";

const PersonResult = ({
  multi,
  onLinkClick,
}: {
  multi: Tmdb.Multi;

  onLinkClick?: () => void;
}) => {
  return (
    <Link
      href={`/credits/${multi.id}`}
      className="flex gap-4 hover:bg-primary hover:text-primary-foreground rounded"
      onClick={onLinkClick}
    >
      <Image
        src={`${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${multi.profile_path}`}
        alt={String(multi.name)}
        width={64}
        height={32}
        className="rounded"
      />

      <div className="flex flex-col gap-2">
        <p className="line-clamp-1 font-bold">{multi.name}</p>
        <span className="italic uppercase text-muted-foreground">
          {multi.known_for_department}
        </span>
        {multi.known_for && (
          <div className="text-xs flex gap-1">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            {multi?.known_for.length} Credits
          </div>
        )}
        <p className="line-clamp-3 text-xs italic">
          See {multi.name} movies &amp; series
        </p>
      </div>
    </Link>
  );
};

const MovieOrTvResult = ({
  multi,
  onLinkClick,
}: {
  multi: Tmdb.Multi;
  onLinkClick?: () => void;
}) => {
  return (
    <Link
      href={
        multi.media_type === "tv"
          ? `/series/${multi.id}`
          : `/movies/${multi.id}`
      }
      key={multi.id}
      className="flex gap-4 hover:bg-primary hover:text-primary-foreground rounded"
      onClick={onLinkClick}
    >
      <Image
        src={`${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${multi.poster_path}`}
        alt={String(multi.title || multi.name)}
        width={64}
        height={32}
        className="rounded"
      />

      <div className="flex flex-col gap-2">
        <p className="line-clamp-1 font-bold">
          {multi.title || multi.name} (
          {parseReleaseYear(String(multi.release_date || multi.first_air_date))}
          )
        </p>
        <div className="text-xs flex gap-1">
          <span className="bg-primary text-primary-foreground italic px-1 rounded">
            {multi.media_type === "tv" ? "SERIES" : "MOVIE"}
          </span>
          <TbStar className="fill-yellow-500 stroke-yellow-500" />
          {multi.vote_average} / {multi.vote_count} reviews
        </div>
        <p className="line-clamp-3 text-xs italic">{multi.overview}</p>
      </div>
    </Link>
  );
};

const SearchResult = ({
  isDialog,
  isLoading,
  data,
  onLinkClick,
  hasNextPage,
  fetchNextPage,
  isFetchingNextPage,
}: {
  isDialog: boolean;
  isLoading: boolean;
  data: Tmdb.Multi[] | null | undefined;
  onLinkClick?: () => void;
  hasNextPage: boolean;
  fetchNextPage: () => void;
  isFetchingNextPage: boolean;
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

  if (!data || data.length === 0) {
    return <>No movie found</>;
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-4 pr-2 ",
        isDialog && "max-h-96 overflow-y-scroll",
      )}
    >
      {data.map((multi, index) => {
        return (
          <React.Fragment key={`${index}_${multi.id}`}>
            {multi.media_type === "person" ? (
              <PersonResult
                key={multi.id}
                multi={multi}
                onLinkClick={onLinkClick}
              />
            ) : (
              <MovieOrTvResult
                multi={multi}
                key={multi.id}
                onLinkClick={onLinkClick}
              />
            )}
          </React.Fragment>
        );
      })}
      {isFetchingNextPage && (
        <div className="flex flex-col gap-4">
          <Skeleton className="w-full h-16 animate-pulse rounded" />
          <Skeleton className="w-full h-16 animate-pulse rounded" />
          <Skeleton className="w-full h-16 animate-pulse rounded" />
          <Skeleton className="w-full h-16 animate-pulse rounded" />
        </div>
      )}
      {hasNextPage && (
        <Button
          type="button"
          onClick={fetchNextPage}
          className={cn(isDialog ? "w-full" : "w-fit mx-auto")}
        >
          See More
        </Button>
      )}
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
  const { isLoading, data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["tmdb-search-multi-infinite", keyword],
      queryFn: ({ pageParam }) =>
        tmdbApi.searchMulti({ query: keyword, page: pageParam }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => {
        if (lastPage?.data) {
          const lastPageNumber = lastPage?.data?.page;
          return lastPageNumber < 500 ? lastPageNumber + 1 : 500;
        }
        return 1;
      },
    });

  const handleInputChange = (value: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setKeyword(value);
    }, 500);
  };

  const flattenData =
    data?.pages?.flatMap((p) => p?.data?.results ?? []) ?? null;
  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        closeDialog?.();
        router.push(`/search?q=${e.target.keyword.value}`);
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
          data={flattenData}
          isDialog={isDialog}
          onLinkClick={closeDialog}
          hasNextPage={hasNextPage}
          fetchNextPage={fetchNextPage}
          isFetchingNextPage={isFetchingNextPage}
        />
      )}
    </form>
  );
};
