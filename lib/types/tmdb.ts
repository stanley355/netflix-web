export type Pagination<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string | null;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type CastMember = {
  adult: boolean;
  /** 0 = not set, 1 = female, 2 = male, 3 = non-binary (nullable in responses). */
  gender: number | null;
  id: number;
  known_for_department: string | null;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  cast_id: number | null;
  character: string;
  credit_id: string;
  order: number | null;
};

export type CrewMember = {
  adult: boolean;
  /** 0 = not set, 1 = female, 2 = male, 3 = non-binary (nullable in responses). */
  gender: number | null;
  id: number;
  known_for_department: string | null;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  credit_id: string;
  department: string;
  job: string;
};

export type Credits = {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
};

export type BelongsToCollection = {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
};

export type Genre = {
  id: number;
  name: string;
};

export type ProductionCompany = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

export type ProductionCountry = {
  iso_3166_1: string;
  name: string;
};

export type SpokenLanguage = {
  english_name: string | null;
  iso_639_1: string;
  name: string;
};

export type MovieDetail = {
  adult: boolean;
  backdrop_path: string | null;
  belongs_to_collection: BelongsToCollection | null;
  budget: number;
  genres: Genre[];
  homepage: string | null;
  id: number;
  imdb_id: string | null;
  origin_country: string[];
  original_language: string;
  original_title: string;
  overview: string | null;
  popularity: number;
  poster_path: string | null;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  release_date: string;
  revenue: number;
  runtime: number | null;
  spoken_languages: SpokenLanguage[];
  status: string;
  tagline: string | null;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type PersonDetail = {
  adult: boolean;
  also_known_as: string[];
  biography: string;
  /** Date of birth in `YYYY-MM-DD` format. */
  birthday: string | null;
  /** Date of death in `YYYY-MM-DD` format. */
  deathday: string | null;
  /** TMDB gender code (0 = not set, 1 = female, 2 = male, 3 = non-binary). */
  gender: number;
  homepage: string | null;
  id: number;
  imdb_id: string | null;
  known_for_department: string;
  name: string;
  place_of_birth: string | null;
  popularity: number;
  profile_path: string | null;
};

export type Multi = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[] | null;
  id: number;
  name: string | null;
  original_language: string | null;
  original_title: string | null;
  original_name: string | null;
  overview: string | null;
  popularity: number;
  poster_path: string | null;
  profile_path: string | null;
  release_date: string | null; // if movie
  first_air_date: string | null; // if tv
  title: string | null;
  video: boolean | null;
  vote_average: number | null;
  vote_count: number | null;
  media_type: "movie" | "tv" | "person";
  known_for_department: string | null;
  known_for: Record<string, string>[];
};

export type TvSeries = {
  adult: boolean | null;
  backdrop_path: string | null;
  id: number;
  name: string;
  original_language: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  media_type: string | null;
  genre_ids: number[];
  popularity: number;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  origin_country: string[];
};

export type TvSeriesDetail = {
  adult: boolean;
  backdrop_path: string | null;
  created_by: TvSeriesDetailCreator[];
  episode_run_time: number[];
  first_air_date: string;
  genres: TvSeriesDetailGenre[];
  homepage: string;
  id: number;
  in_production: boolean;
  languages: string[];
  last_air_date: string;
  last_episode_to_air: TvEpisode | null;
  name: string;
  next_episode_to_air: TvEpisode | null;
  networks: TvSeriesDetailNetwork[];
  number_of_episodes: number;
  number_of_seasons: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  production_companies: TvSeriesDetailProductionCompany[];
  production_countries: TvSeriesDetailProductionCountry[];
  seasons: TvSeriesDetailSeason[];
  softcore: boolean;
  spoken_languages: TvSeriesDetailSpokenLanguage[];
  status: string;
  tagline: string;
  /** Rust field `show_type` renamed from `type` via serde. */
  type: string;
  vote_average: number;
  vote_count: number;
};

export type TvSeriesDetailCreator = {
  id: number;
  credit_id: string;
  name: string;
  original_name: string;
  gender: number;
  profile_path: string | null;
};

export type TvSeriesDetailGenre = {
  id: number;
  name: string;
};

export type TvEpisode = {
  id: number;
  name: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  air_date: string | null;
  episode_number: number;
  episode_type: string;
  production_code: string | null;
  runtime: number | null;
  season_number: number;
  show_id: number;
  still_path: string | null;
};

export type TvSeriesDetailNetwork = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

export type TvSeriesDetailProductionCompany = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

export type TvSeriesDetailProductionCountry = {
  iso_3166_1: string;
  name: string;
};

export type TvSeriesDetailSeason = {
  air_date: string | null;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
};

export type TvSeriesDetailSpokenLanguage = {
  english_name: string;
  iso_639_1: string;
  name: string;
};

export type TvSeason = {
  id: number;
  _id: string;
  air_date: string | null;
  episodes: TvEpisode[];
};
