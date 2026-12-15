import type { CategoryId, LibraryComponent } from "../types";
import { NavbarCentered, NavbarSimple } from "./navbar";
import { HeroCentered, HeroSplit } from "./hero";
import { ProductFeatured, ProductGrid } from "./product-section";
import { FooterColumns, FooterSimple } from "./footer";

export const LIBRARY_COMPONENTS: readonly LibraryComponent[] = [
  {
    id: "navbar-simple",
    category: "navbar",
    name: "Navbar Simple",
    Component: NavbarSimple,
    defaultContent: {
      brand: "Acme Studio",
      link1: "Catalog",
      link2: "Collections",
      link3: "About",
      ctaText: "Shop now",
    },
  },
  {
    id: "navbar-centered",
    category: "navbar",
    name: "Navbar Centered",
    Component: NavbarCentered,
    defaultContent: {
      announcement: "Free shipping on orders over $75",
      brand: "ATELIER",
      link1: "New In",
      link2: "Objects",
      link3: "Journal",
      link4: "Bag (0)",
    },
  },
  {
    id: "hero-centered",
    category: "hero",
    name: "Hero Centered",
    Component: HeroCentered,
    defaultContent: {
      eyebrow: "SEASON 04 COLLECTION",
      headline: "Thoughtful essentials for everyday spaces",
      subtitle:
        "Minimalist goods crafted in small batches with durable materials and clean proportions.",
      primaryCta: "Explore collection",
      secondaryCta: "Read our story",
    },
  },
  {
    id: "hero-split",
    category: "hero",
    name: "Hero Split",
    Component: HeroSplit,
    defaultContent: {
      eyebrow: "NEW RELEASE",
      headline: "Designed for focus, built to last",
      subtitle:
        "Pair modular desk objects with quiet finishes tailored to modern work and home studios.",
      primaryCta: "Browse lineup",
      note: "Ships within 48 hours",
    },
  },
  {
    id: "product-grid",
    category: "product-section",
    name: "Product Grid",
    Component: ProductGrid,
    defaultContent: {
      eyebrow: "CURATED CATALOG",
      heading: "Featured products",
      subheading: "Click any title or price to customize",
      product1Tag: "Bestseller",
      product1Name: "Ceramic Pour-Over Set",
      product1Price: "$68.00",
      product2Tag: "New",
      product2Name: "Brushed Desk Lamp",
      product2Price: "$145.00",
      product3Tag: "Limited",
      product3Name: "Linen Utility Tote",
      product3Price: "$54.00",
      ctaText: "View",
    },
  },
  {
    id: "product-featured",
    category: "product-section",
    name: "Product Featured",
    Component: ProductFeatured,
    defaultContent: {
      badge: "FLAGSHIP EDITION",
      title: "Monolith Brass Kettle",
      price: "$180.00",
      description:
        "Precision gooseneck spout with balanced handle weight and matte powder-coated body.",
      highlight: "Includes 2-year warranty and complimentary studio packaging.",
      ctaText: "Add to cart",
    },
  },
  {
    id: "footer-simple",
    category: "footer",
    name: "Footer Simple",
    Component: FooterSimple,
    defaultContent: {
      brand: "Acme Studio",
      tagline: "Independent storefront powered by StorePlatform",
      link1: "Shipping",
      link2: "Returns",
      link3: "Contact",
      copyright: "© 2026 Acme Studio. All rights reserved.",
    },
  },
  {
    id: "footer-columns",
    category: "footer",
    name: "Footer Columns",
    Component: FooterColumns,
    defaultContent: {
      brand: "ATELIER",
      description: "Curated objects and essentials shipped directly from our studio.",
      col1Title: "Shop",
      col1Link1: "All Products",
      col1Link2: "New Arrivals",
      col1Link3: "Gift Cards",
      col2Title: "Company",
      col2Link1: "About Us",
      col2Link2: "Journal",
      col2Link3: "Careers",
      col3Title: "Support",
      col3Link1: "Shipping & Returns",
      col3Link2: "Care Guide",
      col3Link3: "Contact",
      copyright: "© 2026 ATELIER. Built with StorePlatform.",
    },
  },
] as const;

export const COMPONENTS_BY_CATEGORY: Record<CategoryId, LibraryComponent[]> =
  LIBRARY_COMPONENTS.reduce<Record<CategoryId, LibraryComponent[]>>(
    (acc, component) => {
      acc[component.category].push(component);
      return acc;
    },
    {
      navbar: [],
      hero: [],
      "product-section": [],
      footer: [],
    },
  );
