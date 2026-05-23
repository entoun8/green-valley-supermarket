"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Category } from "@/types";
import { CATEGORY_IMAGE_SIZES } from "@/lib/constants";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="rounded-xl bg-white shadow-[0_0_0.5px_rgba(0,0,0,0.14),_0_1px_1px_rgba(0,0,0,0.24)] overflow-hidden"
    >
      {category.image ? (
        <div className="relative aspect-[4/3] w-full bg-canvas">
          <Image
            src={category.image}
            alt={category.name}
            fill
            sizes={CATEGORY_IMAGE_SIZES}
            className="object-cover"
          />
        </div>
      ) : (
        <div className="aspect-[4/3] w-full flex items-center justify-center bg-deep/10 p-4">
          <span className="text-4xl" aria-hidden="true">🛒</span>
        </div>
      )}
      <div className="px-4 py-3">
        <p className="text-sm font-semibold text-deep leading-snug text-center">
          {category.name}
        </p>
      </div>
    </motion.div>
  );
}
