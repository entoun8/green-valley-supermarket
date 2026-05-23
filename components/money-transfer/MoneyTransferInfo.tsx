import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/ui/FadeIn";
import { storeInfo } from "@/lib/data";
import { SECTION_PADDING } from "@/lib/constants";
import { cn } from "@/lib/utils";

const steps = [
  { step: "1", title: "Visit Us In-Store", description: "Come to our counter at 134 Gladstone Park Dr and let our team know you'd like to make a transfer." },
  { step: "2", title: "Provide Details", description: "Give us the recipient's name, country, and the amount you'd like to send. No online account is required." },
  { step: "3", title: "Complete the Transfer", description: "Pay in cash or card. Your recipient can collect the funds at any Western Union agent worldwide." },
];

export default function MoneyTransferInfo() {
  return (
    <>
      <section className={cn("bg-canvas", SECTION_PADDING)}>
        <Container>
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <FadeIn className="flex-1">
              <SectionHeading>Send Money Worldwide</SectionHeading>
              <p className="mt-4 text-text-soft leading-relaxed max-w-lg">
                Green Valley Wholesale Supermarket is an authorised Western Union agent.
                Whether you&apos;re supporting family back home or settling an international
                payment, our in-store service makes it easy — no bank account or online
                registration required.
              </p>
              <div className="mt-6 flex flex-col gap-2 text-sm text-text-soft">
                <p><span className="font-semibold text-deep">Address:</span> {storeInfo.address}</p>
                <p>
                  <span className="font-semibold text-deep">Phone:</span>{" "}
                  <a href={storeInfo.phoneTel} className="text-brand hover:underline">
                    {storeInfo.phone}
                  </a>
                </p>
              </div>
              <div className="mt-8">
                <Button asChild size="lg" className="bg-brand text-white hover:bg-[#00543a] px-8 py-3 text-base">
                  <Link href="/contact">Get Directions</Link>
                </Button>
              </div>
            </FadeIn>

            <FadeIn className="flex-1 w-full max-w-md lg:max-w-none" delay={0.15}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/store_images/western_union_desk.png"
                  alt="Western Union service desk inside Green Valley Wholesale Supermarket"
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className={cn("bg-white", SECTION_PADDING)}>
        <Container>
          <FadeIn>
            <SectionHeading centered>How It Works</SectionHeading>
          </FadeIn>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {steps.map((s, i) => (
              <FadeIn key={s.step} delay={i * 0.1}>
                <div className="rounded-xl bg-canvas p-6 shadow-[0_0_0.5px_rgba(0,0,0,0.14),_0_1px_1px_rgba(0,0,0,0.24)]">
                  <div className="mb-4 flex size-10 items-center justify-center rounded-full bg-deep text-text-on-dark font-bold text-sm">
                    {s.step}
                  </div>
                  <h3 className="font-bold text-deep">{s.title}</h3>
                  <p className="mt-2 text-sm text-text-soft leading-relaxed">{s.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
