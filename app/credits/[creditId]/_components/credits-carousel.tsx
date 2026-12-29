import Link from "next/link";
import Image from "next/image";
import { env } from "@/lib/env";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { TbUser } from "react-icons/tb";
import { Tmdb } from "@/lib/types";

export const CreditsCarousel = ({
  data,
}: {
  data: Tmdb.Credits | null | undefined;
}) => {
  if (!data) {
    return <>Something went wrong</>;
  }
  return (
    <Carousel className="w-full">
      <CarouselContent className="ml-1">
        {data.cast.map((cast) => (
          <CarouselItem
            key={cast.credit_id}
            className="basis-1/3 pl-1 sm:basis-1/4 lg:basis-1/6 xl:basis-1/8 2xl:basis-1/10"
          >
            <Link
              href={`/credits/${cast.id}`}
              className="flex flex-col gap-4 items-center border border-transparent hover:border-border py-2 rounded"
            >
              {cast.profile_path ? (
                <Image
                  src={`${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${cast.profile_path}`}
                  alt={cast.name}
                  width={200}
                  height={200}
                  className="rounded-full size-24 object-cover"
                />
              ) : (
                <div className="rounded-full size-24 border">
                  <TbUser className="w-full h-auto text-primary-foreground" />
                </div>
              )}

              <div className="text-xs text-center">
                <p className="font-bold line-clamp-2">{cast.character}</p>
                <p className="italic line-clamp-1">{cast.name}</p>
              </div>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};
