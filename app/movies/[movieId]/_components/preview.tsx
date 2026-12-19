import { Button } from "@/components/ui/button";
import { env } from "@/lib/env";
import type { Tmdb } from "@/lib/types";
import { TbStar } from "react-icons/tb";

export const Preview = ({
  movie,
  onWatchClick,
}: {
  movie: Tmdb.MovieDetail;
  onWatchClick: () => void;
}) => {
  return (
    <div
      style={{
        backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="bg-primary/20 text-primary-foreground backdrop-blur p-4 mt-80">
        <div className="lg:max-w-[50vw] mx-auto">
          <h3 className="line-clamp-1 font-bold text-lg lg:text-xl">{movie.title}</h3>
          <p className="italic">{movie.tagline}</p>

          <ul className="text-xs my-1 font-geist-sans flex items-center list-disc gap-2 list-inside">
            {movie.genres.map((m) => (
              <li key={m.name}>{m.name}</li>
            ))}
          </ul>
          <div className="flex items-center gap-2 text-xs my-1 lg:text-sm">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            <span>
              {movie.vote_average} / {movie.vote_count} reviews
            </span>
          </div>
          <p className="text-sm line-clamp-3 lg:text-sm font-sans">
            {movie.overview}
          </p>

          <Button
            onClick={onWatchClick}
            size="lg"
            className="w-full mt-4 lg:w-fit"
          >
            WATCH NOW
          </Button>
        </div>
      </div>
    </div>
  );
};
