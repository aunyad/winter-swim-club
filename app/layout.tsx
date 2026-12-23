import type { Metadata } from "next";
import { Gelasio, Lato, Red_Hat_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Newsletter from "@/components/Newsletter";
import { THEME_COLORS, THEME_SCRIPT } from "@/lib/theme";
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${gelasio.variable} ${lato.variable} ${redHatMono.variable}`}
      suppressHydrationWarning // The script below may add data-theme first.
    >
      <head>
        {/* Not in a viewport export: Next.js adds those again on each page, undoing the switch. */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content={THEME_COLORS.light} />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content={THEME_COLORS.dark} />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla) add attributes to <body>; ignore those mismatches. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Header />
        {children}
        <Newsletter />
        <Footer />
      </body>
    </html>
  );
}
