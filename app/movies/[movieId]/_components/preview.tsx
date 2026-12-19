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
      className="h-[60vh]"
      style={{
        backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${movie.backdrop_path})`,
        backgroundSize: "cover",
        backgroundPosition: "top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="px-4">
        <div
          className="
            flex flex-col  p-4 rounded mt-40 mx-auto sm:mx-0 sm:max-w-96 lg:max-w-[35%] sm:mt-60  xl:ml-20 2xl:ml-40
            bg-primary/20 text-primary-foreground backdrop-blur backdrop-saturate-150
          "
        >
          <h3 className="font-bold line-clamp-1 xl:text-lg">{movie.title}</h3>
          <ul className="text-xs my-1 font-geist-sans flex items-center list-disc gap-1 list-inside">
            {movie.genres.map((m) => (
              <li key={m.name}>{m.name}</li>
            ))}
          </ul>
          <div className="flex items-center gap-2 text-xs mb-1 xl:text-sm">
            <TbStar className="text-yellow-500" />
            <span>
              {movie.vote_average} / {movie.vote_count} reviews
            </span>
          </div>
          <p className="text-xs line-clamp-5 xl:text-sm">{movie.overview}</p>

          <Button onClick={onWatchClick} className="w-fit mt-4 ">
            Watch Now
          </Button>
        </div>
      </div>
    </div>
  );
};
