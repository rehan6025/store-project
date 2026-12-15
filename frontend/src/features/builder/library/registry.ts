import type { CategoryId, LibraryComponent } from "../types";
import { NavbarCentered, NavbarSimple } from "./navbar";
import { HeroCentered, HeroSplit } from "./hero";
import { ProductFeatured, ProductGrid } from "./product-section";
import { ProductGalleryStack, ProductHeroSplit } from "./product-overview";
import { ProductSpecs, ProductStory } from "./product-details";
import { ProductRelated, ProductReviews } from "./product-social";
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
    id: "product-hero-split",
    category: "product-overview",
    name: "Product Hero Split",
    Component: ProductHeroSplit,
    defaultContent: {
      breadcrumb: "Catalog / Objects / Kettle",
      badge: "In Stock",
      rating: "4.9 ★ (128 reviews)",
      title: "Monolith Brass Kettle",
      price: "$180.00",
      description:
        "Precision-balanced pour-over kettle with matte charcoal finish, insulated handle, and controlled laminar flow.",
      optionLabel: "Finish",
      option1: "Matte Black",
      option2: "Brushed Steel",
      option3: "Warm Brass",
      ctaText: "Add to cart",
      secondaryCta: "Save item",
      shippingNote: "Dispatches within 24 hours · 30-day studio returns",
    },
  },
  {
    id: "product-gallery-stack",
    category: "product-overview",
    name: "Product Gallery Stack",
    Component: ProductGalleryStack,
    defaultContent: {
      eyebrow: "STUDIO EDITION",
      title: "Ceramic Pour-Over Carafe",
      subtitle:
        "Hand-glazed stoneware vessel engineered for thermal retention and clean countertop presence.",
      price: "$68.00",
      primaryCta: "Add to bag",
      secondaryCta: "Size guide",
    },
  },
  {
    id: "product-specs",
    category: "product-details",
    name: "Specs & Highlights",
    Component: ProductSpecs,
    defaultContent: {
      eyebrow: "SPECIFICATIONS",
      heading: "Materials & dimensions",
      spec1Label: "Material",
      spec1Value: "304 Stainless Steel & Walnut",
      spec2Label: "Capacity",
      spec2Value: "900 ml / 30.4 oz",
      spec3Label: "Dimensions",
      spec3Value: "28 × 14 × 16 cm",
      spec4Label: "Warranty",
      spec4Value: "2-year studio coverage",
      highlightsTitle: "Key Features",
      bullet1: "Counterbalanced ergonomic handle for steady pouring",
      bullet2: "Compatible with gas, electric, and induction cooktops",
      bullet3: "Matte powder coat resists scratches and water marks",
    },
  },
  {
    id: "product-story",
    category: "product-details",
    name: "Product Story",
    Component: ProductStory,
    defaultContent: {
      eyebrow: "CRAFTSMANSHIP",
      heading: "Built in small runs for daily rituals",
      body: "Every piece is formed, inspected, and finished by hand in limited batches. We focus on honest materials and repairable hardware so each object ages gracefully on your counter.",
      callout1Title: "100%",
      callout1Label: "Recyclable metal & glass",
      callout2Title: "48h",
      callout2Label: "Quality leak & balance test",
    },
  },
  {
    id: "product-reviews",
    category: "product-social",
    name: "Customer Reviews",
    Component: ProductReviews,
    defaultContent: {
      eyebrow: "VERIFIED BUYERS",
      heading: "Customer reviews",
      summary: "4.9 / 5.0 · 128 reviews",
      review1Meta: "Matte Black",
      review1Quote:
        "Pour control is effortless and the matte finish still looks brand new after months of daily use.",
      review1Author: "Elena M.",
      review2Meta: "Brushed Steel",
      review2Quote:
        "Solid weight without feeling heavy. Heats evenly on induction and pairs nicely with our ceramic dripper.",
      review2Author: "Daniel K.",
      review3Meta: "Warm Brass",
      review3Quote:
        "Packaging was minimal and thoughtful. Easily the cleanest silhouette on our kitchen shelf.",
      review3Author: "Priya R.",
    },
  },
  {
    id: "product-related",
    category: "product-social",
    name: "Related Products",
    Component: ProductRelated,
    defaultContent: {
      eyebrow: "COMPLETE THE SET",
      heading: "You may also like",
      subheading: "Curated pairings from the same collection",
      item1Tag: "Accessory",
      item1Name: "Precision Digital Scale",
      item1Price: "$85.00",
      item2Tag: "Ceramic",
      item2Name: "Fluted Tasting Cups (Pair)",
      item2Price: "$42.00",
      item3Tag: "Refill",
      item3Name: "Unbleached Paper Filters",
      item3Price: "$14.00",
      ctaText: "View",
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
      "product-overview": [],
      "product-details": [],
      "product-social": [],
      footer: [],
    },
  );
