"use client";

import Image from "next/image";
import { Fragment, useState } from "react";

import { useProduct } from "../hooks/useProduct";
import ProductItem from "./ProductItem";
import Toaster from "./Toaster";

type Density = "grid" | "large";

const layouts: Record<Density, { grid: string; sizes: string }> = {
  grid: {
    grid: "grid-cols-2 lg:grid-cols-4",
    sizes: "(max-width: 1024px) 50vw, 25vw",
  },
  large: {
    grid: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  },
};

/** Index after which the editorial interlude sits in the grid. */
const INTERLUDE_AFTER = 5;

export default function Product({ total }: { total: number }) {
  const { products, loading, hasMore, bottomRef } = useProduct();
  const [density, setDensity] = useState<Density>("grid");
  const layout = layouts[density];
  const initialLoad = products.length === 0 && (loading || hasMore);

  return (
    <>
      {/* Toolbar */}
      <div className="sticky top-16 z-30 border-y border-hairline bg-paper/85 backdrop-blur-md supports-backdrop-filter:bg-paper/70">
        <div className="mx-auto flex h-14 max-w-400 items-center justify-between gap-4 px-5 md:px-10">
          <div className="flex items-center gap-6">
            <span className="eyebrow">All tailoring</span>
            <span className="eyebrow tabular hidden text-stone sm:inline">
              {total > 0
                ? `${Math.min(products.length, total)} of ${total}`
                : `${products.length} pieces`}
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Grid density"
            className="flex items-center gap-1"
          >
            <span className="eyebrow mr-3 hidden text-stone sm:inline">View</span>
            {(["grid", "large"] as Density[]).map((d) => (
              <button
                key={d}
                role="radio"
                aria-checked={density === d}
                aria-label={d === "grid" ? "Compact grid" : "Large grid"}
                onClick={() => setDensity(d)}
                className={`grid size-8 cursor-pointer place-items-center transition-colors ${
                  density === d ? "text-ink" : "text-ink/30 hover:text-ink/60"
                }`}
              >
                <DensityIcon density={d} />
              </button>
            ))}
          </div>
        </div>

        {/* Load progress */}
        {total > 0 && (
          <div className="h-px bg-transparent">
            <div
              className="h-px origin-left bg-ink transition-transform duration-700 ease-tailored"
              style={{
                transform: `scaleX(${Math.min(products.length / total, 1)})`,
              }}
            />
          </div>
        )}
      </div>

      <div className="mx-auto max-w-400 px-5 pb-24 pt-10 md:px-10 md:pt-14">
        <div
          className={`grid gap-x-3 gap-y-12 sm:gap-x-5 md:gap-y-16 lg:gap-x-6 ${layout.grid}`}
        >
          {initialLoad &&
            Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}

          {products.map((product, i) => (
            <Fragment key={product.id}>
              <ProductItem
                product={product}
                index={i}
                priority={i < 4}
                sizes={layout.sizes}
              />
              {i === INTERLUDE_AFTER && <Interlude />}
            </Fragment>
          ))}

          {loading &&
            products.length > 0 &&
            Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={`more-${i}`} />
            ))}
        </div>

        {/* Infinite-scroll sentinel + end of list */}
        <div ref={bottomRef} className="flex min-h-24 items-center justify-center">
          {!hasMore && products.length > 0 && (
            <div className="mt-24 flex w-full flex-col items-center gap-6 border-t border-hairline pt-16 text-center">
              <p className="font-display text-4xl font-light italic md:text-5xl">
                That&apos;s the full collection.
              </p>
              <p className="eyebrow tabular text-stone">
                {products.length} pieces shown
              </p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="eyebrow link-underline mt-4 cursor-pointer pb-0.5"
              >
                Back to top ↑
              </button>
            </div>
          )}
        </div>
      </div>

      <Toaster />
    </>
  );
}

function SkeletonCard() {
  return (
    <div aria-hidden>
      <div className="skeleton aspect-3/4" />
      <div className="mt-4 flex justify-between gap-4">
        <div className="skeleton h-5 w-1/2" />
        <div className="skeleton h-4 w-10" />
      </div>
    </div>
  );
}

function Interlude() {
  return (
    <aside className="relative col-span-full overflow-hidden bg-ink text-paper sm:col-span-2">
      <div className="grid h-full sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-10 p-6 md:p-9">
          <p className="eyebrow text-paper/50">From the cutting room</p>
          <div>
            <p className="font-display text-3xl font-light leading-[1.02] tracking-tight md:text-[2.75rem]">
              Half-canvassed, <em className="text-paper/60">so it learns your shape.</em>
            </p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/60">
              Every jacket in Nº 01 is built around a floating canvas chest
              that softens and moulds with wear.
            </p>
          </div>
        </div>
        <div className="relative min-h-72 bg-paper">
          <Image
            src="/images/editorial-closeup.jpg"
            alt="Close detail of a charcoal jacket"
            fill
            sizes="(max-width: 640px) 100vw, 25vw"
            className="photo object-cover mix-blend-multiply"
          />
        </div>
      </div>
    </aside>
  );
}

function DensityIcon({ density }: { density: Density }) {
  const cells =
    density === "grid"
      ? [0, 1, 2, 3].flatMap((c) => [0, 1].map((r) => ({ x: c * 4.25, y: r * 7.5 })))
      : [0, 1].map((c) => ({ x: c * 8.5, y: 0 }));
  const w = density === "grid" ? 3 : 7.5;
  const h = density === "grid" ? 6.5 : 14;

  return (
    <svg viewBox="0 0 16 14" className="h-3.5 w-4" fill="currentColor" aria-hidden>
      {cells.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={w} height={h} />
      ))}
    </svg>
  );
}
