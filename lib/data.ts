import type { NavLink, Category, SocialLink, BrandPillar } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Money Transfer", href: "/money-transfer" },
  { label: "Contact", href: "/contact" },
];

export const storeInfo = {
  name: "Green Valley Wholesale Supermarket",
  address: "134 Gladstone Park Dr, Gladstone Park VIC 3043, Australia",
  phone: "+61 467 679 720",
  phoneTel: "tel:+61467679720",
  email: null as null | string,
};

export const socialLinks: SocialLink[] = [
  {
    platform: "Facebook",
    url: "https://www.facebook.com/people/Green-Valley-Supermarket/61575455498898/",
    label: "Green Valley on Facebook",
  },
  {
    platform: "Instagram",
    url: "https://www.instagram.com/greenvalleysupermarket_/",
    label: "Green Valley on Instagram",
  },
  {
    platform: "TikTok",
    url: "https://www.tiktok.com/@greenvalleysupermarket",
    label: "Green Valley on TikTok",
  },
];

export const brandPillars: BrandPillar[] = [
  {
    title: "Quality",
    description:
      "We source authentic products directly from trusted suppliers across the Middle East and Mediterranean, so every item on our shelves meets the highest standards.",
    icon: "✦",
  },
  {
    title: "Value",
    description:
      "Wholesale pricing means you get more for less. We believe great food shouldn't cost a fortune — shop smart without compromising on quality.",
    icon: "◈",
  },
  {
    title: "Community",
    description:
      "More than a supermarket — we're a gathering place for families and cultures. We're proud to serve the multicultural community of Gladstone Park and beyond.",
    icon: "❋",
  },
];

export const categories: Category[] = [
  { name: "Middle Eastern & Mediterranean Groceries", image: "/category_images/middle-eastern-mediterranean-groceries.png" },
  { name: "Breads & Wraps", image: "/category_images/breads-wraps.png" },
  { name: "Oils, Sauces & Condiments", image: "/category_images/oils-sauces-condiments.png" },
  { name: "Snacks & Confectionery", image: "/category_images/snacks-confectionery.png" },
  { name: "Fresh Eggs & Dairy", image: "/category_images/fresh-eggs-dairy.png" },
  { name: "Frozen & Refrigerated Foods", image: "/category_images/frozen-refrigerated-foods.png" },
  { name: "Coffee", image: "/category_images/coffee.png" },
  { name: "Herbal Teas & Wellness", image: "/category_images/herbal-teas-wellness.png" },
  { name: "Hookah & Shisha", image: "/category_images/hookah-shisha.png" },
  { name: "Incense & Bakhoor", image: "/category_images/incense-bakhoor.png" },
  { name: "Arabic Kitchenware & Homewares", image: "/category_images/arabic-kitchenware-homewares.png" },
  { name: "Household & Cleaning Supplies", image: "/category_images/household-cleaning-supplies.png" },
];

export const featuredCategoryNames = [
  "Breads & Wraps",
  "Oils, Sauces & Condiments",
  "Snacks & Confectionery",
  "Coffee",
];

export const footerCopy = {
  tagline: "Your local source for authentic Middle Eastern & Mediterranean groceries.",
  copyright: `© ${new Date().getFullYear()} Green Valley Wholesale Supermarket. All rights reserved.`,
};
