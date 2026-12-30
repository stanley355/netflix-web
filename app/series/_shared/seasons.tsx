"use client";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbHooks } from "@/lib/hooks";
import { Api, Tmdb } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { EpisodeCard } from "./episode-card";

const filterAiredEpisodes = (episodes: Tmdb.TvEpisode[]) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const todayISO = `${year}-${month}-${day}`;

  return episodes.filter(
    (ep) => typeof ep.air_date === "string" && ep.air_date < todayISO,
  );
};

const SeasonsToggle = ({
  numberOfSeasons,
  onSeasonChange,
  activeSeason,
}: {
  numberOfSeasons: number;
  onSeasonChange: (seasonNumber: number) => void;
  activeSeason?: number;
}) => {
  return (
    <NativeSelect
      defaultValue={activeSeason ?? numberOfSeasons}
      onChange={(e) => onSeasonChange(+e.target.value)}
    >
      {Array.from({ length: numberOfSeasons }).map((_, index) => (
        <NativeSelectOption key={`seasons_${index}`} value={index + 1}>
          Season {index + 1}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
};

const SeasonEpisodes = ({
  isLoading,
  data,
  seriesId,
}: {
  isLoading: boolean;
  data: Api<Tmdb.TvSeason> | undefined;
  seriesId: string;
}) => {
  if (isLoading) {
    return <Skeleton className="w-full h-96 animate-pulse" />;
  }

  if (!data?.data || data?.data.episodes.length === 0) {
    return <></>;
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-5 gap-y-4">
      {filterAiredEpisodes(data?.data.episodes).map((eps) => (
        <EpisodeCard episode={eps} key={eps.id} seriesId={seriesId} />
      ))}
    </div>
  );
};

export const Seasons = ({
  seriesId,
  numberOfSeasons,
  activeSeason,
}: {
  seriesId: string;
  numberOfSeasons: number;
  activeSeason?: number;
}) => {
  const [currentSeason, setCurrentSeason] = useState(
    activeSeason ?? numberOfSeasons,
  );
  const { data, isLoading } = useQuery(
    tmdbHooks.tvSeasonDetailOptions(seriesId, currentSeason),
  );

  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">Episodes</h3>
        <SeasonsToggle
          activeSeason={activeSeason}
          numberOfSeasons={numberOfSeasons}
          onSeasonChange={setCurrentSeason}
        />
      </div>
      <SeasonEpisodes isLoading={isLoading} data={data} seriesId={seriesId} />
    </div>
  );
};
