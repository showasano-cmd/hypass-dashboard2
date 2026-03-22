import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HYPASS Dashboard",
  description: "Decision-making interface for HYPASS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
