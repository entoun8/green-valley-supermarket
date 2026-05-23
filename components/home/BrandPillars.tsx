import { brandPillars } from "@/lib/data";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { SECTION_PADDING } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function BrandPillars() {
  return (
    <section className={cn("bg-canvas", SECTION_PADDING)}>
      <Container>
        <FadeIn>
          <SectionHeading centered>Why Shop With Us</SectionHeading>
          <p className="mt-4 text-center text-text-soft max-w-xl mx-auto">
            Three values guide everything we do at Green Valley.
          </p>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {brandPillars.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={i * 0.1}>
              <div className="rounded-xl bg-white p-8 shadow-[0_0_0.5px_rgba(0,0,0,0.14),_0_1px_1px_rgba(0,0,0,0.24)] flex flex-col gap-4">
                <span className="text-3xl" aria-hidden="true">{pillar.icon}</span>
                <h3 className="text-xl font-bold text-deep">{pillar.title}</h3>
                <p className="text-text-soft leading-relaxed">{pillar.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
