import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MoviePlayer } from "./_components/player";
import { Credits } from "./_components/credits";

type PageProps = {
  params: Promise<{ movieId: string }>;
};

async function MovieDetailPage({ params }: { params: Promise<{ movieId: string }> }) {
  const { movieId } = await params;
  if (!movieId) notFound();

  return <div className="flex flex-col gap-4">
  <MoviePlayer movieId={movieId} />
  <Credits movieId={movieId} />
  </div>
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <MovieDetailPage params={params} />
    </Suspense>
  );
}
