import type { ImageKey } from "./media";

export type TourCategory = "domestic" | "international";

export interface ItineraryDay { day: number; title: string; summary: string }
export interface Faq { q: string; a: string }

export interface Tour {
  id: string;
  slug: string;
  name: string;
  destination: string;
  country: string;
  category: TourCategory;
  durationDays: number;
  /** Illustrative demo price in INR, not a client offer */
  startingPriceInr: number;
  description: string;
  cover: ImageKey;
  gallery: ImageKey[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  featured: boolean;
  bestSeason: string;
  departureDates: string[];
  faqs: Faq[];
}
