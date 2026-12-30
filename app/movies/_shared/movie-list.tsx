import { MovieCard } from "./movie-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tmdb } from "@/lib/types";

const Loading = () => {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: 20 }).map((_, index) => (
        <Skeleton className="w-full h-40 animate-pulse rounded" key={index} />
      ))}
    </div>
  );
};

export const MovieList = ({
  isLoading,
  data,
}: {
  isLoading: boolean;
  data: Tmdb.Pagination<Tmdb.Movie> | null | undefined;
}) => {
  if (isLoading) {
    return <Loading />;
  }
  if (!data || !data.results) {
    return <>Something went wrong</>;
  }

  if (data.results.length === 0) {
    return <>Not found</>;
  }

  return (
    <div
      id="series"
      className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5 gap-y-4"
    >
      {data.results.map((movie, index) => (
        <MovieCard key={movie.id} movie={movie} index={index} />
      ))}
    </div>
  );
};
