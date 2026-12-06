"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { ProductProps } from "@/app/types/types";

import { useProductItem } from "../hooks/useProductItem";

type ProductItemProps = ProductProps & {
  index: number;
  priority?: boolean;
  sizes: string;
};

const LOW_STOCK = 5;

const ProductItem = ({ product, index, priority, sizes }: ProductItemProps) => {
  const { handleAddToCart, isAdded, isAdding } = useProductItem(product);
  const soldOut = product.quantity < 1;
  const lowStock = !soldOut && product.quantity <= LOW_STOCK;

  const label = soldOut
    ? "Sold out"
    : isAdding
      ? "Adding"
      : isAdded
        ? "Added to bag"
        : "Add to bag";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 4) * 0.06,
      }}
      className="group"
    >
      <div className="relative aspect-3/4 overflow-hidden bg-paper-deep">
        <Image
          src={product.image ?? ""}
          alt={product.name}
          fill
          priority={priority}
          sizes={sizes}
          className={`photo object-cover mix-blend-multiply transition-transform duration-[1.2s] ease-tailored group-hover:scale-[1.035] ${
            soldOut ? "opacity-50 grayscale" : ""
          }`}
        />

        {/* Index + stock */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3.5 md:p-4">
          <span className="eyebrow tabular text-stone">
            Nº {String(index + 1).padStart(2, "0")}
          </span>
          {soldOut && (
            <span className="eyebrow bg-ink px-2 py-1 text-paper">
              Sold out
            </span>
          )}
          {lowStock && (
            <span className="eyebrow text-oxblood">
              Only {product.quantity} left
            </span>
          )}
        </div>

        {/* Desktop: quick-add bar slides up on hover / focus */}
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-full transition-transform duration-500 ease-tailored group-hover:translate-y-0 group-focus-within:translate-y-0 md:block">
          <button
            onClick={handleAddToCart}
            disabled={soldOut || isAdding}
            aria-label={`${label}: ${product.name}`}
            className={`eyebrow flex h-12 w-full cursor-pointer items-center justify-between px-5 transition-colors duration-300 disabled:cursor-not-allowed ${
              soldOut
                ? "bg-paper text-stone"
                : isAdded
                  ? "bg-oxblood text-paper"
                  : "bg-ink text-paper hover:bg-oxblood"
            }`}
          >
            <span className="flex items-center gap-2.5">
              {isAdding && <Spinner />}
              {isAdded && <Check />}
              {label}
            </span>
            {!soldOut && !isAdded && !isAdding && (
              <span className="tabular tracking-normal">${product.price}</span>
            )}
          </button>
        </div>

        {/* Touch: compact add button */}
        {!soldOut && (
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            aria-label={`${label}: ${product.name}`}
            className={`absolute bottom-3 right-3 grid size-10 place-items-center rounded-full transition-colors md:hidden ${
              isAdded ? "bg-oxblood text-paper" : "bg-paper text-ink"
            }`}
          >
            {isAdding ? <Spinner /> : isAdded ? <Check /> : <Plus />}
          </button>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display truncate text-[1.45rem] font-normal leading-none md:text-[1.65rem]">
          {product.name}
        </h3>
        <p className="tabular shrink-0 text-sm text-ink/85">${product.price}</p>
      </div>
    </motion.article>
  );
};

function Spinner() {
  return (
    <span
      aria-hidden
      className="block size-3 animate-spin rounded-full border border-current border-t-transparent"
    />
  );
}

function Check() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className="size-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M1.5 6.5 4.5 9.5 10.5 2.5" />
    </svg>
  );
}

function Plus() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      className="size-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
    >
      <path d="M6 1v10M1 6h10" />
    </svg>
  );
}

export default ProductItem;
