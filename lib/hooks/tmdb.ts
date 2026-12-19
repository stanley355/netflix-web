import { queryOptions } from "@tanstack/react-query";
import { tmdbApi } from "../api";
import type { Hooks } from "../types";

export const popularMovieListOptions = (
  params?: Parameters<typeof tmdbApi.findPopularMovieList>[0],
  options?: Hooks.ExtraQueryOptions<Hooks.ApiData<typeof tmdbApi.findPopularMovieList>>
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-popular-movie-list", params],
    queryFn: async () => await tmdbApi.findPopularMovieList(params),
  });
};

export const movieDetailOptions = (
  id: string,
  options?: Hooks.ExtraQueryOptions<Hooks.ApiData<typeof tmdbApi.findMovieDetail>>
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-movie-detail", id],
    queryFn: async () => await tmdbApi.findMovieDetail(id),
  });
};

export const movieCreditsOptions = (
  movieId: string,
  options?: Hooks.ExtraQueryOptions<Hooks.ApiData<typeof tmdbApi.findMovieCredits>>
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-movie-credits", movieId],
    queryFn: async () => await tmdbApi.findMovieCredits(movieId),
  });
};

export const trendingMovieOptions= (
  timeWindow: Parameters<typeof tmdbApi.findTrendingMovies>[0],
  options?: Hooks.ExtraQueryOptions<Hooks.ApiData<typeof tmdbApi.findTrendingMovies>>
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-trending-movies", timeWindow],
    queryFn: async () => await tmdbApi.findTrendingMovies(timeWindow),
  });
};
