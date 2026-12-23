"use client";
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
import { TbSearch, TbX } from "react-icons/tb";
import { SearchForm } from "../../../movies/search/_components/search-form";
import { useRef } from "react";

export const SearchDialog = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          buttonVariants({ size: "icon", variant: "outline" }),
          "rounded-full",
        )}
      >
        <TbSearch />
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader className="flex-row items-center justify-between">
          <DialogTitle>Search</DialogTitle>
          <DialogClose
            ref={closeRef}
            className={cn(buttonVariants({ variant: "ghost" }))}
          >
            <TbX />
          </DialogClose>
        </DialogHeader>
        <SearchForm isDialog onSearchSubmit={() => closeRef.current?.click()} />
      </DialogContent>
    </Dialog>
  );
};
