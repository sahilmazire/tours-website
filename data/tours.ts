import type { Tour } from "./types";
import { extraTours } from "./tours-extra";

const COMMON_EXCLUSIONS = [
  "Personal expenses, tips and laundry",
  "Travel insurance",
  "Meals not mentioned in the itinerary",
  "Anything not listed under inclusions",
];

const baseTours: Tour[] = [
  {
    id: "t-001",
    slug: "char-dham-yatra-12-days",
    name: "Char Dham Yatra",
    destination: "Uttarakhand",
    country: "India",
    category: "domestic",
    durationDays: 12,
    startingPriceInr: 38500,
    description:
      "Visit Yamunotri, Gangotri, Kedarnath and Badrinath in one planned circuit, with Haridwar as the start and end point and rest days built in for the high-altitude stretches.",
    cover: "chardham",
    gallery: ["kedarnath", "badrinath", "gangotri", "yamunotri"],
    itinerary: [
      { day: 1, title: "Arrive Haridwar", summary: "Hotel check-in and evening Ganga Aarti at Har Ki Pauri." },
      { day: 2, title: "Haridwar to Barkot", summary: "Drive through the Mussoorie hills to Barkot, the base for Yamunotri." },
      { day: 3, title: "Yamunotri darshan", summary: "Drive to Jankichatti, then trek or pony to the temple and return to Barkot." },
      { day: 4, title: "Barkot to Uttarkashi", summary: "Drive to Uttarkashi and visit the Vishwanath Temple." },
      { day: 5, title: "Gangotri darshan", summary: "Day trip to Gangotri and back to Uttarkashi." },
      { day: 6, title: "Uttarkashi to Guptkashi", summary: "A long drive to the Kedarnath base region." },
      { day: 7, title: "Sonprayag to Kedarnath", summary: "Trek, pony or helicopter option to Kedarnath for the evening aarti." },
      { day: 8, title: "Kedarnath darshan and descent", summary: "Morning darshan, then return to Guptkashi." },
      { day: 9, title: "Guptkashi to Badrinath", summary: "Drive via Chamoli to Badrinath, with Joshimath on the way." },
      { day: 10, title: "Badrinath and Mana", summary: "Temple darshan and a visit to Mana village." },
      { day: 11, title: "Badrinath to Rishikesh", summary: "Return drive along the Alaknanda and Ganga." },
      { day: 12, title: "Rishikesh to Haridwar", summary: "Short drive and departure." },
    ],
    inclusions: ["Hotel and guesthouse stays on twin sharing", "Breakfast and dinner", "Private vehicle for the circuit", "Tour manager from Haridwar", "Yatra registration support"],
    exclusions: [...COMMON_EXCLUSIONS, "Pony, palki and helicopter charges", "Temple VIP darshan fees"],
    featured: true,
    bestSeason: "May to June, September to October",
    departureDates: ["2027-05-10", "2027-05-24", "2027-06-07", "2027-09-20"],
    faqs: [
      { q: "Is the yatra suitable for senior citizens?", a: "Yes, with planning. Kedarnath involves a long climb, so pony, palki and helicopter options are available at extra cost." },
      { q: "Do I need to register for the yatra?", a: "Yes. Registration is mandatory, and we can guide you through the process once you enquire." },
      { q: "When do the temples open?", a: "Temples typically open in spring and close before winter. Exact dates change every year, so confirm before booking." },
    ],
  },
  {
    id: "t-002",
    slug: "nepal-kathmandu-pokhara-7-days",
    name: "Nepal: Kathmandu and Pokhara",
    destination: "Kathmandu and Pokhara",
    country: "Nepal",
    category: "international",
    durationDays: 7,
    startingPriceInr: 42000,
    description:
      "Temples and old squares in Kathmandu, lakeside mornings in Pokhara, and a Himalayan sunrise from Sarangkot, with an optional Pashupatinath darshan and Muktinath extension.",
    cover: "nepal",
    gallery: ["kathmandu", "pokhara", "pashupatinath", "muktinath", "lumbini"],
    itinerary: [
      { day: 1, title: "Arrive Kathmandu", summary: "Airport transfer, hotel check-in and an evening walk in Thamel." },
      { day: 2, title: "Kathmandu temples", summary: "Pashupatinath, Boudhanath and Swayambhunath with a local guide." },
      { day: 3, title: "Kathmandu Valley", summary: "Durbar Square in Patan and Bhaktapur." },
      { day: 4, title: "Kathmandu to Pokhara", summary: "Scenic drive along the Trishuli and Marsyangdi rivers." },
      { day: 5, title: "Sarangkot and Phewa Lake", summary: "Sunrise over the Annapurna range, then a boat ride on Phewa Lake." },
      { day: 6, title: "Pokhara sights", summary: "Davis Falls, Gupteshwor Cave and free time by the lake." },
      { day: 7, title: "Return and departure", summary: "Transfer to the airport for the onward flight." },
    ],
    inclusions: ["Hotel stays on twin sharing", "Daily breakfast", "Airport transfers", "Guided sightseeing in Kathmandu", "Private vehicle between cities"],
    exclusions: [...COMMON_EXCLUSIONS, "Flights to and from Nepal", "Entry fees at monuments", "Visa and travel document costs, if any"],
    featured: true,
    bestSeason: "October to November, March to April",
    departureDates: ["2027-03-14", "2027-04-04", "2027-10-10", "2027-11-07"],
    faqs: [
      { q: "Which documents do Indian travellers need?", a: "Requirements can change. Please check current rules with the airline or the Nepal embassy before travel." },
      { q: "Can Muktinath or Lumbini be added?", a: "Yes. Both can be added as extensions, and we will quote the extra days on request." },
    ],
  },
];

export const tours: Tour[] = [...baseTours, ...extraTours];

export const getTour = (slug: string) => tours.find((t) => t.slug === slug);
export const getToursByCategory = (c: Tour["category"]) => tours.filter((t) => t.category === c);
