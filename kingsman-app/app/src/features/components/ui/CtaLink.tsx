import Link from "next/link";

import { cn } from "@/lib/utils";

type CtaLinkProps = {
  href: string;
  children: React.ReactNode;
  tone?: "ink" | "paper" | "outline";
  className?: string;
};

const tones = {
  ink: "bg-ink text-paper hover:bg-oxblood",
  paper: "bg-paper text-ink hover:bg-white",
  outline:
    "border border-ink/80 text-ink hover:bg-ink hover:text-paper",
};

/** Primary call-to-action: a solid bar with a sliding arrow. */
export default function CtaLink({
  href,
  children,
  tone = "ink",
  className,
}: CtaLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "eyebrow group inline-flex h-14 items-center justify-between gap-10 px-6 transition-colors duration-500 ease-tailored",
        tones[tone],
        className,
      )}
    >
      <span>{children}</span>
      <span className="relative flex h-3 w-5 overflow-hidden" aria-hidden>
        <span className="absolute inset-0 flex items-center transition-transform duration-500 ease-tailored group-hover:translate-x-full">
          <Arrow />
        </span>
        <span className="absolute inset-0 flex -translate-x-full items-center transition-transform duration-500 ease-tailored group-hover:translate-x-0">
          <Arrow />
        </span>
      </span>
    </Link>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      className={cn("h-2.5 w-5", className)}
    >
      <path d="M0 5h19M14.5 0.5 19 5l-4.5 4.5" />
    </svg>
  );
}
