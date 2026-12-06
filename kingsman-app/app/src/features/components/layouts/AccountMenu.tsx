"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { useEffect, useRef, useState } from "react";

type AccountMenuProps = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export default function AccountMenu({ name, email, image }: AccountMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const firstName = name?.split(" ")[0] ?? "Account";
  const initial = (name ?? email ?? "K").charAt(0).toUpperCase();

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="group flex cursor-pointer items-center gap-2.5"
      >
        <span className="relative grid size-7 place-items-center overflow-hidden rounded-full bg-ink text-[11px] text-paper ring-1 ring-hairline">
          {image ? (
            <Image src={image} alt="" fill sizes="28px" className="object-cover" />
          ) : (
            initial
          )}
        </span>
        <span className="eyebrow link-underline pb-0.5">{firstName}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-[calc(100%+14px)] w-64 border border-hairline bg-paper p-1.5 shadow-[0_24px_48px_-24px_rgb(22_20_18/0.35)]"
          >
            <div className="border-b border-hairline px-3.5 pb-3.5 pt-3">
              <p className="font-display text-xl leading-tight">{name}</p>
              {email && (
                <p className="mt-0.5 truncate text-xs text-stone">{email}</p>
              )}
            </div>
            <div className="py-1.5">
              {[
                { href: "/orders", label: "Orders" },
                { href: "/profile", label: "Profile" },
                { href: "/cart", label: "Bag" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 text-sm transition-colors hover:bg-paper-deep"
                >
                  {item.label}
                  <span aria-hidden className="text-stone">
                    →
                  </span>
                </Link>
              ))}
            </div>
            <button
              role="menuitem"
              onClick={() => signOut()}
              className="w-full cursor-pointer border-t border-hairline px-3.5 py-3 text-left text-sm text-stone transition-colors hover:text-ink"
            >
              Sign out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
