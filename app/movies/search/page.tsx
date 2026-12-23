import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { tmdbApi } from "@/lib/api";
import { createMetadata } from "@/lib/util/seo/create-metadata";
import { parseReleaseYear } from "@/lib/util/parse-release-year";
import {
  SEO_DESCRIPTION_FALLBACK,
  SEO_TITLE_FALLBACK,
} from "@/lib/constants/seo-fallback";
import { env } from "@/lib/env";
import { SearchForm } from "./_components/search-form";

type PageProps = {
  searchParams: Promise<{ q: string }>;
};

async function MovieSearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  if (!q) notFound();

  return (
    <div className="flex flex-col container mx-auto mt-20 p-4">
      <SearchForm defaultQuery={q} isDialog={false} />
    </div>
  );
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <MovieSearchPage searchParams={searchParams} />
    </Suspense>
  );
}
