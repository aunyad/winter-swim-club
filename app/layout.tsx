import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Winter Swim Club | Find a cold-water swim near you",
  description:
    "Find managed winter swim venues near you: lidos, lakes, rivers and sea swims, filtered by the days you want to swim!",
};

export const viewport: Viewport = {
  themeColor: "#0891B2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body>; ignore those mismatches. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
