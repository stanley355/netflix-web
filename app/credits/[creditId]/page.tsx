import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Detail } from "./_components/detail";

type PageProps = {
  params: Promise<{ creditId: string }>;
};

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
