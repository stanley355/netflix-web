"use client";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { TMDB_GENRES } from "@/lib/constants/tmdb-genres";
import { TMDB_COUNTRIES } from "@/lib/constants/tmdb-countries";
import { Button } from "@/components/ui/button";
import { TmdbQuery } from "@/lib/types";
import { useRouter } from "next/navigation";
import qs from "qs";

const currentYear: number = new Date().getFullYear();
const YEARS: number[] = Array.from(
  { length: currentYear - 1946 + 1 },
  (_, index) => currentYear - index,
);

const formSchema = z.object({
  genre: z.string(),
  country: z.string(),
  year: z.string(),
});

export const FilterForm = ({
  onSubmission,
  filter,
}: {
  onSubmission: () => void;
  filter: Partial<TmdbQuery.DiscoverMovieQuery>;
}) => {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      genre: filter?.with_genres ?? "",
      country: filter?.with_origin_country ?? "",
      year: filter?.primary_release_year
        ? String(filter.primary_release_year)
        : "",
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    const filter: TmdbQuery.DiscoverMovieQuery = {
      with_genres: data.genre,
      primary_release_year: +data.year,
      with_origin_country: data.country,
      page: 1,
    };
    const searchParams = qs.stringify(filter, { addQueryPrefix: true });
    router.push("/movies" + searchParams + "#movies");
    onSubmission();
  }

  return (
    <form
      className="flex flex-col gap-8"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <Controller
        name="genre"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="genre">GENRE</FieldLabel>
            <NativeSelect {...field}>
              <NativeSelectOption value="">Select Genre</NativeSelectOption>
              {TMDB_GENRES.map((gen) => (
                <NativeSelectOption value={gen.id} key={gen.name}>
                  {gen.name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="country"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="country">COUNTRY</FieldLabel>
            <NativeSelect {...field}>
              <NativeSelectOption value="">Select Country</NativeSelectOption>
              {TMDB_COUNTRIES.map((coun) => (
                <NativeSelectOption
                  value={coun.iso_3166_1}
                  key={coun.native_name}
                >
                  {coun.english_name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="year"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="year">YEAR</FieldLabel>
            <NativeSelect {...field}>
              <NativeSelectOption value="">Select Year</NativeSelectOption>
              {YEARS.map((year) => (
                <NativeSelectOption value={year} key={year}>
                  {year}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="flex items-center justify-between">
        <Button type="button" onClick={() => form.reset()} variant="secondary">
          Reset
        </Button>
        <Button type="submit">Apply Filter</Button>
      </div>
    </form>
  );
};
