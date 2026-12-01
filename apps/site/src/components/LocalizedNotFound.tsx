"use client";

import { usePathname } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionaries";
import { NotFoundView } from "./NotFoundView";

export function LocalizedNotFound({
  en,
  pt,
}: {
  en: Dictionary["notFound"];
  pt: Dictionary["notFound"];
}) {
  const path = usePathname() ?? "/";
  const lang = /^\/pt(\/|$)/.test(path) ? "pt" : "en";
  return (
    <NotFoundView
      t={lang === "pt" ? pt : en}
      home={`/${lang}`}
      docs={`/${lang}/docs`}
      path={path}
    />
  );
}
