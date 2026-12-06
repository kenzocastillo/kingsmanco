"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

import Reveal from "../../components/ui/Reveal";

const steps = [
  {
    title: "Cloth",
    body: "Worsteds, flannels and tweeds from mills that were weaving long before we started cutting. Chosen in person, by hand and by eye.",
  },
  {
    title: "Cut",
    body: "A high armhole and a clean, lightly suppressed waist. Close enough to look intentional, easy enough to live in from morning to last call.",
  },
  {
    title: "Construction",
    body: "Half-canvassed chests that mould to you over time, with lapels that roll rather than lie pressed and flat.",
  },
  {
    title: "Finish",
    body: "Working cuffs, horn buttons and stitching you only notice the second time. The detail is there; it simply doesn't announce itself.",
  },
];

export default function Craft() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="craft"
      className="border-t border-hairline bg-paper-deep/60"
      aria-labelledby="craft-title"
    >
      <div className="mx-auto grid max-w-400 gap-14 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12 lg:gap-10">
        {/* Sticky image */}
        <div ref={ref} className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="relative aspect-4/5 overflow-hidden bg-paper">
              <motion.div
                style={{ y: imageY }}
                className="absolute -inset-y-[7%] inset-x-0 mix-blend-multiply"
              >
                <Image
                  src="/images/editorial-closeup.jpg"
                  alt="Close detail of a charcoal two-button jacket with striped silk tie"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="photo object-cover"
                />
              </motion.div>
            </div>
            <p className="mt-4 flex justify-between text-xs text-stone">
              <span className="font-display text-base italic">
                The two-button, in charcoal
              </span>
              <span className="eyebrow">Detail</span>
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow text-stone">
              <span className="tabular">(03)</span>&nbsp;&nbsp;The Craft
            </p>
            <h2
              id="craft-title"
              className="font-display mt-5 text-5xl font-light leading-[0.95] tracking-[-0.02em] md:text-7xl"
            >
              Four decisions,
              <br />
              <em className="text-stone">made once.</em>
            </h2>
          </Reveal>

          <ol className="mt-16 md:mt-24">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.05}>
                <li className="group grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-hairline py-9 md:grid-cols-[5rem_1fr] md:py-11">
                  <span className="font-display tabular text-2xl italic text-stone transition-colors duration-500 group-hover:text-oxblood">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-3xl font-normal leading-none md:text-4xl">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ink/70">
                      {step.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
