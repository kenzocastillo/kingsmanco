import Link from "next/link";

import prisma from "@/lib/prisma";

import { auth } from "../../auth/config/auth";
import { SignInButton } from "../ui/AuthButton";
import AccountMenu from "./AccountMenu";
import MobileMenu from "./MobileMenu";
import NavLink from "./NavLink";

const Navbar = async () => {
  let cartCount = 0;

  const session = await auth();

  if (session?.user?.id) {
    const cart = await prisma.cart.findUnique({
      where: {
        userId: session.user.id,
      },
      include: {
        items: true,
      },
    });

    cartCount =
      cart?.items.reduce((total, item) => total + item.quantity, 0) ?? 0;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/85 backdrop-blur-md supports-backdrop-filter:bg-paper/70">
      <div className="mx-auto grid h-16 max-w-400 grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
        {/* Left — navigation */}
        <div className="flex items-center">
          <MobileMenu session={session} cartCount={cartCount} />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-9 md:flex"
          >
            <NavLink href="/products">Shop</NavLink>
            <NavLink href="/contact">Contact</NavLink>
            {session && <NavLink href="/orders">Orders</NavLink>}
          </nav>
        </div>

        {/* Center — wordmark */}
        <Link
          href="/"
          aria-label="Kingsman Co. — home"
          className="flex items-baseline gap-1.5 transition-opacity hover:opacity-70"
        >
          <span className="font-display text-[1.6rem] font-normal leading-none tracking-[-0.01em] sm:text-[1.85rem]">
            Kingsman
          </span>
          <span className="font-display text-base italic leading-none text-stone sm:text-lg">
            Co.
          </span>
        </Link>

        {/* Right — account & bag */}
        <div className="flex items-center justify-end gap-7">
          <div className="hidden md:block">
            {session ? (
              <AccountMenu
                name={session.user?.name}
                email={session.user?.email}
                image={session.user?.image}
              />
            ) : (
              <SignInButton />
            )}
          </div>

          {session ? (
            <Link
              href="/cart"
              className="eyebrow group flex items-center gap-1.5"
              aria-label={`Bag, ${cartCount} items`}
            >
              <span className="link-underline pb-0.5">Bag</span>
              <span className="tabular grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1.5 text-[10px] tracking-normal text-paper transition-colors group-hover:bg-oxblood">
                {cartCount}
              </span>
            </Link>
          ) : (
            <div className="md:hidden">
              <SignInButton />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
