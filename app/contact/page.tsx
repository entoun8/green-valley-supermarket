import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import ContactDetails from "@/components/contact/ContactDetails";
import MapEmbed from "@/components/contact/MapEmbed";
import { SECTION_PADDING } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Find Green Valley Wholesale Supermarket at 134 Gladstone Park Dr, Gladstone Park VIC 3043. Call us on +61 467 679 720 or follow us on social media.",
  openGraph: {
    title: "Contact | Green Valley Wholesale Supermarket",
    description:
      "Visit us at 134 Gladstone Park Dr, Gladstone Park VIC 3043 or call +61 467 679 720.",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-deep py-16 sm:py-20">
        <Container className="text-center">
          <FadeIn>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-on-dark">Contact Us</h1>
            <p className="mt-4 text-xl text-text-on-dark-soft max-w-xl mx-auto">
              We&apos;d love to see you in-store. Here&apos;s how to find us.
            </p>
          </FadeIn>
        </Container>
      </section>

      <section className={cn("bg-canvas", SECTION_PADDING)}>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              <ContactDetails />
            </FadeIn>
            <FadeIn delay={0.15}>
              <MapEmbed />
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
}
