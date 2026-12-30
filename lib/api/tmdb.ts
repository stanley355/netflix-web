import { env } from "../env";
import qs from "qs";
import type { Api, Tmdb, TmdbQuery } from "../types";

const API_URL = env.NEXT_PUBLIC_API_URL + "/tmdb";

export const findPopularMovieList = async (params?: {
  page?: number;
  language?: string;
  region?: string;
}): Promise<Api<Tmdb.Pagination<Tmdb.Movie>> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(API_URL + "/movie/popular?" + query, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findMovieDetail = async (
  id: string,
): Promise<Api<Tmdb.MovieDetail> | undefined> => {
  try {
    const res = await fetch(API_URL + "/movie/" + id, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findMovieCredits = async (
  movieId: string,
): Promise<Api<Tmdb.Credits> | undefined> => {
  try {
    const res = await fetch(API_URL + "/movie/" + movieId + "/credits", {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTvSeriesCredits = async (
  seriesId: string,
): Promise<Api<Tmdb.Credits> | undefined> => {
  try {
    const res = await fetch(API_URL + "/tv/" + seriesId + "/credits", {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTrending = async (
  timeWindow: "day" | "week",
): Promise<Api<Tmdb.Pagination<Tmdb.Multi>> | undefined> => {
  try {
    const res = await fetch(API_URL + "/trending/all/" + timeWindow, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log(res);
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTrendingMovies = async (
  timeWindow: "day" | "week",
): Promise<Api<Tmdb.Pagination<Tmdb.Movie>> | undefined> => {
  try {
    const res = await fetch(API_URL + "/trending/movie/" + timeWindow, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTrendingTv = async (
  timeWindow: "day" | "week",
): Promise<Api<Tmdb.Pagination<Tmdb.TvSeries>> | undefined> => {
  try {
    const res = await fetch(API_URL + "/trending/tv/" + timeWindow, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const discoverMovies = async (
  params?: TmdbQuery.DiscoverQuery,
): Promise<Api<Tmdb.Pagination<Tmdb.Movie>> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(API_URL + "/discover/movie?" + query, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const discoverSeries = async (
  params?: TmdbQuery.DiscoverQuery,
): Promise<Api<Tmdb.Pagination<Tmdb.TvSeries>> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(API_URL + "/discover/tv?" + query, {
      headers: {
        "Content-Type": "application/json",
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
}): Promise<Api<Tmdb.Pagination<Tmdb.Movie>> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(API_URL + "/movie/top_rated?" + query, {
      headers: {
        "Content-Type": "application/json",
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
): Promise<Api<Tmdb.Pagination<Tmdb.Movie>> | undefined> => {
  try {
    const query = qs.stringify(params);
    const res = await fetch(
      API_URL + `/movie/${movieId}/recommendations?` + query,
      {
        headers: {
          "Content-Type": "application/json",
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
): Promise<Api<Tmdb.PersonDetail> | undefined> => {
  const query = qs.stringify(params);

  try {
    const res = await fetch(API_URL + `/person/${personId}?` + query, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const searchMovie = async (params: {
  query: string;
}): Promise<Api<Tmdb.Pagination<Tmdb.Movie>> | undefined> => {
  const queryString = qs.stringify(params);

  try {
    const res = await fetch(API_URL + `/search/movie?` + queryString, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const searchMulti = async (params: {
  query: string;
  page?: number;
}): Promise<Api<Tmdb.Pagination<Tmdb.Multi>> | undefined> => {
  const queryString = qs.stringify(params);

  try {
    const res = await fetch(API_URL + `/search/multi?` + queryString, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTvSeriesDetail = async (
  seriesId: string,
): Promise<Api<Tmdb.TvSeriesDetail> | undefined> => {
  try {
    const res = await fetch(API_URL + `/tv/` + seriesId, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTvSeasonDetail = async (
  seriesId: string,
  seasonNumber: number,
): Promise<Api<Tmdb.TvSeason> | undefined> => {
  try {
    const res = await fetch(
      API_URL + `/tv/` + seriesId + "/season/" + seasonNumber,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};

export const findTvEpisodeDetail = async (
  seriesId: string,
  seasonNumber: number,
  episodeNumber: number,
): Promise<Api<Tmdb.TvEpisode> | undefined> => {
  try {
    const res = await fetch(
      API_URL +
        `/tv/` +
        seriesId +
        "/season/" +
        seasonNumber +
        "/episode/" +
        episodeNumber,
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    return await res.json();
  } catch (err) {
    console.error(err);
  }
};
