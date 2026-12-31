
import type { Metadata } from "next";
import { Alkalami, Alice } from "next/font/google";
import "./globals.css";

const alkalami = Alkalami({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-alkalami",
});

const alice = Alice({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-alice",
});

export const metadata: Metadata = {
  title: "BookVerse",
  description: "Discover your next favourite book with BookVerse.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${alkalami.variable} ${alice.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-alice)]">
        {children}
      </body>
    </html>
  );
}
