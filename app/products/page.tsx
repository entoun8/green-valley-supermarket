import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import CategoryGrid from "@/components/products/CategoryGrid";
import StoreGallery from "@/components/products/StoreGallery";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Browse the 12 product categories at Green Valley Wholesale Supermarket — Middle Eastern & Mediterranean groceries, snacks, dairy, coffee, and more in Gladstone Park.",
  openGraph: {
    title: "Products | Green Valley Wholesale Supermarket",
    description:
      "Explore our wide range of authentic Middle Eastern & Mediterranean products, all available in-store at Gladstone Park.",
  },
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-deep py-16 sm:py-20">
        <Container className="text-center">
          <FadeIn>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-on-dark">Our Products</h1>
            <p className="mt-4 text-xl text-text-on-dark-soft max-w-xl mx-auto">
              Authentic flavours from across the Middle East and Mediterranean — all under one roof.
            </p>
          </FadeIn>
        </Container>
      </section>

      <CategoryGrid />
      <StoreGallery />
    </>
  );
}
