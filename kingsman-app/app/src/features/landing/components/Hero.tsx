"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import CtaLink from "../../components/ui/CtaLink";

const ease = [0.22, 1, 0.36, 1] as const;
const WORD = "Kingsman";

export default function Hero({ total }: { total: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const suitY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const suitScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-[calc(100svh-4rem)] min-h-160 overflow-hidden"
    >
      {/* Meta line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="eyebrow absolute inset-x-0 top-0 z-10 flex justify-between px-5 pt-5 text-stone md:px-10 md:pt-7"
      >
        <span>Collection Nº 01</span>
        <span className="hidden md:block">Autumn — Winter</span>
        <span className="tabular">{total > 0 ? `${total} pieces` : "Tailoring"}</span>
      </motion.div>

      {/* Oversized wordmark, set behind the suit */}
      <motion.h1
        style={{ y: wordY }}
        aria-label="Kingsman Co."
        className="font-display absolute inset-x-0 top-[13%] select-none text-center text-[23vw] font-light leading-[0.8] tracking-[-0.055em] md:top-[9%] md:text-[22vw]"
      >
        {WORD.split("").map((char, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="inline-block"
            initial={{ opacity: 0, y: "0.35em" }}
            animate={{ opacity: 1, y: "0em" }}
            transition={{ duration: 1.3, ease, delay: 0.1 + i * 0.045 }}
          >
            {char}
          </motion.span>
        ))}
      </motion.h1>

      {/* The suit — multiplied into the paper so its white backdrop disappears */}
      <motion.div
        style={{ y: suitY, scale: suitScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease, delay: 0.35 }}
        className="absolute bottom-[11.5rem] left-1/2 aspect-3/4 h-[50%] -translate-x-1/2 origin-bottom mix-blend-multiply md:bottom-0 md:h-[82%]"
      >
        <Image
          src="/images/suit-25.png"
          alt="Navy single-breasted jacket with grey flannel trousers"
          fill
          priority
          sizes="(max-width: 768px) 70vw, 40vw"
          className="photo object-cover"
        />
      </motion.div>

      {/* Callout tag */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute left-[calc(50%+min(13vw,200px))] top-[46%] hidden items-center gap-3 lg:flex"
      >
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease, delay: 1.3 }}
          className="block h-px w-14 origin-left bg-ink/60"
        />
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease, delay: 1.6 }}
          className="leading-tight"
        >
          <span className="eyebrow block text-stone">Look 01</span>
          <span className="font-display text-xl italic">Noir, in navy</span>
        </motion.span>
      </motion.div>

      {/* Bottom row */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-5 px-5 pb-6 md:flex-row md:items-end md:justify-between md:px-10 md:pb-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1 }}
          className="max-w-[19rem] text-[0.9rem] leading-relaxed text-ink/75"
        >
          Tailoring cut close and built slow — in worsted, flannel and tweed,
          made to be worn for a decade.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 1.1 }}
          className="flex items-center gap-8"
        >
          <span className="eyebrow hidden items-center gap-3 text-stone lg:flex">
            <span className="relative block h-8 w-px overflow-hidden bg-ink/15">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-ink"
                animate={{ y: ["-100%", "200%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
            Scroll
          </span>
          <CtaLink href="/products" className="w-full md:w-auto">
            Shop the collection
          </CtaLink>
        </motion.div>
      </motion.div>
    </section>
  );
}
