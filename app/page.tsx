import { PopularMovies } from "./movies/_shared/popular";
import { TrendingInIndoMovies } from "./_components/_home/popular-id";
import { TopRatedMovies } from "./_components/_home/top-rated";
import { TrendingMovies } from "./_components/_home/trending";
import { Movies } from "./movies/_shared/movies";

export default function Home() {
  return (
    <main className="flex flex-col gap-16">
      <PopularMovies />
      <TrendingMovies />
      <TrendingInIndoMovies />
      <TopRatedMovies />
      <Movies filter={{ page: 1}} />
    </main>
  );
}
