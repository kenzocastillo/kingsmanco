"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Product } from "@/app/types/types";

type Toast = { id: number; type: "added" | "error"; product: Product };

const EVENT = "kc:toast";

export const showToast = (detail: Omit<Toast, "id">) => {
  window.dispatchEvent(new CustomEvent(EVENT, { detail }));
};

/** Bottom-of-screen confirmation for bag actions. */
export default function Toaster() {
  const [toast, setToast] = useState<Toast | null>(null);

  useEffect(() => {
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<Omit<Toast, "id">>).detail;
      setToast({ ...detail, id: Date.now() });
    };
    window.addEventListener(EVENT, onToast);
    return () => window.removeEventListener(EVENT, onToast);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-5 z-60 flex justify-center px-4"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex w-full max-w-md items-center gap-4 bg-ink p-2.5 pr-5 text-paper shadow-[0_30px_60px_-20px_rgb(22_20_18/0.5)]"
          >
            <div className="relative size-14 shrink-0 overflow-hidden bg-paper">
              {toast.product.image && (
                <Image
                  src={toast.product.image}
                  alt=""
                  fill
                  sizes="56px"
                  className="scale-[1.6] photo object-cover mix-blend-multiply"
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-paper/55">
                {toast.type === "added" ? "Added to your bag" : "Couldn't add"}
              </p>
              <p className="font-display truncate text-xl leading-tight">
                {toast.type === "added"
                  ? toast.product.name
                  : "Please try again"}
              </p>
            </div>
            {toast.type === "added" && (
              <Link
                href="/cart"
                className="eyebrow link-underline shrink-0 pb-0.5"
                onClick={() => setToast(null)}
              >
                View bag
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
