import type { Metadata } from "next";

import { photos, type PhotoId } from "@/components/marketing/photos";
import { siteConfig } from "@/config/site";

export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: PhotoId;
}): Metadata {
  const photo = image ? photos[image] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      type: "website",
      images: photo
        ? [{ url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }]
        : undefined,
    },
  };
}
