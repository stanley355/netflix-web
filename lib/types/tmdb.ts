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

export type MovieCredits = {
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
