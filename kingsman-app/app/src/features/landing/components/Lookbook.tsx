"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import Reveal from "../../components/ui/Reveal";

const looks = [
  {
    image: "/images/suit-01.png",
    name: "Regal",
    note: "Grey windowpane, wine silk tie",
    price: 200,
    speed: 40,
    offset: "md:mt-0",
  },
  {
    image: "/images/suit-08.png",
    name: "Monarch",
    note: "Double-breasted claret, stone trouser",
    price: 300,
    speed: -60,
    offset: "md:mt-40",
  },
  {
    image: "/images/suit-42.png",
    name: "Aristocrat",
    note: "Herringbone tweed, cream flannel",
    price: 340,
    speed: 20,
    offset: "md:mt-16",
  },
];

function Look({
  look,
  index,
  progress,
}: {
  look: (typeof looks)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const y = useTransform(progress, [0, 1], [look.speed, -look.speed]);

  return (
    <motion.div style={{ y }} className={look.offset}>
      <Link href="/products" className="group block">
        <div className="relative aspect-3/4 overflow-hidden bg-paper-deep">
          <Image
            src={look.image}
            alt={`${look.name} — ${look.note}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="photo object-cover mix-blend-multiply transition-transform duration-[1.4s] ease-tailored group-hover:scale-[1.05]"
          />
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow tabular text-stone">
              Look {String(index + 2).padStart(2, "0")}
            </p>
            <h3 className="font-display mt-2 text-3xl leading-none">
              {look.name}
            </h3>
            <p className="mt-2 text-sm text-ink/60">{look.note}</p>
          </div>
          <p className="tabular pt-6 text-sm">${look.price}</p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Lookbook() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section
      className="mx-auto max-w-400 px-5 py-24 md:px-10 md:py-40"
      aria-labelledby="looks-title"
    >
      <div className="grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-stone">
            <span className="tabular">(04)</span>&nbsp;&nbsp;Looks
          </p>
          <h2
            id="looks-title"
            className="font-display mt-5 text-5xl font-light leading-[0.95] tracking-[-0.02em] md:text-7xl"
          >
            Three ways
            <br />
            <em className="text-stone">to arrive.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-4 md:col-start-9 md:self-end">
          <p className="text-[0.95rem] leading-relaxed text-ink/70">
            Pattern for the office, colour for the evening, texture for the
            weekend. Each one built on the same close, clean block.
          </p>
        </Reveal>
      </div>

      <div
        ref={ref}
        className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8 lg:gap-12"
      >
        {looks.map((look, i) => (
          <Look key={look.name} look={look} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
