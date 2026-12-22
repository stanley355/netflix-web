import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import TanstackProvider from "@/components/providers/tanstack-provider";
import { Navbar } from "./_components/_layout/navbar";
import { Footer } from "./_components/_layout/footer";
import { createMetadata } from "@/lib/util/seo/create-metadata";
import { SEO_DESCRIPTION_FALLBACK, SEO_TITLE_FALLBACK } from "@/lib/constants/seo-fallback";
import { GoogleAnalytics } from '@next/third-parties/google'
import { env } from "@/lib/env";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = createMetadata({
  title: SEO_TITLE_FALLBACK,
  description: SEO_DESCRIPTION_FALLBACK,
  path: ""
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-mono",
        jetbrainsMono.variable,
      )}
    >
      <TanstackProvider>
        <body className="min-h-full flex flex-col w-full">
          <GoogleAnalytics gaId={env.NEXT_PUBLIC_GA_ID} />
          <Navbar />
          {children}
          <Footer />
        </body>
      </TanstackProvider>
    </html>
  );
}
