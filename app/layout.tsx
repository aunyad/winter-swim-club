import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});
const instrumentSans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });
const splineSansMono = Spline_Sans_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-spline-sans-mono",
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
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body>; ignore those mismatches. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
