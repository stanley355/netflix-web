import { PopularMovies } from "./movies/_shared/popular";
import { TrendingInIndoMovies } from "./_components/_home/popular-id";
import { TrendingMovies } from "./_components/_home/trending";
import { Movies } from "./movies/_shared/movies";
import { TrendingTv } from "./_components/_home/trending-tv";

export default function Home() {
  return (
    <main className="flex flex-col gap-16">
      <PopularMovies />
      <TrendingInIndoMovies />
      <TrendingMovies />
      <TrendingTv />
      <Movies filter={{ page: 1 }} />
    </main>
  );
}
