import Image from "next/image";
import { env } from "@/lib/env";
import { Tmdb } from "@/lib/types";

export const Biography = ({ data }: { data: Tmdb.PersonDetail }) => {
  return (
    <section className="flex flex-col gap-4 items-center lg:flex-row">
      <div className="size-36 border rounded-full">
        <Image
          src={`${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${data?.profile_path}`}
          alt={data.name}
          width={200}
          height={200}
          className="object-cover w-full h-full rounded-full"
        />
      </div>
      <div className="lg:flex-1">
        <h1 className="text-center lg:text-left text-lg font-bold">
          {data.name}
        </h1>
        <p className="italic text-xs">{data.biography}</p>
      </div>
    </section>
  );
};
