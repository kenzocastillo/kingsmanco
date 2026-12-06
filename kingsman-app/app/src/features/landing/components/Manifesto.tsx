"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

import Reveal from "../../components/ui/Reveal";

const TEXT =
  "We make fewer things, and make them properly. Cloth chosen by hand, cut close to the body, finished so the jacket wears better in its tenth year than in its first.";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = TEXT.split(" ");

  return (
    <section
      id="house"
      className="mx-auto grid max-w-400 gap-10 px-5 py-28 md:grid-cols-12 md:px-10 md:py-44"
    >
      <Reveal className="md:col-span-3">
        <p className="eyebrow text-stone">
          <span className="tabular">(01)</span>&nbsp;&nbsp;The House
        </p>
      </Reveal>

      <div className="md:col-span-9">
        <p
          ref={ref}
          className="font-display text-[2.1rem] font-light leading-[1.08] tracking-[-0.015em] sm:text-5xl md:text-6xl lg:text-[4.6rem]"
        >
          {words.map((word, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            >
              {word}
            </Word>
          ))}
        </p>

        <Reveal className="mt-14 flex items-center gap-4 text-stone">
          <span className="block h-px w-10 bg-ink/30" />
          <span className="font-display text-lg italic">The cutting room</span>
        </Reveal>
      </div>
    </section>
  );
}
