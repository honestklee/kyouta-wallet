import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KyoutaWallet - Personal Finance",
  description: "Aplikasi keuangan pribadi dengan auto-tracking via webhook notifikasi",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
