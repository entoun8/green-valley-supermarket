import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { GALLERY_IMAGE_SIZES, SECTION_PADDING } from "@/lib/constants";
import { cn } from "@/lib/utils";

const galleryImages = [
  { src: "/store_images/coffee_bean_dispensers.png", alt: "Coffee bean dispensers offering a variety of fresh-ground coffees" },
  { src: "/store_images/general_merchandise_shelves.png", alt: "Shelves of general merchandise and household goods" },
  { src: "/store_images/grocery_aisle_oils_condiments.png", alt: "Grocery aisle with oils and condiments" },
  { src: "/store_images/hookah_shisha_section.png", alt: "Dedicated hookah and shisha products section" },
  { src: "/store_images/store_entrance_snacks_display.png", alt: "Snack display at the store entrance" },
  { src: "/store_images/store_interior_fridges_and_shelves.png", alt: "Store interior showing refrigerated section and shelving" },
];

export default function StoreGallery() {
  return (
    <section className={cn("bg-canvas", SECTION_PADDING)}>
      <Container>
        <FadeIn>
          <SectionHeading centered>See Inside Our Store</SectionHeading>
          <p className="mt-3 text-center text-text-soft max-w-xl mx-auto">
            A glimpse of what awaits you when you visit Green Valley.
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {galleryImages.map((img, i) => (
            <FadeIn key={img.src} delay={i * 0.06}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={GALLERY_IMAGE_SIZES}
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
