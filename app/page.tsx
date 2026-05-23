import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import BrandPillars from "@/components/home/BrandPillars";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import WesternUnionCallout from "@/components/home/WesternUnionCallout";

export const metadata: Metadata = {
  title: "Green Valley Wholesale Supermarket",
  description:
    "Authentic Middle Eastern & Mediterranean groceries, wholesale prices, and Western Union money transfer in Gladstone Park, VIC.",
  openGraph: {
    title: "Green Valley Wholesale Supermarket",
    description:
      "Authentic Middle Eastern & Mediterranean groceries and Western Union money transfer in Gladstone Park, VIC.",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandPillars />
      <FeaturedCategories />
      <WesternUnionCallout />
    </>
  );
}
