import Link from "next/link";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import { SECTION_PADDING } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function AboutWesternUnion() {
  return (
    <section className={cn("bg-canvas", SECTION_PADDING)}>
      <Container>
        <FadeIn>
          <div className="rounded-2xl bg-deep px-8 py-10 text-center sm:px-16">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#7ec8a0] mb-3">
              Additional Service
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-on-dark">
              Western Union Money Transfer
            </h2>
            <p className="mt-4 text-text-on-dark-soft max-w-lg mx-auto leading-relaxed">
              In addition to our grocery range, we offer Western Union Money Transfer
              services in-store. Send money to loved ones anywhere in the world — safely
              and reliably.
            </p>
            <Link
              href="/money-transfer"
              className="mt-6 inline-block text-sm font-semibold text-[#7ec8a0] hover:underline"
            >
              Learn about Money Transfer →
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
