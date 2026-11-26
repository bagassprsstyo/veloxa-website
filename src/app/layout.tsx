import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VELOXA — Your Soundspace",
  description: "Discover VELOXA, a fresh space for your music experience. The official VELOXA app download portal.",
  applicationName: "VELOXA",
  keywords: ["VELOXA", "music app", "Android app"],
  metadataBase: new URL("https://veloxa.vercel.app"),
  openGraph: {
    title: "VELOXA — Your Soundspace",
    description: "A fresh space for your music experience.",
    siteName: "VELOXA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
