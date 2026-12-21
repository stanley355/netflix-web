"use client";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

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
        scrolled &&
          "bg-background/50 backdrop-blur-xl top-2 left-[50%] rounded container border translate-x-[-50%]",
      )}
    >
      <div className="container mx-auto">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "link", size: "lg" }))}
        >
          <Image
            src="/images/logo.png"
            alt="Pilm"
            width={36}
            height={18}
            className="w-full h-auto "
          />
        </Link>
      </div>
    </nav>
  );
};
