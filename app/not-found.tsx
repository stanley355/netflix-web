import { Button, buttonVariants } from "@/components/ui/button";
import { DISCORD_LINK, TELEGRAM_LINK } from "@/lib/constants/contacts";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import { TbBrandDiscord, TbBrandTelegram, TbHome } from "react-icons/tb";


export default function NotFound() {
  return (
    <main className="container mx-auto p-4 mt-20 flex flex-col gap-4 h-screen ">
      <Image
        src="/images/logo.png"
        alt="Pilm"
        width={1200}
        height={600}
        className="w-full h-auto lg:max-w-96 mx-auto"
      />

      <p className="text-lg font-bold text-center">404 Not Found!</p>
      <div className="flex flex-col gap-4 max-w-96 mx-auto">
        <div className="flex flex-col gap-4">
          <p>Tersesat dan tak tau arah jalan pulang?</p>
          <Button>
            <TbHome />
            Back to Home
          </Button>
        </div>

        <div className="flex flex-col gap-4">
          <p>Malu bertanya, sesat di jalan:</p>

          <div className="grid grid-cols-2 gap-4">
            <Link
              href={TELEGRAM_LINK}
              className={cn(buttonVariants({ variant: "secondary" }))}
            >
              <TbBrandTelegram />
              Telegram
            </Link>
            <Link
              href={DISCORD_LINK}
              className={cn(buttonVariants({ variant: "secondary" }))}
            >
              <TbBrandDiscord />
              Discord
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
