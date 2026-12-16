import type { CategoryMeta } from "../types";

export const CATEGORIES: readonly CategoryMeta[] = [
  { id: "navbar", label: "Navbar", singleton: true, pages: ["site", "product"] },
  { id: "hero", label: "Hero", singleton: false, pages: ["site"] },
  {
    id: "product-section",
    label: "Product Section",
    singleton: false,
    pages: ["site"],
  },
  {
    id: "product-overview",
    label: "Product Overview",
    singleton: true,
    pages: ["product"],
  },
  {
    id: "product-details",
    label: "Product Details",
    singleton: false,
    pages: ["product"],
  },
  {
    id: "product-social",
    label: "Reviews & Related",
    singleton: false,
    pages: ["product"],
  },
  { id: "footer", label: "Footer", singleton: true, pages: ["site", "product"] },
] as const;
