import { Suspense } from "react";
import { notFound } from "next/navigation";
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
