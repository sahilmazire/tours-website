import { EnquiryCta } from "@/components/home/EnquiryCta";
import { FeaturedTours } from "@/components/home/FeaturedTours";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { Hero } from "@/components/home/Hero";
import { Offers } from "@/components/home/Offers";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { SearchBar } from "@/components/home/SearchBar";
import { Testimonials } from "@/components/home/Testimonials";
import { TourSplit } from "@/components/home/TourSplit";
import { WhyChoose } from "@/components/home/WhyChoose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="container-site relative z-10 -mt-12">
        <SearchBar />
      </div>
      <PopularDestinations />
      <FeaturedTours />
      <TourSplit />
      <WhyChoose />
      <Offers />
      <Testimonials />
      <GalleryStrip />
      <EnquiryCta />
    </>
  );
}
