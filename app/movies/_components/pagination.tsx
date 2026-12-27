import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Tmdb, TmdbQuery } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useRef } from "react";

const buildQueryString = (
  filter: TmdbQuery.DiscoverMovieQuery,
  page: number,
): string => {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(filter)) {
    if (value === undefined || value === null || value === "") continue;
    if (typeof value === "number" && Number.isNaN(value)) continue;
    params.set(key, String(value));
  }

  params.set("page", String(page));
  return params.toString();
};

export const MoviesPagination = ({
  currentPage = 1,
  totalPage = 1,
  filter,
}: {
  currentPage?: number;
  totalPage?: number;
  filter: TmdbQuery.DiscoverMovieQuery;
}) => {
  const router = useRouter();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleInputChange = (value: string) => {
    if (+value < 1 || +value > totalPage) return;
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      const query = buildQueryString(filter, +value);
      router.push("/movies?" + query + "#movies");
    }, 500);
  };

  const onChangeClick = (isNext: boolean) => {
    // TMDB max page is 500
    if (isNext && (currentPage >= totalPage || currentPage >= 500)) return;
    if (!isNext && currentPage === 1) return;
    const page = isNext ? currentPage + 1 : currentPage - 1;
    const query = buildQueryString(filter, page);
    router.push("/movies?" + query + "#movies");
  };

  return (
    <Pagination>
      <PaginationContent className="gap-4">
        <PaginationItem>
          <PaginationPrevious onClick={() => onChangeClick(false)} />
        </PaginationItem>
        <PaginationItem className="flex items-center gap-2">
          <Input
            type="number"
            min={1}
            max={totalPage}
            inputMode="numeric"
            pattern="[0-9]*"
            className="w-16"
            onBeforeInput={(event) => {
              if (event.data && !/^\d+$/.test(event.data))
                event.preventDefault();
            }}
            placeholder={String(currentPage)}
            onChange={(e) => handleInputChange(e.target.value)}
          />
          {/* TMDB max page is 500 */}
          <span className="text-xs">
            of {totalPage > 500 ? 500 : totalPage}
          </span>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext onClick={() => onChangeClick(true)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
