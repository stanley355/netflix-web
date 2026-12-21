"use server";

import { env } from "../env";
import qs from "node:querystring";
import type { Tmdb } from "../types";

const API_URL = env.NEXT_PUBLIC_TMDB_API_URL;
const API_KEY = env.TMDB_API_READ_ACCESS_TOKEN;

export const findPopularMovieList = async (params?: {
  page: number;
  language?: string;
  region?: string;
}): Promise<Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(API_URL + "/3/movie/popular?" + query, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findMovieDetail = async (
  id: string,
): Promise<Tmdb.MovieDetail | undefined> => {
  try {
    const res = await fetch(API_URL + "/3/movie/" + id, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findMovieCredits = async (
  movieId: string,
): Promise<Tmdb.MovieCastResponse | undefined> => {
  try {
    const res = await fetch(API_URL + "/3/movie/" + movieId + "/credits", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTrendingMovies = async (
  timeWindow: "day" | "week",
): Promise<Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined> => {
  try {
    const res = await fetch(API_URL + "/3/trending/movie/" + timeWindow, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const discoverMovies = async (
  params?: Tmdb.DiscoverMoviesFilter,
): Promise<Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(API_URL + "/3/discover/movie?" + query, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTopRatedMovies = async (params?: {
  page: number;
  language?: string;
  region?: string;
}): Promise<Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(API_URL + "/3/movie/top_rated?" + query, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findMovieRecommendations = async (
  movieId: string,
  params: { page: number; language?: string },
): Promise<Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(
      API_URL + `/3/movie/${movieId}/recommendations?` + query,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
      },
    );
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findPersonDetail = async (
  personId: string,
  params?: Partial<{
    append_to_response: "movie_credits";
  }>,
): Promise<Tmdb.PersonDetail | undefined> => {
  const query = qs.stringify(params);

  try {
    const res = await fetch(API_URL + `/3/person/${personId}?` + query, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const searchMovie = async (params: {query: string}): Promise<Tmdb.MovieListResponse<Tmdb.MovieResult> | undefined> => {
  const queryString = qs.stringify(params);

  try {
    const res = await fetch(API_URL + `/3/search/movie?` + queryString, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};
