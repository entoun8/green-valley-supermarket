"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/Container";
import { HERO_IMAGE_SIZES } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-deep py-20 sm:py-28 lg:py-32">
      <Container className="relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-text-on-dark">
            Your Local <span className="text-[#7ec8a0]">Wholesale</span> Supermarket
          </h1>
          <motion.p
            className="mt-5 text-lg sm:text-xl text-text-on-dark-soft max-w-lg mx-auto lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            Authentic Middle Eastern &amp; Mediterranean groceries, household essentials, and Western Union money transfer — all in Gladstone Park.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          >
            <Button asChild size="lg" className="bg-[#00754a] text-white hover:bg-[#006241] px-8 py-3 text-base">
              <Link href="/products">Browse Products</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 text-text-on-dark bg-transparent hover:bg-white/10 px-8 py-3 text-base">
              <Link href="/contact">Find Us</Link>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex-1 w-full max-w-lg lg:max-w-none"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl">
            <Image
              src="/store_images/store_interior_overview.png"
              alt="Inside Green Valley Wholesale Supermarket — well-stocked aisles of grocery products"
              fill
              sizes={HERO_IMAGE_SIZES}
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
