import { categories } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import CategoryCard from "./CategoryCard";

export default function CategoryGrid() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <FadeIn>
          <SectionHeading>Our Product Categories</SectionHeading>
          <p className="mt-3 text-text-soft max-w-2xl">
            This is an overview of the product categories we carry in-store. Visit us at
            134 Gladstone Park Dr for the full selection — our range changes regularly
            based on seasonal availability and community demand.
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((category, i) => (
            <FadeIn key={category.name} delay={i * 0.04}>
              <CategoryCard category={category} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
