export type Api<T> = {
  status: number;
  data: T | null;
  message: string;
};
