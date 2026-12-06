"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Product } from "@/app/types/types";

import { useMediaQuery } from "../../components/hooks/useMediaQuery";
import { Arrow } from "../../components/ui/CtaLink";
import Reveal from "../../components/ui/Reveal";

type CollectionRailProps = {
  products: Product[];
  total: number;
};

export default function CollectionRail({ products, total }: CollectionRailProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const desktop = useMediaQuery("(min-width: 1024px)");

  // How far the track must travel sideways to reveal its last card.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () =>
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [products.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const pinned = desktop && distance > 0;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="collection-title"
      className="relative border-t border-hairline"
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pinned
            ? "sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden"
            : "py-24"
        }
      >
        <div className="mx-auto mb-10 flex w-full max-w-400 items-end justify-between gap-6 px-5 md:mb-14 md:px-10">
          <Reveal>
            <p className="eyebrow text-stone">
              <span className="tabular">(02)</span>&nbsp;&nbsp;The Collection
            </p>
            <h2
              id="collection-title"
              className="font-display mt-5 text-5xl font-light leading-[0.95] tracking-[-0.02em] md:text-7xl"
            >
              Nº 01, <em className="text-stone">in season</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="hidden md:block">
            <Link
              href="/products"
              className="eyebrow group flex items-center gap-3"
            >
              <span className="link-underline pb-0.5">
                View all {total > 0 ? total : ""} pieces
              </span>
              <Arrow className="transition-transform duration-500 ease-tailored group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <motion.div
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={
            pinned
              ? "flex w-max gap-5 px-10"
              : "no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:px-10"
          }
        >
          {products.map((product, i) => (
            <Link
              key={product.id}
              href="/products"
              className="group w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-[min(24vw,380px,calc((100vh-19rem)*0.75))]"
            >
              <div className="relative aspect-3/4 overflow-hidden bg-paper-deep">
                <Image
                  src={product.image ?? ""}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 72vw, (max-width: 1024px) 44vw, 24vw"
                  className="photo object-cover mix-blend-multiply transition-transform duration-[1.2s] ease-tailored group-hover:scale-[1.04]"
                />
                <span className="eyebrow tabular absolute left-4 top-4 text-stone">
                  Nº {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-normal leading-none">
                  {product.name}
                </h3>
                <p className="tabular text-sm text-ink/80">${product.price}</p>
              </div>
            </Link>
          ))}

          {/* Closing card */}
          <Link
            href="/products"
            className="group relative flex aspect-3/4 w-[72vw] shrink-0 snap-start flex-col justify-between bg-ink p-7 text-paper sm:w-[44vw] lg:w-[min(24vw,380px,calc((100vh-19rem)*0.75))]"
          >
            <span className="eyebrow text-paper/50">The full edit</span>
            <span>
              <span className="font-display block text-4xl font-light leading-[0.95] tracking-tight xl:text-5xl">
                See all<br />
                <em className="text-paper/60">{total > 0 ? total : ""} pieces</em>
              </span>
              <span className="eyebrow mt-8 flex items-center gap-3">
                Enter the shop
                <Arrow className="transition-transform duration-500 ease-tailored group-hover:translate-x-1.5" />
              </span>
            </span>
          </Link>
        </motion.div>

        {pinned && (
          <div className="mx-auto mt-12 flex w-full max-w-400 items-center gap-5 px-10">
            <div className="relative h-px flex-1 bg-ink/15">
              <motion.div
                style={{ scaleX: progress }}
                className="absolute inset-0 origin-left bg-ink"
              />
            </div>
            <span className="eyebrow text-stone">Scroll</span>
          </div>
        )}
      </div>
    </section>
  );
}
