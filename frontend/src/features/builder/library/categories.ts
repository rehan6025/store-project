import type { CategoryMeta } from "../types";

export const CATEGORIES: readonly CategoryMeta[] = [
  { id: "navbar", label: "Navbar", singleton: true },
  { id: "hero", label: "Hero", singleton: false },
  { id: "product-section", label: "Product Section", singleton: false },
  { id: "footer", label: "Footer", singleton: true },
] as const;
