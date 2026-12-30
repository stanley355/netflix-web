import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SearchForm } from "./_components/search-form";

type PageProps = {
  searchParams: Promise<{ q: string }>;
};

async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  if (!q) notFound();

  return (
    <div className="flex flex-col container mx-auto mt-20 p-4 gap-4">
      <h1>Search Results for &quot;{q}&quot;</h1>
      <SearchForm defaultQuery={q} isDialog={false} />
    </div>
  );
}

export default function Page({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <SearchPage searchParams={searchParams} />
    </Suspense>
  );
}
