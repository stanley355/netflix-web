import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Detail } from "./_components/detail";
import { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { tmdbApi } from "@/lib/api";
import { createMetadata } from "@/lib/util/seo/create-metadata";
import { SEO_DESCRIPTION_FALLBACK, SEO_TITLE_FALLBACK } from "@/lib/constants/seo-fallback";
import { env } from "@/lib/env";

type PageProps = {
  params: Promise<{ creditId: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  "use cache";
  const { creditId } = await params;
  cacheTag(`/credits/${creditId}`);
  cacheLife("hours");

  const credit = await tmdbApi.findPersonDetail(creditId);
  if (credit) {
    return createMetadata({
      title: `Film ${credit.name} / Pilm`,
      description: `Film dan serial TV ${credit.name} di Pilm. Lihat filmografi lengkap dan nonton setiap judul online dalam HD.`,
      image: `${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${credit.profile_path}`,
      path: `/credits/${creditId}`,
    });
  }

  return createMetadata({
    title:  SEO_TITLE_FALLBACK,
    description:  SEO_DESCRIPTION_FALLBACK,
    path: `/credits/${creditId}`,
  });
}

async function CreditPage({ params }: PageProps) {
  const { creditId } = await params;
  if (!creditId) notFound();

  return (
    <main className="container mx-auto p-4 mt-20">
      <Detail creditId={creditId} />
    </main>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<></>}>
      <CreditPage params={params} />
    </Suspense>
  );
}
