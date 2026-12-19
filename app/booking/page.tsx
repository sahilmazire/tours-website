import type { Metadata } from "next";
import { T } from "@/components/ui/T";
import { Suspense } from "react";
import { BookingForm } from "@/components/forms/BookingForm";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Booking Enquiry", description: "Send a booking enquiry for a Shivsagar Tours & Travels package." };

export default function BookingPage() {
  return (
    <>
      <PageHeader title={<T k="p.booking" />} intro={<T k="p.bookingIntro" />} crumbs={[{ label: <T k="p.home" />, href: "/" }, { label: <T k="p.booking" /> }]} />
      <div className="container-site py-12 lg:py-16">
        <Suspense fallback={null}><BookingForm /></Suspense>
      </div>
    </>
  );
}
