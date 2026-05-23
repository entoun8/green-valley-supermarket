import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import MoneyTransferInfo from "@/components/money-transfer/MoneyTransferInfo";

export const metadata: Metadata = {
  title: "Money Transfer",
  description:
    "Send money worldwide with Western Union at Green Valley Wholesale Supermarket in Gladstone Park, VIC. No online account required — visit us in-store.",
  openGraph: {
    title: "Money Transfer | Green Valley Wholesale Supermarket",
    description:
      "Authorised Western Union agent in Gladstone Park. Send money worldwide quickly and securely — in-store, no account needed.",
  },
};

export default function MoneyTransferPage() {
  return (
    <>
      <section className="bg-deep py-16 sm:py-20">
        <Container className="text-center">
          <FadeIn>
            <h1 className="text-4xl sm:text-5xl font-bold text-text-on-dark">Money Transfer</h1>
            <p className="mt-4 text-xl text-text-on-dark-soft max-w-xl mx-auto">
              Send money to family and friends anywhere in the world — safely and quickly, right from our store.
            </p>
          </FadeIn>
        </Container>
      </section>

      <MoneyTransferInfo />
    </>
  );
}
