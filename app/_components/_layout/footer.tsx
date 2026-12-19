import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="w-full p-4  bg-primary text-primary-foreground text-xs mt-16">
      <div className="container mx-auto flex flex-col sm:flex-row gap-4 sm:items-center justify-between ">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "link", size: "icon-sm" }))}
        >
          <Image
            src="/images/logo.png"
            alt="Pilm"
            width={180}
            height={180}
            className="w-full h-auto"
          />
        </Link>

        <div className="flex flex-col gap-2">
          <p className="font-bold">Dibuat tanpa AI</p>
          <p>
            PILM does not host, store, or distribute any media files. All
            content is automatically grabbed from third-party providers on the
            Internet.
          </p>
        </div>

        <div />
      </div>
    </footer>
  );
};
