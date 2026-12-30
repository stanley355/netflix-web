import { TmdbQuery } from "@/lib/types";
// import { Movies } from "./_shared/movies";
import { Suspense } from "react";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/util/seo/create-metadata";
import { PopularSeries } from "./_components/popular";
import { Series } from "./_shared/series";

export const metadata: Metadata = createMetadata({
  title: "TV Series / Pilm",
  description:
    "Nonton serial TV online dalam HD. Temukan serial terbaru, drama yang lagi tren, dan serial seru dari setiap genre.",
  path: "/movies",
});

type PageProps = {
  searchParams: Promise<TmdbQuery.DiscoverQuery>;
};

async function SeriesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <main className="flex flex-col gap-16">
      <PopularSeries />
      <Series filter={params} />
    </main>
  );
}

export default async function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <SeriesPage searchParams={searchParams} />
    </Suspense>
  );
}
