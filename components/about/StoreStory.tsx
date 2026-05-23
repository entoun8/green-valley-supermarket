import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { SECTION_PADDING, GALLERY_IMAGE_SIZES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function StoreStory() {
  return (
    <section className={cn("bg-canvas", SECTION_PADDING)}>
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <FadeIn className="flex-1">
            <SectionHeading>Our Story</SectionHeading>
            <div className="mt-6 flex flex-col gap-4 text-text-soft leading-relaxed">
              <p>
                Green Valley Wholesale Supermarket was born from a simple belief: that
                the local community deserves access to authentic, high-quality Middle
                Eastern and Mediterranean products — at prices that don&apos;t break the bank.
              </p>
              <p>
                Located in the heart of Gladstone Park, we stock a wide range of
                products sourced from trusted suppliers across the Middle East and
                Mediterranean region. Whether you&apos;re looking for specialty breads,
                fresh dairy, fine olive oils, or traditional sweets, you&apos;ll find it on
                our shelves.
              </p>
              <p>
                We&apos;re more than a supermarket — we&apos;re a community hub where families
                shop together, cultures meet, and neighbours become friends. We&apos;re proud
                to serve the diverse communities of Gladstone Park and the surrounding
                suburbs.
              </p>
            </div>
          </FadeIn>

          <FadeIn className="flex-1 w-full" delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md">
                <Image
                  src="/store_images/store_entrance_sign.png"
                  alt="Green Valley Supermarket entrance sign"
                  fill
                  sizes={GALLERY_IMAGE_SIZES}
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-md mt-8">
                <Image
                  src="/store_images/mixed_goods_aisle.png"
                  alt="Aisle with a wide variety of goods inside Green Valley Supermarket"
                  fill
                  sizes={GALLERY_IMAGE_SIZES}
                  className="object-cover"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
