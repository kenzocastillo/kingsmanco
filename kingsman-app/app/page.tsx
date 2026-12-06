import prisma from "@/lib/prisma";

import Assurances from "./src/features/landing/components/Assurances";
import Closing from "./src/features/landing/components/Closing";
import CollectionRail from "./src/features/landing/components/CollectionRail";
import Craft from "./src/features/landing/components/Craft";
import Hero from "./src/features/landing/components/Hero";
import Lookbook from "./src/features/landing/components/Lookbook";
import Manifesto from "./src/features/landing/components/Manifesto";
import Marquee from "./src/features/landing/components/Marquee";

async function getFeatured() {
  try {
    const [products, total] = await Promise.all([
      prisma.product.findMany({ take: 8, orderBy: { id: "asc" } }),
      prisma.product.count(),
    ]);
    return { products, total };
  } catch {
    return { products: [], total: 0 };
  }
}

export default async function Landing() {
  const { products, total } = await getFeatured();

  return (
    <>
      <Hero total={total} />
      <Marquee />
      <Manifesto />
      {products.length > 0 && <CollectionRail products={products} total={total} />}
      <Craft />
      <Lookbook />
      <Assurances />
      <Closing />
    </>
  );
}
