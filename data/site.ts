/** Example contact details only. Replace with the client's real details before launch. */
export const site = {
  name: "Shivsagar Tours & Travels",
  city: "Pune, Maharashtra",
  phone: "+91 00000 00000",
  email: "info@example.com",
  whatsapp: "910000000000",
  address: "Example address, Pune, Maharashtra",
};

import type { Key } from "@/lib/i18n/dictionaries";

export const navLinks: { href: string; key: Key }[] = [
  { href: "/tours/domestic", key: "nav.domestic" },
  { href: "/tours/international", key: "nav.international" },
  { href: "/destinations", key: "nav.destinations" },
  { href: "/gallery", key: "nav.gallery" },
  { href: "/about", key: "nav.about" },
  { href: "/contact", key: "nav.contact" },
];

export const whatsappLink = (text = "Hello, I would like to enquire about a tour.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
