import type { ImageKey } from "./media";
import type { Faq, Tour } from "./types";

const EXCL = ["Personal expenses and tips", "Travel insurance", "Meals not mentioned", "Anything not listed under inclusions"];
const INTL_EXCL = [...EXCL, "International flights", "Visa fees and documents"];

const FAQ_DOM: Faq[] = [
  { q: "Can the itinerary be customised?", a: "Yes. Tell us your dates, group size and interests and we will adjust the plan." },
  { q: "Is the price per person?", a: "Demo prices are per person on twin sharing. Final quotes depend on season and group size." },
];
const FAQ_INTL: Faq[] = [
  { q: "Who arranges the visa?", a: "We can guide you on documents. Visa rules change, so always confirm with the official embassy or airline." },
  { q: "Are flights included?", a: "Flights are quoted separately so you can choose your preferred airline and departure time." },
];

interface Spec {
  slug: string; name: string; dest: string; country: string; cat: Tour["category"];
  days: string[]; price: number; cover: ImageKey; gallery?: ImageKey[];
  desc: string; season: string; incl: string[]; featured?: boolean; dates: string[];
}

function mk(i: number, s: Spec): Tour {
  const intl = s.cat === "international";
  return {
    id: `t-${String(i).padStart(3, "0")}`,
    slug: s.slug, name: s.name, destination: s.dest, country: s.country, category: s.cat,
    durationDays: s.days.length, startingPriceInr: s.price,
    description: s.desc, cover: s.cover, gallery: s.gallery ?? [s.cover],
    itinerary: s.days.map((d, n) => {
      const [title, summary] = d.split("|");
      return { day: n + 1, title, summary };
    }),
    inclusions: s.incl, exclusions: intl ? INTL_EXCL : EXCL,
    featured: !!s.featured, bestSeason: s.season, departureDates: s.dates,
    faqs: intl ? FAQ_INTL : FAQ_DOM,
  };
}

export const extraTours: Tour[] = [
  mk(3, { slug: "goa-beach-escape-5-days", name: "Goa Beach Escape", dest: "Goa", country: "India", cat: "domestic",
    days: ["Arrive in Goa|Check in and an evening at Calangute beach.", "North Goa|Fort Aguada, Baga and Anjuna with free time for water sports.", "South Goa|Old Goa churches, Colva beach and a sunset cruise.", "Leisure day|Spice plantation visit or time at the beach.", "Departure|Breakfast and transfer to the airport or station."],
    price: 14500, cover: "goa", desc: "Beaches, old churches and sunset cruises, with enough free time to simply rest.", season: "November to February",
    incl: ["4 nights hotel stay", "Daily breakfast", "Airport or station transfers", "Sightseeing by private cab"], featured: true, dates: ["2027-01-08", "2027-01-22", "2027-02-12"] }),
  mk(4, { slug: "kashmir-paradise-7-days", name: "Kashmir Paradise", dest: "Srinagar, Gulmarg, Pahalgam", country: "India", cat: "domestic",
    days: ["Arrive Srinagar|Check in and an evening shikara ride on Dal Lake.", "Srinagar gardens|Mughal gardens and the old city.", "Srinagar to Gulmarg|Gondola ride and snow views.", "Gulmarg to Pahalgam|Drive along the Lidder river.", "Pahalgam|Betaab Valley and Aru Valley.", "Return to Srinagar|Shopping for shawls and dry fruits.", "Departure|Transfer to Srinagar airport."],
    price: 29500, cover: "kashmir", desc: "Houseboat evenings, alpine meadows and snow views across the Kashmir valley.", season: "April to June, December to February",
    incl: ["6 nights hotel and houseboat stay", "Daily breakfast and dinner", "Private vehicle", "Shikara ride"], featured: true, dates: ["2027-04-18", "2027-05-16", "2027-12-12"] }),
  mk(5, { slug: "manali-snow-holiday-6-days", name: "Manali Snow Holiday", dest: "Manali and Solang Valley", country: "India", cat: "domestic",
    days: ["Arrive Manali|Check in and an evening walk on Mall Road.", "Local sightseeing|Hadimba Temple and Vashisht hot springs.", "Solang Valley|Snow activities, subject to weather.", "Atal Tunnel and Sissu|Day trip, subject to road status.", "Leisure day|Cafes in Old Manali and shopping.", "Departure|Drive to Chandigarh or Kullu."],
    price: 18500, cover: "manali", desc: "Snow, pine forests and mountain cafes in the Kullu valley.", season: "March to June, December to February",
    incl: ["5 nights hotel stay", "Daily breakfast and dinner", "Private cab for sightseeing"], dates: ["2027-03-12", "2027-05-21", "2027-12-18"] }),
  mk(6, { slug: "kerala-backwaters-6-days", name: "Kerala Backwaters", dest: "Munnar, Thekkady, Alleppey", country: "India", cat: "domestic",
    days: ["Arrive Kochi|Transfer to Munnar via waterfalls.", "Munnar|Tea gardens and Eravikulam viewpoints.", "Munnar to Thekkady|Spice plantations and a boat ride.", "Thekkady to Alleppey|Board a houseboat for the night.", "Alleppey to Kochi|Fort Kochi walk and Chinese fishing nets.", "Departure|Airport transfer."],
    price: 24500, cover: "kerala", desc: "Tea hills, spice country and a night on a houseboat.", season: "September to March",
    incl: ["4 nights hotel stay and 1 night houseboat", "Daily breakfast", "Private vehicle"], featured: true, dates: ["2027-01-15", "2027-02-19", "2027-10-08"] }),
  mk(7, { slug: "royal-rajasthan-8-days", name: "Royal Rajasthan", dest: "Jaipur, Jodhpur, Udaipur", country: "India", cat: "domestic",
    days: ["Arrive Jaipur|Check in and Bapu Bazaar evening walk.", "Jaipur|Amber Fort, City Palace and Hawa Mahal.", "Jaipur to Jodhpur|Drive via Ajmer and Pushkar.", "Jodhpur|Mehrangarh Fort and the old blue city.", "Jodhpur to Udaipur|Ranakpur Jain Temple on the way.", "Udaipur|City Palace and a Lake Pichola boat ride.", "Udaipur leisure|Sahelion Ki Bari and markets.", "Departure|Transfer to Udaipur airport."],
    price: 33500, cover: "rajasthan", desc: "Forts, palaces and lakes across three of Rajasthan's best-known cities.", season: "October to March",
    incl: ["7 nights hotel stay", "Daily breakfast", "Private vehicle with driver", "Monument guide in Jaipur"], dates: ["2027-01-10", "2027-02-14", "2027-11-14"] }),
  mk(8, { slug: "mahabaleshwar-weekend-3-days", name: "Mahabaleshwar Weekend", dest: "Mahabaleshwar and Panchgani", country: "India", cat: "domestic",
    days: ["Pune to Mahabaleshwar|Drive up, check in and visit Venna Lake.", "Viewpoints|Arthur's Seat, Elephant's Head and strawberry farms.", "Panchgani and return|Table land and drive back to Pune."],
    price: 7500, cover: "mahabaleshwar", desc: "A short hill-station break from Pune, with valley viewpoints and farm stops.", season: "June to September, November to February",
    incl: ["2 nights hotel stay", "Daily breakfast", "Pickup and drop from Pune"], dates: ["2027-01-16", "2027-07-24", "2027-08-14"] }),
  mk(9, { slug: "dubai-city-and-desert-6-days", name: "Dubai City and Desert", dest: "Dubai and Abu Dhabi", country: "United Arab Emirates", cat: "international",
    days: ["Arrive Dubai|Hotel transfer and Dubai Marina walk.", "Dubai city tour|Burj Khalifa area, Dubai Mall and old Dubai.", "Desert safari|Dune drive, camp dinner and shows.", "Abu Dhabi|Sheikh Zayed Grand Mosque and Corniche.", "Leisure day|Shopping or an optional theme park.", "Departure|Airport transfer."],
    price: 62000, cover: "dubai", desc: "Skyline, souks and a desert evening, with a day trip to Abu Dhabi.", season: "November to March",
    incl: ["5 nights hotel stay", "Daily breakfast", "Airport transfers", "Desert safari with dinner"], featured: true, dates: ["2027-01-20", "2027-02-17", "2027-11-24"] }),
  mk(10, { slug: "thailand-islands-6-days", name: "Thailand: Bangkok and Pattaya", dest: "Bangkok and Pattaya", country: "Thailand", cat: "international",
    days: ["Arrive Bangkok|Hotel transfer and Asiatique evening.", "Bangkok temples|Grand Palace and Wat Pho.", "Bangkok to Pattaya|Drive and evening at Walking Street.", "Coral Island|Boat trip and beach day.", "Pattaya leisure|Optional Nong Nooch Garden.", "Departure|Transfer to Bangkok airport."],
    price: 38500, cover: "thailand", desc: "Temples, markets and a beach island, in a relaxed six-day circuit.", season: "November to February",
    incl: ["5 nights hotel stay", "Daily breakfast", "Airport transfers", "Coral Island boat trip"], dates: ["2027-01-12", "2027-02-09", "2027-11-16"] }),
  mk(11, { slug: "singapore-family-5-days", name: "Singapore Family Trip", dest: "Singapore", country: "Singapore", cat: "international",
    days: ["Arrive Singapore|Hotel transfer and Marina Bay walk.", "City tour|Merlion, Gardens by the Bay and Little India.", "Sentosa|Island attractions and the beach.", "Free day|Zoo, shopping on Orchard Road or Jurong Bird Park.", "Departure|Airport transfer."],
    price: 54500, cover: "singapore", desc: "An easy, family-friendly city break with gardens, an island day and free time.", season: "February to April, June to September",
    incl: ["4 nights hotel stay", "Daily breakfast", "Airport transfers", "Sentosa entry"], dates: ["2027-02-23", "2027-06-15", "2027-09-14"] }),
  mk(12, { slug: "bali-island-escape-6-days", name: "Bali Island Escape", dest: "Ubud and Seminyak", country: "Indonesia", cat: "international",
    days: ["Arrive Bali|Transfer to Ubud.", "Ubud|Rice terraces, monkey forest and art markets.", "Temples|Tirta Empul and Tanah Lot at sunset.", "Ubud to Seminyak|Drive and beach time.", "Nusa Penida or leisure|Optional island day trip.", "Departure|Airport transfer."],
    price: 58000, cover: "bali", desc: "Rice terraces, temples and beach evenings split between Ubud and Seminyak.", season: "April to October",
    incl: ["5 nights hotel or villa stay", "Daily breakfast", "Private driver for sightseeing"], dates: ["2027-04-20", "2027-06-22", "2027-09-21"] }),
  mk(13, { slug: "switzerland-alpine-8-days", name: "Switzerland Alpine Journey", dest: "Lucerne, Interlaken, Zurich", country: "Switzerland", cat: "international",
    days: ["Arrive Zurich|Transfer to Lucerne.", "Lucerne|Chapel Bridge and the lake.", "Mount Titlis|Cable car to the glacier area, weather permitting.", "Lucerne to Interlaken|Scenic rail or road transfer.", "Jungfraujoch|Mountain railway excursion, weather permitting.", "Interlaken leisure|Lake Brienz or Grindelwald.", "Interlaken to Zurich|Return and city walk.", "Departure|Airport transfer."],
    price: 185000, cover: "switzerland", desc: "Lakes, glacier excursions and mountain railways in the Swiss Alps.", season: "May to September",
    incl: ["7 nights hotel stay", "Daily breakfast", "Swiss rail transfers as per itinerary", "Mountain excursions as listed"], featured: true, dates: ["2027-05-28", "2027-06-18", "2027-09-10"] }),
  mk(14, { slug: "maldives-lagoon-retreat-5-days", name: "Maldives Lagoon Retreat", dest: "Maldives", country: "Maldives", cat: "international",
    days: ["Arrive Malé|Speedboat or seaplane transfer to the resort.", "Resort day|Snorkelling and lagoon time.", "Excursion day|Sandbank trip or dolphin cruise.", "Leisure day|Spa or water sports, at extra cost.", "Departure|Transfer to the airport."],
    price: 78000, cover: "maldives", desc: "A slow beach stay on a lagoon resort with snorkelling and a sandbank trip.", season: "November to April",
    incl: ["4 nights resort stay", "Breakfast and dinner", "Resort transfers", "Snorkelling gear"], dates: ["2027-01-25", "2027-02-22", "2027-12-06"] }),
];
