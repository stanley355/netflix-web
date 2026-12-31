"use client";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SearchDialog } from "./search/dialog";
import {
  TbBrandDiscord,
  TbBrandTelegram,
  TbDeviceTv,
  TbHome,
  TbMovie,
} from "react-icons/tb";
import { DISCORD_LINK, TELEGRAM_LINK } from "@/lib/constants/contacts";
import { NavbarDialog } from "./navbar-dialog";

export const NAVBAR_LINKS = [
  {
    icon: <TbHome />,
    label: "Home",
    href: "/",
  },
  {
    icon: <TbMovie />,
    label: "Movie",
    href: "/movies",
  },
  {
    icon: <TbDeviceTv />,
    label: "Series",
    href: "/series",
  },
  {
    icon: <TbBrandTelegram />,
    label: "Telegram",
    href: TELEGRAM_LINK,
    isBlank: true,
  },
  {
    icon: <TbBrandDiscord />,
    label: "Discord",
    href: DISCORD_LINK,
    isBlank: true,
  },
];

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

        <div className="hidden lg:flex items-center">
          {NAVBAR_LINKS.map((link) => (
            <Link
              href={link.href}

              key={link.label}
              title={link.label}
              target={link.isBlank ? "_blank" : "_self"}
              className={cn(buttonVariants({ variant: "link", size: "lg" }))}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <SearchDialog />
          <NavbarDialog />
        </div>
      </div>
    </nav>
  );
};
