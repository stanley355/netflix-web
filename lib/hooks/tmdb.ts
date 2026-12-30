import { queryOptions } from "@tanstack/react-query";
import { tmdbApi } from "../api";
import type { Hooks } from "../types";

export const popularMovieListOptions = (
  params: Parameters<typeof tmdbApi.findPopularMovieList>[0],
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findPopularMovieList>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-popular-movie-list", params],
    queryFn: async () => await tmdbApi.findPopularMovieList(params),
  });
};

export const movieDetailOptions = (
  id: string,
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findMovieDetail>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-movie-detail", id],
    queryFn: async () => await tmdbApi.findMovieDetail(id),
  });
};

export const movieCreditsOptions = (
  movieId: string,
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findMovieCredits>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-movie-credits", movieId],
    queryFn: async () => await tmdbApi.findMovieCredits(movieId),
  });
};

export const tvSeriesCreditsOptions = (
  seriesId: string,
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findTvSeriesCredits>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-tv-series-credits", seriesId],
    queryFn: async () => await tmdbApi.findTvSeriesCredits(seriesId),
  });
};

export const trendingOptions = (
  timeWindow: Parameters<typeof tmdbApi.findTrending>[0],
  options?: Hooks.ExtraQueryOptions<Hooks.ApiData<typeof tmdbApi.findTrending>>,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-trending", timeWindow],
    queryFn: async () => await tmdbApi.findTrending(timeWindow),
  });
};

export const trendingMovieOptions = (
  timeWindow: Parameters<typeof tmdbApi.findTrendingMovies>[0],
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findTrendingMovies>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-trending-movies", timeWindow],
    queryFn: async () => await tmdbApi.findTrendingMovies(timeWindow),
  });
};

export const trendingTvOptions = (
  timeWindow: Parameters<typeof tmdbApi.findTrendingTv>[0],
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findTrendingTv>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-trending-tv", timeWindow],
    queryFn: async () => await tmdbApi.findTrendingTv(timeWindow),
  });
};

export const discoverMoviesOptions = (
  params: Parameters<typeof tmdbApi.discoverMovies>[0],
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.discoverMovies>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-discover-movies", params],
    queryFn: async () => await tmdbApi.discoverMovies(params),
  });
};

export const discoverSeriesOptions = (
  params: Parameters<typeof tmdbApi.discoverSeries>[0],
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.discoverSeries>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-discover-series", params],
    queryFn: async () => await tmdbApi.discoverSeries(params),
  });
};

export const topRatedMoviesOptions = (
  params: Parameters<typeof tmdbApi.findTopRatedMovies>[0],
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findTopRatedMovies>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-top-rated-movies", params],
    queryFn: async () => await tmdbApi.findTopRatedMovies(params),
  });
};

export const movieRecommendationsOptions = (
  movieId: string,
  params: Parameters<typeof tmdbApi.findMovieRecommendations>[1],
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findTopRatedMovies>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-movie-recommendations", movieId, params],
    queryFn: async () =>
      await tmdbApi.findMovieRecommendations(movieId, params),
  });
};

export const personDetailOptions = (
  personId: string,
  params: Parameters<typeof tmdbApi.findPersonDetail>[1],
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findPersonDetail>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-person-detail", personId, params],
    queryFn: async () => await tmdbApi.findPersonDetail(personId, params),
  });
};

export const searchMovieOptions = (
  params: Parameters<typeof tmdbApi.searchMovie>[0],
  options?: Hooks.ExtraQueryOptions<Hooks.ApiData<typeof tmdbApi.searchMovie>>,
) => {
  return queryOptions({
    ...options,
    enabled: !!params.query,
    queryKey: ["tmdb-search-movie", params],
    queryFn: async () => await tmdbApi.searchMovie(params),
  });
};

export const searchMultiOptions = (
  params: Parameters<typeof tmdbApi.searchMulti>[0],
  options?: Hooks.ExtraQueryOptions<Hooks.ApiData<typeof tmdbApi.searchMulti>>,
) => {
  return queryOptions({
    ...options,
    enabled: !!params.query,
    queryKey: ["tmdb-search-multi", params],
    queryFn: async () => await tmdbApi.searchMulti(params),
  });
};

export const tvSeriesDetailOptions = (
  seriesId: string,
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findTvSeriesDetail>
  >,
) => {
  return queryOptions({
    ...options,
    queryKey: ["tmdb-tv-series-detail", seriesId],
    queryFn: async () => await tmdbApi.findTvSeriesDetail(seriesId),
  });
};

export const tvSeasonDetailOptions = (
  seriesId: string,
  seasonNumber: number,
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findTvSeasonDetail>
  >,
) => {
  return queryOptions({
    ...options,
    enabled: !!seriesId && !!seasonNumber,
    queryKey: ["tmdb-tv-season-detail", seriesId, seasonNumber],
    queryFn: async () =>
      await tmdbApi.findTvSeasonDetail(seriesId, seasonNumber),
  });
};

export const tvEpisodeDetailOptions = (
  seriesId: string,
  seasonNumber: number,
  episodeNumber: number,
  options?: Hooks.ExtraQueryOptions<
    Hooks.ApiData<typeof tmdbApi.findTvEpisodeDetail>
  >,
) => {
  return queryOptions({
    ...options,
    enabled: !!seriesId && !!seasonNumber && !!episodeNumber,
    queryKey: ["tmdb-tv-episode-detail", seriesId, seasonNumber, episodeNumber],
    queryFn: async () =>
      await tmdbApi.findTvEpisodeDetail(seriesId, seasonNumber, episodeNumber),
  });
};
