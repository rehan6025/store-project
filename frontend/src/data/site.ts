import { ROUTES } from "@/app/routes/paths";

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroHighlight {
  value: string;
  label: string;
}

export interface HeroImage {
  src: string;
  alt: string;
}

export interface HeroSection {
  title: string;
  titleHighlight: string;
  cta: NavItem;
  images: HeroImage[];
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export interface FooterSection {
  columns: FooterColumn[];
  copyright: string;
  legal: NavItem[];
}

export interface SiteConfig {
  name: string;
  description: string;
  about: string;
  hero: HeroSection;
  navigation: NavItem[];
  footerSection: FooterSection;
}

export const siteConfig: SiteConfig = {
  name: "Sellvia",
  description: "A store-front builder",
  about:
    "Launch your ecommerce store in minutes, not weeks. With Sellvia's simple drag-and-drop builder, you can create a polished storefront that grows with your business.",

  hero: {
    title: "Selling online made simple with",
    titleHighlight: "Sellvia",
    cta: { label: "Get Started", href: ROUTES.SIGNUP },
    images: [{ src: "/", alt: "" }],
  },

  navigation: [
    { label: "Features", href: "/features" },
    { label: "Solutions", href: "/solutions" },
    { label: "Pricing", href: "/pricing" },
    { label: "Sign In", href: ROUTES.LOGIN },
    { label: "Get Started", href: ROUTES.SIGNUP },
  ],

  footerSection: {
    columns: [
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about" },
          { label: "Careers", href: "/careers" },
          { label: "Newsroom", href: "/newsroom" },
          { label: "Partners", href: "/partners" },
        ],
      },
      {
        title: "Product",
        links: [
          { label: "Features", href: "/features" },
          { label: "Solutions", href: "/solutions" },
          { label: "Pricing", href: "/pricing" },
          { label: "Integrations", href: "/integrations" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Blog", href: "/blog" },
          { label: "Guides", href: "/guides" },
          { label: "Free Tools", href: "/tools" },
          { label: "Changelog", href: "/changelog" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Help Center", href: "/help" },
          { label: "Community", href: "/community" },
          { label: "Contact Us", href: "/contact" },
          { label: "Service Status", href: "/status" },
        ],
      },
    ],

    copyright: "All rights reserved.",
    legal: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
};
