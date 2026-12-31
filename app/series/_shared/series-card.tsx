import { env } from "@/lib/env";
import { Tmdb } from "@/lib/types";
import { parseReleaseYear } from "@/lib/util/parse-release-year";
import Link from "next/link";
import { MdReviews } from "react-icons/md";
import { TbStar } from "react-icons/tb";

export const TvSeriesCard = ({
  series,
  index,
}: {
  series: Tmdb.TvSeries;
  index: number;
}) => {
  return (
    <Link
      href={`/series/${series.id}`}
      className="flex flex-col gap-2"
      title={series.original_name}
    >
      <div
        className="rounded p-2"
        style={{
          backgroundImage: `url(${env.NEXT_PUBLIC_TMDB_IMAGE_URL}/original/${series.poster_path})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="font-bold text-lg">{index + 1}</div>
        <div className="text-sm line-clamp-1 mt-40 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <TbStar className="fill-yellow-500 stroke-yellow-500" />
            {series.vote_average.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <MdReviews />
            {series.vote_count}
          </span>
        </div>
      </div>

      <div className="text-sm line-clamp-2">
        <span>{series.name}</span>

        {series?.first_air_date && (
          <span>({parseReleaseYear(series.first_air_date)})</span>
        )}
      </div>
    </Link>
  );
};
