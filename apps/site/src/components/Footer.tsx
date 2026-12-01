import Link from "next/link";
import { GITHUB_URL, type Dictionary, type Locale } from "@/i18n/dictionaries";
import { Logo, MARK_PATH } from "./Logo";
import { GitHubIcon } from "./Navbar";

type FooterLink = { href: string; label: string; external?: boolean };

export function Footer({ lang, t }: { lang: Locale; t: Dictionary }) {
  const f = t.footer;
  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: f.product,
      links: [
        { href: `/${lang}/docs`, label: t.nav.docs },
        { href: `/${lang}/playground`, label: t.nav.playground },
        { href: `/${lang}/benchmark`, label: t.nav.benchmark },
      ],
    },
    {
      title: f.project,
      links: [
        { href: GITHUB_URL, label: "GitHub", external: true },
        { href: `${GITHUB_URL}/releases`, label: f.releases, external: true },
        { href: `${GITHUB_URL}/blob/main/CONTRIBUTING.md`, label: f.contributing, external: true },
        { href: `${GITHUB_URL}/blob/main/LICENSE`, label: f.license, external: true },
      ],
    },
    {
      title: f.legal,
      links: [
        { href: `/${lang}/privacy`, label: f.privacy },
        { href: `/${lang}/terms`, label: f.terms },
        { href: `/${lang}/security`, label: f.security },
      ],
    },
  ];

  return (
    <footer className="relative mt-40 overflow-hidden border-t border-line bg-bg-2">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pt-16 pb-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">{f.tagline}</p>
          <p className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-3 py-1.5 font-mono text-[10.5px] leading-relaxed text-muted">
            <span className="size-1.5 rounded-full bg-ok" aria-hidden="true" />
            {f.status}
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">
              {col.title}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  {l.external ? (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-line text-muted hover:text-fg"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="link-line text-muted hover:text-fg">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-line px-6 py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Privyl · {f.made}
        </p>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:text-fg"
        >
          <GitHubIcon className="size-3.5" />
          privyl/privyl
        </a>
      </div>

      {/* Giant faint mark in the corner, cut by the page edge. */}
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -bottom-24 size-96 opacity-[0.035]"
      >
        <path fill="currentColor" fillRule="evenodd" d={MARK_PATH} />
      </svg>
    </footer>
  );
}
