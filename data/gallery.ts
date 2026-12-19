import type { ImageKey } from "./media";

export const galleryCategories = [
  { id: "mountains", label: "Mountains and pilgrimage" },
  { id: "beaches", label: "Beaches and islands" },
  { id: "cities", label: "Cities and culture" },
] as const;
export type GalleryCategory = (typeof galleryCategories)[number]["id"];

export const galleryItems: { key: ImageKey; category: GalleryCategory }[] = [
  { key: "kedarnath", category: "mountains" }, { key: "badrinath", category: "mountains" }, { key: "gangotri", category: "mountains" },
  { key: "yamunotri", category: "mountains" }, { key: "kashmir", category: "mountains" }, { key: "manali", category: "mountains" },
  { key: "switzerland", category: "mountains" }, { key: "nepal", category: "mountains" }, { key: "muktinath", category: "mountains" },
  { key: "mahabaleshwar", category: "mountains" },
  { key: "goa", category: "beaches" }, { key: "maldives", category: "beaches" }, { key: "thailand", category: "beaches" },
  { key: "bali", category: "beaches" }, { key: "kerala", category: "beaches" },
  { key: "rajasthan", category: "cities" }, { key: "dubai", category: "cities" }, { key: "singapore", category: "cities" },
  { key: "kathmandu", category: "cities" }, { key: "rishikesh", category: "cities" }, { key: "pashupatinath", category: "cities" },
  { key: "lumbini", category: "cities" }, { key: "pokhara", category: "cities" },
];
