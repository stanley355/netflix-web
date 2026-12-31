import Image from "next/image";

export default function Loading() {
  return (
    <main className="container mx-auto p-4 mt-20 flex flex-col gap-4 h-screen justify-center">
      <Image
        src="/images/logo.png"
        alt="Pilm"
        width={1200}
        height={600}
        className="w-full animate-pulse h-auto lg:max-w-96 mx-auto"
      />

      <div className="flex flex-col gap-2 text-center">
        <p className="text-lg font-bold">Harap tunggu sebentar</p>
        <p className="italic">Orang sabar disayang Tuhan</p>
      </div>
    </main>
  );
}
