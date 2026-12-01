import type { Metadata } from "next";
import { Chakra_Petch, Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getDictionary, isLocale, locales } from "@/i18n/dictionaries";
import "../globals.css";

// Fonts are downloaded at build time and served from this site (no request to Google).
const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

// Only /en and /pt exist. Any other language returns 404.
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    title: { default: t.meta.title, template: "%s · Privyl" },
    description: t.meta.description,
    alternates: { languages: { en: "/en", "pt-BR": "/pt" } },
    openGraph: { title: t.meta.title, description: t.meta.description, type: "website" },
    metadataBase: new URL("https://privyl.vercel.app"),
  };
}

export default async function LangLayout({ children, params }: Props) {
  // Render on each request (not at build time), so Next.js can add the CSP nonce from proxy.ts.
  await connection();
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html
      lang={lang === "pt" ? "pt-BR" : "en"}
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="min-h-dvh bg-bg text-fg">
        <div aria-hidden="true" className="scroll-progress" />
        <div aria-hidden="true" className="grain" />
        <Effects />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-bg"
        >
          {t.nav.skip}
        </a>
        <Navbar lang={lang} t={t.nav} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} />
      </body>
    </html>
  );
}
