
import { TmdbQuery } from "@/lib/types";
// import { Movies } from "./_shared/movies";
import { Suspense } from "react";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/util/seo/create-metadata";
import { PopularSeries } from "./_components/popular";

export const metadata: Metadata = createMetadata({
  title: "TV Sereis / Pilm",
  description:
    "Nonton serial TV online dalam HD. Temukan serial terbaru, drama yang lagi tren, dan serial seru dari setiap genre.",
  path: "/movies",
});

type PageProps = {
  searchParams: Promise<TmdbQuery.DiscoverQuery>;
};

async function MoviesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <main className="flex flex-col gap-16">
      <PopularSeries />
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
