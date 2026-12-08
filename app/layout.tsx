import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Just Rentt — Kirayə evlər və mənzillər",
  description: "Günlük evləri və uzunmüddətli mənzilləri tap.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="az"><body>{children}</body></html>;
}
