import Link from "next/link";
import Image from "next/image";
import { categories, featuredCategoryNames } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { SECTION_PADDING, CATEGORY_IMAGE_SIZES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function FeaturedCategories() {
  const featured = categories.filter(
    (c) => featuredCategoryNames.includes(c.name) && c.image !== null
  );

  return (
    <section className={cn("bg-canvas", SECTION_PADDING)}>
      <Container>
        <FadeIn>
          <div className="flex items-end justify-between gap-4">
            <SectionHeading>Featured Categories</SectionHeading>
            <Link
              href="/products"
              className="text-sm font-medium text-brand hover:underline shrink-0"
            >
              View all →
            </Link>
          </div>
        </FadeIn>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {featured.map((category, i) => (
            <FadeIn key={category.name} delay={i * 0.08}>
              <Link href="/products" className="group block">
                <div className="relative aspect-square overflow-hidden rounded-xl shadow-[0_0_0.5px_rgba(0,0,0,0.14),_0_1px_1px_rgba(0,0,0,0.24)] bg-white">
                  <Image
                    src={category.image!}
                    alt={category.name}
                    fill
                    sizes={CATEGORY_IMAGE_SIZES}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 text-sm font-medium text-deep text-center leading-snug">
                  {category.name}
                </p>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
