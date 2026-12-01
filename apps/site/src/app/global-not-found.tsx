// 404 for addresses outside /en and /pt (for example /old-page.html).
// It skips the normal layout, so it brings its own <html>, fonts and styles.
import type { Metadata } from "next";
import { Chakra_Petch, Inter, JetBrains_Mono } from "next/font/google";
import { NotFoundView } from "@/components/NotFoundView";
import { getDictionary } from "@/i18n/dictionaries";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "404 · Privyl",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-dvh bg-bg text-fg">
        <main>
          <NotFoundView t={getDictionary("en").notFound} home="/" docs="/en/docs" />
        </main>
      </body>
    </html>
  );
}
