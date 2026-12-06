import Link from "next/link";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/products", label: "All suits" },
      { href: "/cart", label: "Bag" },
      { href: "/orders", label: "Orders" },
    ],
  },
  {
    title: "House",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/profile", label: "Account" },
      { href: "/#craft", label: "The craft" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-400 px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow text-paper/50">Kingsman Co.</p>
            <p className="font-display mt-6 max-w-md text-4xl font-light leading-[1.05] tracking-tight md:text-5xl">
              Cut close. Built slow.{" "}
              <em className="text-paper/60">Worn for a decade.</em>
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="md:col-span-2">
              <p className="eyebrow text-paper/50">{col.title}</p>
              <ul className="mt-6 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="link-underline pb-0.5 text-sm text-paper/85 transition-colors hover:text-paper"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <p className="eyebrow text-paper/50">Checkout</p>
            <p className="mt-6 text-sm leading-relaxed text-paper/70">
              Payments are processed securely by Stripe. We never see or store
              your card details.
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-paper/15 py-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular">© {year} Kingsman Co. All rights reserved.</p>
          <a href="#top" className="link-underline w-fit pb-0.5 hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <div
        aria-hidden
        className="pointer-events-none select-none px-3 leading-none md:px-6"
      >
        <p className="font-display -mb-[0.22em] whitespace-nowrap text-center text-[23vw] font-light leading-[0.8] tracking-[-0.04em] text-paper/[0.07]">
          Kingsman
        </p>
      </div>
    </footer>
  );
}
