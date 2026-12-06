import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "./src/features/components/layouts/Navbar";
import Footer from "./src/features/components/layouts/Footer";
import "./globals.css";
import Providers from "./src/providers/SessionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kingsman Co. — Tailoring for the considered man",
    template: "%s — Kingsman Co.",
  },
  description:
    "Kingsman Co. makes suits and tailoring cut close, built slow and meant to be worn for a decade.",
};

export const viewport: Viewport = {
  themeColor: "#f1ede6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${cormorant.variable}`}
    >
      <body
        id="top"
        className="m-0 p-0 antialiased"
      >
        <Navbar />
        <Providers>
          <main>{children}</main>
        </Providers>
        <Footer />
      </body>
    </html>
  );
}
