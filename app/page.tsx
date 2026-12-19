import { PopularMovies } from "./_components/_home/popular";
import { TrendingInIndoMovies } from "./_components/_home/popular-id";
import { TopRatedMovies } from "./_components/_home/top-rated";
import { TrendingMovies } from "./_components/_home/trending";

export default function Home() {
  return (
    <main className="flex flex-col gap-16">
      <PopularMovies />
      <TrendingMovies />
      <TrendingInIndoMovies />
      <TopRatedMovies />
    </main>
  );
}
