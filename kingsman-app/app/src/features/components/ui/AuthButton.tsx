"use client";

import { signIn, signOut } from "next-auth/react";

type AuthButtonProps = {
  className?: string;
  label?: string;
};

export const SignInButton = ({
  className = "eyebrow link-underline cursor-pointer pb-0.5",
  label = "Sign in",
}: AuthButtonProps) => {
  return (
    <button className={className} onClick={() => signIn("google")}>
      {label}
    </button>
  );
};

export const SignOutButton = ({
  className = "eyebrow link-underline cursor-pointer pb-0.5",
  label = "Sign out",
}: AuthButtonProps) => {
  return (
    <button className={className} onClick={() => signOut()}>
      {label}
    </button>
  );
};
