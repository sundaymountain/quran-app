import type { Metadata } from "next";
import { Inter, Amiri } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const amiri = Amiri({ weight: ["400", "700"], subsets: ["arabic"], variable: "--font-amiri" });

export const metadata: Metadata = {
  title: "Quran PWA | Madinah Mushaf",
  description: "A beautiful, responsive Quran Progressive Web App featuring the authentic Madinah Mushaf layout.",
  manifest: "/manifest.json",
  themeColor: "#166534",
  viewport: "minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no, viewport-fit=cover",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Quran PWA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${amiri.variable}`}>
      <body className="bg-mushaf-bg text-mushaf-text antialiased selection:bg-mushaf-highlight">
        {children}
      </body>
    </html>
  );
}
