import Link from "next/link";
import { GITHUB_URL, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { getStars } from "@/lib/server";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";

export async function Navbar({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const stars = await getStars();
  const links = [
    { href: `/${lang}/docs`, label: t.docs },
    { href: `/${lang}/playground`, label: t.playground },
    { href: `/${lang}/benchmark`, label: t.benchmark },
  ];

  return (
    <header className="nav-bar sticky top-0 z-50 bg-bg/70 backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label={t.menu} className="mx-auto flex h-17 max-w-6xl items-center gap-6 px-6">
        <Link href={`/${lang}`} className="rounded-md text-fg" aria-label="Privyl">
          <Logo tag={t.tag} />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-white/[0.04] hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2.5">
          <LanguageSwitch lang={lang} groupLabel={t.languageGroup} />
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm max-sm:!hidden"
          >
            <GitHubIcon />
            {t.github}
            {stars !== undefined && (
              <span
                className="rounded bg-white/[0.06] px-1.5 font-mono text-xs text-muted"
                aria-label={`${stars} ${t.stars}`}
              >
                ★ {stars}
              </span>
            )}
          </a>

          {/* Phones: a dropdown made with <details>, so it works without JavaScript. */}
          <details className="group relative md:hidden">
            <summary
              aria-label={t.openMenu}
              className="grid size-9 cursor-pointer list-none place-items-center rounded-lg border border-line-strong bg-white/[0.03] [&::-webkit-details-marker]:hidden"
            >
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                <path
                  d="M2.5 5h11M2.5 11h11"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </summary>
            <div className="absolute top-12 right-0 w-56 rounded-xl border border-line-strong bg-surface p-2 shadow-2xl shadow-black/60">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-white/[0.04] hover:text-fg"
                >
                  {l.label}
                </Link>
              ))}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center gap-2 rounded-lg border-t border-line px-3 py-2.5 text-sm text-muted hover:text-fg"
              >
                <GitHubIcon />
                {t.github}
              </a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}

export function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}
