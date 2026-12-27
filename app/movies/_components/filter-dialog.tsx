import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "cn";
import { TbX } from "react-icons/tb";
import { FilterForm } from "./filter";
import { useRef } from "react";
import { TmdbQuery } from "@/lib/types";

export const FilterDialog = ({
  filter,
}: {
  filter: TmdbQuery.DiscoverMovieQuery;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog>
      <DialogTrigger className={cn(buttonVariants({}))}>Filter</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        style={{
          backgroundImage: `url(/images/icon.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <DialogHeader className="flex-row items-center justify-between">
          <DialogTitle>Filters</DialogTitle>
          <DialogClose
            ref={closeRef}
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
          >
            <TbX />
          </DialogClose>
        </DialogHeader>
        <FilterForm
          filter={filter}
          onSubmission={() => closeRef.current?.click()}
        />
      </DialogContent>
    </Dialog>
  );
};
