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
import { TbMenu, TbX } from "react-icons/tb";
import { useRef } from "react";
import { NAVBAR_LINKS } from "./navbar";
import Link from "next/link";

export const NavbarDialog = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          buttonVariants({ size: "icon", variant: "ghost" }),
          "rounded-full lg:hidden",
        )}
      >
        <TbMenu />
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
        <div className="grid grid-cols-2 gap-4">
          {NAVBAR_LINKS.map((link) => (
            <Link
              href={link.href}
              key={link.label}
              title={link.label}
              target={link.isBlank ? "_blank" : "_self"}
              className={cn(
                buttonVariants({ variant: "link", size: "lg" }),
                "mr-auto",
              )}
              onClick={() => closeRef.current?.click()}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
