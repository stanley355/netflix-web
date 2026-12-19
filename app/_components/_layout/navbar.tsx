import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-10 py-2 px-4">
      <div className="container mx-auto">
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
      </div>
    </nav>
  );
};
