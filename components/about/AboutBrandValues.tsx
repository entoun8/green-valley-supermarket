import { brandPillars } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { SECTION_PADDING } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function AboutBrandValues() {
  return (
    <section className={cn("bg-white", SECTION_PADDING)}>
      <Container>
        <FadeIn>
          <SectionHeading centered>Our Values</SectionHeading>
          <p className="mt-4 text-center text-text-soft max-w-xl mx-auto">
            Everything we do is guided by three core principles.
          </p>
        </FadeIn>

        <div className="mt-12 flex flex-col gap-8 sm:gap-6">
          {brandPillars.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={i * 0.1}>
              <div className="flex gap-6 items-start rounded-xl bg-canvas p-6 shadow-[0_0_0.5px_rgba(0,0,0,0.14),_0_1px_1px_rgba(0,0,0,0.24)]">
                <span className="text-4xl mt-1 shrink-0" aria-hidden="true">{pillar.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-deep">{pillar.title}</h3>
                  <p className="mt-2 text-text-soft leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
