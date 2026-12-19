import type { Metadata } from "next";
import { T } from "@/components/ui/T";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Gallery", description: "Photos from the destinations we travel to." };

export default function GalleryPage() {
  return (
    <>
      <PageHeader title={<T k="p.gallery" />} intro={<T k="p.galleryIntro" />} crumbs={[{ label: <T k="p.home" />, href: "/" }, { label: <T k="p.gallery" /> }]} />
      <GalleryGrid />
    </>
  );
}
