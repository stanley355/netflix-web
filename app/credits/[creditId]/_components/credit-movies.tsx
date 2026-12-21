import { MovieCard } from "@/app/movies/_shared/movie-card";
import { Tmdb } from "@/lib/types";

export const CreditMovies = ({
  castedMovies,
}: {
  castedMovies: Tmdb.PersonDetailMovieCreditsCast[];
}) => {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="font-bold">Movies</h3>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5 gap-y-4">
        {castedMovies.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </section>
  );
};
