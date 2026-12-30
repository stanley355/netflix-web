import { env } from "@/lib/env";
import { Tmdb } from "@/lib/types";
import Link from "next/link";
import { MdReviews } from "react-icons/md";
import { TbStar } from "react-icons/tb";

export const EpisodeCard = ({
  seriesId,
  episode,
}: {
  seriesId: string;
  episode: Tmdb.TvEpisode;
}) => {
  return (
    <Link
      className="flex flex-col gap-2"
      href={`/series/${seriesId}/seasons/${episode.season_number}/episodes/${episode.episode_number}`}
    >
      <div
        className="rounded p-2"
        style={{
          backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${episode.still_path})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="font-bold text-lg">
          S{episode.season_number}E{episode.episode_number}
        </div>

        <div className="text-sm line-clamp-1 mt-40 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            {episode.vote_average.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <MdReviews />
            {episode.vote_count}
          </span>
        </div>
      </div>

      <p className="text-sm line-clamp-2">{episode.name}</p>
      <p className="text-xs line-clamp-2 text-muted-foreground">
        {episode.overview}
      </p>
    </Link>
  );
};
