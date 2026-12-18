import { queryOptions} from "@tanstack/react-query";
import { tmdbApi } from "../api";

type PopularMovieListData = Awaited<
  ReturnType<typeof tmdbApi.findPopularMovieList>
>;
export const popularMovieListOptions = (
  params?: Parameters<typeof tmdbApi.findPopularMovieList>[0],
  options?: Omit<
    Parameters<
      typeof queryOptions<PopularMovieListData, Error, PopularMovieListData>
    >[0],
    "queryKey" | "queryFn"
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-popular-movie-list"],
    queryFn: async () => await tmdbApi.findPopularMovieList(params),
  });
};

type MovieDetailData= Awaited<
  ReturnType<typeof tmdbApi.findMovieDetail>
>;
export const movieDetailOptions = (
  id: string,
  options?: Omit<
    Parameters<
      typeof queryOptions<MovieDetailData, Error, MovieDetailData>
    >[0],
    "queryKey" | "queryFn"
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-movie-detail"],
    queryFn: async () => await tmdbApi.findMovieDetail(id),
  });
};
