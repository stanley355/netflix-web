import { buttonVariants } from "@/components/ui/button";
import { env } from "@/lib/env";
import type { Tmdb } from "@/lib/types";
import { minuteToHour } from "@/lib/util/minute-to-hour";
import { cn } from "cn";
import { TbStar } from "react-icons/tb";

export const Preview = ({
  movie,
  onWatchClick,
}: {
  movie: Tmdb.MovieDetail ;
  onWatchClick: () => void;
}) => {
  const runtime = minuteToHour(movie.runtime ?? 0);
  return (
    <div
      className="h-[75vh] relative "
      style={{
        backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-primary/25 backdrop-blur-lg p-4 absolute bottom-0 left-0 w-full ">
        <div className="lg:max-w-[50vw] mx-auto">
          <p className="italic text-xs lg:text-sm">{movie.tagline}</p>
          <h3 className="line-clamp-1 font-bold text-lg lg:text-xl">
            {movie.title}
          </h3>

          <div className="text-xs flex items-center gap-2 lg:text-sm">
            <span className="px-1 py-0.5 bg-accent text-accent-foreground uppercase rounded">
              {movie.original_language}
            </span>
            <span>
              {runtime.hours ? `${runtime.hours} hours` + " " : ""}
              {`${runtime.minutes} mins`}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs my-1 lg:text-sm">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            <span>
              {movie.vote_average} / {movie.vote_count} reviews
            </span>
          </div>

          <ul className="text-xs my-1 font-geist-sans flex items-center list-disc gap-2 list-inside">
            {movie.genres.map((m) => (
              <li key={m.name}>{m.name}</li>
            ))}
          </ul>
          <p className="text-sm line-clamp-3 lg:text-sm font-sans">
            {movie.overview}
          </p>

          <a
            onClick={onWatchClick}
            className={cn(
              buttonVariants({ size: "lg" }),
              "w-full my-4 lg:w-fit",
            )}
            href={env.NEXT_PUBLIC_ADSTERRA_SMARTLINK}
            target={"_blank"}
            rel={"nofollow sponsored noopener noreferrer"}
          >
            WATCH NOW
          </a>

          <p className="text-xs">* ADS will only show twice</p>
        </div>
      </div>
    </div>
  );
};
