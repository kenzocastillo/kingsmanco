"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import CtaLink from "../../components/ui/CtaLink";
import Reveal from "../../components/ui/Reveal";

export default function Closing() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <section ref={ref} className="px-0 pt-10 md:pt-16">
      <motion.div
        style={{ scale, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
        className="relative overflow-hidden bg-oxblood text-paper"
      >
        <div className="mx-auto grid max-w-400 items-end gap-12 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-paper/55">
                <span className="tabular">(05)</span>&nbsp;&nbsp;Your move
              </p>
              <h2 className="font-display mt-8 text-[3.2rem] font-light leading-[0.92] tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[8.5rem]">
                Dress for the room
                <br />
                <em className="text-paper/60">you&apos;re walking into.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.15} className="mt-12 flex flex-col gap-4 sm:flex-row">
              <CtaLink href="/products" tone="paper" className="sm:min-w-72">
                Shop the collection
              </CtaLink>
              <CtaLink
                href="/contact"
                tone="outline"
                className="border-paper/40 text-paper hover:bg-paper hover:text-ink sm:min-w-56"
              >
                Talk to us
              </CtaLink>
            </Reveal>
          </div>

          <div className="relative hidden aspect-3/4 lg:col-span-3 lg:col-start-10 lg:block">
            {/* Screen keeps the white photo backdrop from glowing on oxblood */}
            <div className="absolute inset-0 bg-paper/95">
              <Image
                src="/images/suit-31.png"
                alt="Claret peak-lapel dinner jacket with black satin facings"
                fill
                sizes="25vw"
                className="photo object-cover mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
