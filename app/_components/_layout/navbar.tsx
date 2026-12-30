"use client";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SearchDialog } from "./search/dialog";
import { TbDeviceTv, TbMovie } from "react-icons/tb";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll(); // sync initial position on mount
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-10 p-2",
        "transition-[background-color] duration-300 ease-in-out",
        scrolled && "bg-background/25 backdrop-blur-xl ",
      )}
    >
      <div className="container mx-auto flex items-center justify-between">
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "link", size: "lg" }),
            "size-fit",
          )}
        >
          <Image
            src="/images/logo.png"
            alt="Pilm"
            width={64}
            height={32}
            className="w-full h-auto "
          />
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/movies"
            className={cn(
              buttonVariants({ variant: "link", size: "lg" }),
              "rounded",
            )}
          >
            <TbMovie />
            Movies
          </Link>
          <Link
            href="/series"
            className={cn(
              buttonVariants({ variant: "link", size: "lg" }),
              "rounded",
            )}
          >
            <TbDeviceTv />
            Series
          </Link>

          <SearchDialog />
        </div>
      </div>
    </nav>
  );
};
