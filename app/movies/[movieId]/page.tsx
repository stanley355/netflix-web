import { Suspense } from "react";
import { notFound } from "next/navigation";
import { MoviePlayer } from "./_components/player";

type PageProps = {
  params: Promise<{ movieId: string }>;
};

async function MovieDetailPage({ params }: { params: Promise<{ movieId: string }> }) {
  const { movieId } = await params;
  if (!movieId) notFound();

  return <MoviePlayer movieId={movieId} />
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <MovieDetailPage params={params} />
    </Suspense>
  );
}
