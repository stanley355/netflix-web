
import { queryOptions, type QueryKey} from "@tanstack/react-query";

type ApiFn = (...args: never[]) => Promise<unknown>;

export type ApiData<TFn extends ApiFn> = Awaited<ReturnType<TFn>>;
export type ExtraQueryOptions<
  TData,
  TQueryKey extends QueryKey = QueryKey,
  TError = Error,
> = Omit<
  Parameters<typeof queryOptions<TData, TError, TData, TQueryKey>>[0],
  "queryKey" | "queryFn"
>;
