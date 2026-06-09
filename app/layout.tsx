import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { CONFIG } from "@/lib/config";
import "./globals.css";

const inter = Inter({
  subsets: ["greek", "latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${CONFIG.codename} · ${CONFIG.client}`,
  description: `Πρόταση συνεργασίας. Πλατφόρμα σύγκρισης τιμών ρεύματος και διαχείρισης αιτήσεων. Εμπιστευτικό έγγραφο, ${CONFIG.studio}.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="el" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
