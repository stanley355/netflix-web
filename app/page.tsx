import { TrendingInIndoMovies } from "./_components/_home/popular-id";
import { TrendingMovies } from "./_components/_home/trending";
import { Movies } from "./movies/_shared/movies";
import { TrendingTv } from "./_components/_home/trending-tv";
import { Popular } from "./_components/_home/popular";

export default function Home() {
  return (
    <main className="flex flex-col gap-16">
      <Popular />
      <TrendingInIndoMovies />
      <TrendingMovies />
      <TrendingTv />
      <Movies filter={{ page: 1 }} />
    </main>
  );
}
