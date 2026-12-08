import type { Metadata } from "next";

export const metadata: Metadata = { title: "Rent · İdarəetmə", robots: { index: false, follow: false, noarchive: true } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <main className="wrap page">{children}</main>;
}
