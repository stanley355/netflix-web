import { TmdbQuery } from "@/lib/types";
import { Movies } from "./_shared/movies";
import { Suspense } from "react";
import { PopularMovies } from "./_shared/popular";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/util/seo/create-metadata";

export const metadata: Metadata = createMetadata({
  title: "Movies / Pilm",
  description:
    "Nonton film online dalam HD. Temukan rilisan terbaru, film populer, dan judul pilihan dari setiap genre.",
  path: "/movies",
});

type PageProps = {
  searchParams: Promise<TmdbQuery.DiscoverMovieQuery>;
};

async function MoviesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <main className="flex flex-col gap-16">
      <PopularMovies />
      <Movies filter={params} />
    </main>
  );
}

export default async function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <MoviesPage searchParams={searchParams} />
    </Suspense>
  );
}
