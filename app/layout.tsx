import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gan Jing Browser — Privacy Built In",
  description:
    "All the features you love. All the privacy you trust. True anonymous search with on-device data storage.",
  openGraph: {
    title: "Gan Jing Browser — Privacy Built In",
    description:
      "True anonymous search and on-device data storage, built on Chromium for speed and compatibility.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
