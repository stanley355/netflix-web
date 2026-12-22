import { env } from "../../env";
import { Seo } from "../../types";
import { normalizeSeoText, SEO_DESCRIPTION_MAX_LENGTH, SEO_TITLE_MAX_LENGTH } from "./normalise-seo-text";

export function createMetadata({
  title,
  description,
  path,
  image = "/images/logo.png",
  index = true,
}: Seo.Metadata) {
  const HOST = env.NEXT_PUBLIC_HOST_URL.replace(/\/+$/, "");
  const PATH = path.startsWith("/") ? path : `/${path}`;
  const CANONICAL_URL = `${HOST}${PATH === "/" ? "" : PATH}`;
  const ROBOTS = { index, follow: true };

  return {
    title: normalizeSeoText(title, SEO_TITLE_MAX_LENGTH),
    description: normalizeSeoText(description, SEO_DESCRIPTION_MAX_LENGTH),
    twitter: {
      title,
      description,
      site: "@pilm",
      creator: "@pilm",
      card: "summary_large_image" as const,
      images: [image],
    },
    openGraph: {
      type: "website" as const,
      url: CANONICAL_URL,
      title,
      description,
      siteName: "Pilm",
      locale: "id_ID",
      images: [image],
    },
    appleWebApp: true,
    applicationName: "Pilm",
    alternates: {
      canonical: CANONICAL_URL,
    },
    robots: ROBOTS,
  };
}
