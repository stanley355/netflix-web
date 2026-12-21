export type MovieListResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type Movie = {
  adult: boolean;
  backdrop_path: string;
  id: number;
  title: string;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  release_date: string;
  softcore: boolean;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type MovieResult = Movie & {
  genre_ids: number[];
};

export type MovieDetail = Movie & {
  belongs_to_collection: {
    id: number;
    name: string;
    poster_path: string;
    backdrop_path: string;
  };
  budget: number;
  genres: {
    id: number;
    name: string;
  }[];
  homepage: string;
  imdb_id: string;
  origin_country: string[];
  production_companies: {
    id: number;
    logo_path?: string;
    name: string;
    origin_country: string;
  }[];
  production_countries: {
    iso_3166_1: string;
    name: string;
  }[];
  revenue: number;
  runtime: number;
  spoken_languages: {
    english_name: string;
    iso_639_1: string;
    name: string;
  }[];
  status: string;
  tagline: string;
};

export type MovieCastResponse = {
  id: number;
  cast: Cast[];
  crew: Crew[];
};

export type Cast = {
  adult: boolean;
  gender: number;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path?: string;
  cast_id: number;
  character: string;
  credit_id: string;
  order: number;
};

export type Crew = {
  adult: boolean;
  gender: number;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path?: string;
  credit_id: string;
  department: string;
  job: string;
};

export enum DiscoverMovieSortBy {
  OriginalTitleAsc = "original_title.asc",
  OriginalTitleDesc = "original_title.desc",
  PopularityAsc = "popularity.asc",
  PopularityDesc = "popularity.desc",
  RevenueAsc = "revenue.asc",
  RevenueDesc = "revenue.desc",
  PrimaryReleaseDateAsc = "primary_release_date.asc",
  PrimaryReleaseDateDesc = "primary_release_date.desc",
  TitleAsc = "title.asc",
  TitleDesc = "title.desc",
  VoteAverageAsc = "vote_average.asc",
  VoteAverageDesc = "vote_average.desc",
  VoteCountAsc = "vote_count.asc",
  VoteCountDesc = "vote_count.desc",
}

export type DiscoverMoviesFilter = {
  page: number;
  language?: string;
  region?: string;
  with_origin_country?: string;
  sort_by?: DiscoverMovieSortBy;
  "vote_average.gte"?: number;
  "vote_count.gte"?: number;
  with_genres?: string;
  year?: number;
  primary_release_year?: number
};

export type PersonDetail = {
  adult: boolean
  also_known_as: string[]
  biography: string
  birthday: string
  // deathday: any
  gender: number
  // homepage: any
  id: number
  imdb_id: string
  known_for_department: string
  name: string
  place_of_birth: string
  popularity: number
  profile_path: string
  movie_credits?: {
    cast?: PersonDetailMovieCreditsCast[]
  }
}

export type PersonDetailMovieCreditsCast = Movie & {
  genre_ids: number[]
  character: string;
  credit_id: string;
  order: number
}
