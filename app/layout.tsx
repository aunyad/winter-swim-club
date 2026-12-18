import type { Metadata, Viewport } from "next";
import { Gelasio, Lato, Red_Hat_Mono } from "next/font/google";
import "./globals.css";

const gelasio = Gelasio({ weight: "500", subsets: ["latin"], variable: "--font-gelasio" });
const lato = Lato({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-lato" });
const redHatMono = Red_Hat_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-red-hat-mono",
});

export const metadata: Metadata = {
  title: "Winter Swim Club | Find a cold-water swim near you",
  description:
    "Find managed winter swim venues near you: lidos, lakes, rivers and sea swims, filtered by the days you want to swim",
};

export const viewport: Viewport = {
  themeColor: "#F5FAF9",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={`${gelasio.variable} ${lato.variable} ${redHatMono.variable}`}
    >
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body>; ignore those mismatches. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
