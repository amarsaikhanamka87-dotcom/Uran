import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { getLocale } from "@/lib/i18n/getLocale";
import "./globals.css";

// Onest covers Latin and Cyrillic (incl. Mongolian Ө, Ү) and stays very readable at small sizes.
const onest = Onest({ subsets: ["latin", "cyrillic", "cyrillic-ext"], variable: "--font-onest" });

export const metadata: Metadata = {
  title: "Uran",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={onest.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
