import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cinq Royal",
  description: "18 Families. One Golf Legacy.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
