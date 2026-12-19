import type { Metadata } from "next";
import { Suspense } from "react";
import { T } from "@/components/ui/T";
import { PageHeader } from "@/components/ui/PageHeader";
import { TourListing } from "@/components/tours/TourListing";
import { getToursByCategory } from "@/data/tours";

export const metadata: Metadata = {
  title: "International Tours",
  description: "Nepal, Dubai, Thailand, Singapore, Bali, Switzerland and Maldives tour packages from Pune.",
  openGraph: { title: "International Tours | Shivsagar Tours & Travels" },
};

export default function InternationalToursPage() {
  return (
    <>
      <PageHeader title={<T k="p.intl" />} intro={<T k="p.intlIntro" />} crumbs={[{ label: <T k="p.home" />, href: "/" }, { label: <T k="p.intl" /> }]} />
      <Suspense fallback={null}>
        <TourListing tours={getToursByCategory("international")} groupLabel="l.country" />
      </Suspense>
    </>
  );
}
