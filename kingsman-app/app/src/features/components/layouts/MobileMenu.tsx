"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { Session } from "next-auth";

import { SignInButton, SignOutButton } from "../ui/AuthButton";

type MobileMenuProps = {
  session: Session | null;
  cartCount: number;
};

const ease = [0.22, 1, 0.36, 1] as const;
const noopSubscribe = () => () => {};

export default function MobileMenu({ session, cartCount }: MobileMenuProps) {
  const pathname = usePathname();
  // Remember which page the sheet was opened on, so navigating closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const setOpen = (value: boolean) => setOpenedOn(value ? pathname : null);
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  // Lock page scroll while the sheet is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/contact", label: "Contact" },
    ...(session
      ? [
          { href: "/orders", label: "Orders" },
          { href: "/cart", label: `Bag (${cartCount})` },
        ]
      : []),
  ];

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="relative -ml-2 grid size-10 cursor-pointer place-items-center"
      >
        <span
          className={`absolute h-px w-5 bg-ink transition-transform duration-500 ease-tailored ${
            open ? "rotate-45" : "-translate-y-[4px]"
          }`}
        />
        <span
          className={`absolute h-px w-5 bg-ink transition-transform duration-500 ease-tailored ${
            open ? "-rotate-45" : "translate-y-[4px]"
          }`}
        />
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="sheet"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                exit={{ clipPath: "inset(0 0 100% 0)" }}
                transition={{ duration: 0.7, ease }}
                className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-paper px-5 pb-8 pt-6 md:hidden"
              >
                <nav aria-label="Mobile" className="flex flex-col">
                  {links.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline justify-between border-b border-hairline py-4"
                      >
                        <span className="font-display text-5xl font-light leading-none tracking-tight">
                          {link.label}
                        </span>
                        <span className="eyebrow tabular text-stone">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="mt-auto pt-10"
                >
                  {session ? (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {session.user?.image && (
                          <Image
                            src={session.user.image}
                            alt=""
                            width={40}
                            height={40}
                            className="rounded-full"
                          />
                        )}
                        <div>
                          <p className="eyebrow text-stone">Signed in</p>
                          <p className="text-sm">{session.user?.name}</p>
                        </div>
                      </div>
                      <SignOutButton />
                    </div>
                  ) : (
                    <SignInButton
                      label="Sign in with Google"
                      className="eyebrow w-full cursor-pointer bg-ink py-4 text-paper"
                    />
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
