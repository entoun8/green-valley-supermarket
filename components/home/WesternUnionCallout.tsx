import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import { SECTION_PADDING } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function WesternUnionCallout() {
  return (
    <section className={cn("bg-canvas", SECTION_PADDING)}>
      <Container>
        <FadeIn>
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#006241] mb-3">
                In-Store Service
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-deep leading-tight">
                Western Union Money Transfer
              </h2>
              <p className="mt-4 text-lg text-text-soft leading-relaxed max-w-lg mx-auto lg:mx-0">
                Send money to family and friends around the world — quickly, reliably, and securely. Our Western Union service is available in-store with no online account required.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="bg-[#00754a] text-white hover:bg-[#006241] px-8 py-3 text-base">
                  <Link href="/money-transfer">Learn More</Link>
                </Button>
              </div>
            </div>

            <div className="relative w-full max-w-sm lg:max-w-xs aspect-square overflow-hidden rounded-2xl shadow-2xl shrink-0">
              <Image
                src="/store_images/western_union_desk.png"
                alt="Western Union money transfer desk at Green Valley Supermarket"
                fill
                sizes="(max-width: 1024px) 80vw, 320px"
                className="object-cover"
              />
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
