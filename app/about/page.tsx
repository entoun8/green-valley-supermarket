import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import StoreStory from "@/components/about/StoreStory";
import AboutBrandValues from "@/components/about/AboutBrandValues";
import AboutWesternUnion from "@/components/about/AboutWesternUnion";
import { GALLERY_IMAGE_SIZES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Green Valley Wholesale Supermarket — our mission to bring authentic Middle Eastern & Mediterranean groceries to the Gladstone Park community.",
  openGraph: {
    title: "About Green Valley Wholesale Supermarket",
    description:
      "Our mission to bring authentic products and wholesale value to the Gladstone Park community.",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-deep py-16 sm:py-20">
        <Container className="text-center">
          <FadeIn>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-on-dark">About Us</h1>
            <p className="mt-4 text-xl text-text-on-dark-soft max-w-xl mx-auto">
              Proudly serving the Gladstone Park community with quality, value, and care.
            </p>
          </FadeIn>
        </Container>
      </section>

      <StoreStory />
      <AboutBrandValues />

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <FadeIn>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { src: "/store_images/grocery_aisle_oils_condiments.png", alt: "Aisle of oils and condiments at Green Valley Supermarket" },
                { src: "/store_images/store_interior_fridges_and_shelves.png", alt: "Refrigerated section with shelves of products" },
                { src: "/store_images/store_exterior_front.png", alt: "Exterior front of Green Valley Wholesale Supermarket" },
              ].map((img) => (
                <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={GALLERY_IMAGE_SIZES}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </FadeIn>
        </Container>
      </section>

      <AboutWesternUnion />
    </>
  );
}
