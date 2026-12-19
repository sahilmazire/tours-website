import type { Metadata } from "next";
import { Suspense } from "react";
import { T } from "@/components/ui/T";
import { PageHeader } from "@/components/ui/PageHeader";
import { TourListing } from "@/components/tours/TourListing";
import { getToursByCategory } from "@/data/tours";

export const metadata: Metadata = {
  title: "Domestic Tours",
  description: "Char Dham, Kashmir, Goa, Kerala, Rajasthan and more domestic tour packages from Pune.",
  openGraph: { title: "Domestic Tours | Shivsagar Tours & Travels" },
};

export default function DomesticToursPage() {
  return (
    <>
      <PageHeader title={<T k="p.dom" />} intro={<T k="p.domIntro" />} crumbs={[{ label: <T k="p.home" />, href: "/" }, { label: <T k="p.dom" /> }]} />
      <Suspense fallback={null}>
        <TourListing tours={getToursByCategory("domestic")} groupLabel="l.destination" />
      </Suspense>
    </>
  );
}
