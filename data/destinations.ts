import type { ImageKey } from "./media";
import type { TourCategory } from "./types";

export interface Destination { id: string; name: string; category: TourCategory; image: ImageKey; blurb: string; match: string }

/** `match` is compared with tour.destination or tour.country to find related packages. */
export const destinations: Destination[] = [
  { id: "uttarakhand", name: "Uttarakhand", category: "domestic", image: "kedarnath", blurb: "Home of the Char Dham: Yamunotri, Gangotri, Kedarnath and Badrinath, with Rishikesh and Haridwar on the way.", match: "Uttarakhand" },
  { id: "goa", name: "Goa", category: "domestic", image: "goa", blurb: "Long beaches, old Portuguese churches and a relaxed pace, best from November to February.", match: "Goa" },
  { id: "kashmir", name: "Kashmir", category: "domestic", image: "kashmir", blurb: "Dal Lake houseboats, Gulmarg's snow slopes and the Pahalgam valleys.", match: "Srinagar, Gulmarg, Pahalgam" },
  { id: "manali", name: "Manali", category: "domestic", image: "manali", blurb: "Pine forests and snow in the Kullu valley, a classic mountain break.", match: "Manali and Solang Valley" },
  { id: "kerala", name: "Kerala", category: "domestic", image: "kerala", blurb: "Tea hills in Munnar, spice country in Thekkady and houseboats at Alleppey.", match: "Munnar, Thekkady, Alleppey" },
  { id: "rajasthan", name: "Rajasthan", category: "domestic", image: "rajasthan", blurb: "Forts and palaces in Jaipur, Jodhpur and Udaipur.", match: "Jaipur, Jodhpur, Udaipur" },
  { id: "mahabaleshwar", name: "Mahabaleshwar", category: "domestic", image: "mahabaleshwar", blurb: "The nearest hill station for a Pune weekend, green in the monsoon.", match: "Mahabaleshwar and Panchgani" },
  { id: "nepal", name: "Nepal", category: "international", image: "pokhara", blurb: "Temples in Kathmandu, Phewa Lake in Pokhara and Himalayan sunrises. Pashupatinath, Muktinath and Lumbini can be added.", match: "Nepal" },
  { id: "dubai", name: "Dubai", category: "international", image: "dubai", blurb: "A modern skyline, desert evenings and a day in Abu Dhabi.", match: "United Arab Emirates" },
  { id: "thailand", name: "Thailand", category: "international", image: "thailand", blurb: "Bangkok temples and markets with beach time in Pattaya.", match: "Thailand" },
  { id: "singapore", name: "Singapore", category: "international", image: "singapore", blurb: "A clean, easy city for families, with gardens and Sentosa.", match: "Singapore" },
  { id: "bali", name: "Bali", category: "international", image: "bali", blurb: "Rice terraces and temples in Ubud, beaches in Seminyak.", match: "Indonesia" },
  { id: "switzerland", name: "Switzerland", category: "international", image: "switzerland", blurb: "Lakes, glaciers and scenic mountain railways.", match: "Switzerland" },
  { id: "maldives", name: "Maldives", category: "international", image: "maldives", blurb: "Lagoon resorts with snorkelling and sandbank trips.", match: "Maldives" },
];
