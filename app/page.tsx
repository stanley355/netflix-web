import { PopularMovies } from "./_components/_home/popular";
import { TrendingMovies } from "./_components/_home/trending";

export default function Home() {
  return (
    <main className="flex flex-col ">
      <PopularMovies />
      <TrendingMovies />
    </main>
  );
}
