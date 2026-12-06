import type { Metadata } from "next";
import Link from "next/link";

import prisma from "@/lib/prisma";

import Reveal from "../src/features/components/ui/Reveal";
import Product from "../src/features/products/components/Product";

export const metadata: Metadata = {
  title: "Shop the Collection",
  description:
    "Collection Nº 01 — suits and tailoring in worsted, flannel and tweed.",
};

async function getTotal() {
  try {
    return await prisma.product.count();
  } catch {
    return 0;
  }
}

const ProductPage = async () => {
  const total = await getTotal();

  return (
    <>
      <header className="mx-auto max-w-400 px-5 pb-10 pt-8 md:px-10 md:pb-12 md:pt-10">
        <nav aria-label="Breadcrumb" className="eyebrow flex items-center gap-2 text-stone">
          <Link href="/" className="link-underline pb-0.5 hover:text-ink">
            Home
          </Link>
          <span aria-hidden>/</span>
          <span className="text-ink" aria-current="page">
            Shop
          </span>
        </nav>

        <div className="mt-8 grid items-end gap-8 md:mt-10 md:grid-cols-12">
          <Reveal className="md:col-span-9">
            <h1 className="font-display text-[17vw] font-light leading-[0.85] tracking-[-0.04em] md:text-[7.5rem] lg:text-[9rem] xl:text-[10rem]">
              The <em className="text-stone">Collection</em>
            </h1>
          </Reveal>
          <Reveal delay={0.12} className="md:col-span-3 md:col-start-10 md:pb-3">
            <p className="eyebrow text-stone">Nº 01 — Autumn / Winter</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/70">
              {total > 0 ? `${total} suits` : "Suits"} in worsted, flannel and
              tweed. Cut close, half-canvassed and finished by hand. Prices in USD.
            </p>
          </Reveal>
        </div>
      </header>

      <Product total={total} />
    </>
  );
};

export default ProductPage;
