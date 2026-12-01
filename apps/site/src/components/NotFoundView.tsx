import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { MARK_PATH } from "./Logo";

/**
 * The 404 page body. Used by app/[lang]/not-found.tsx (inside the normal layout)
 * and by app/global-not-found.tsx (addresses outside /en and /pt).
 * `path` is plain text from the address bar; React escapes it, so it cannot inject HTML.
 */
export function NotFoundView({
  t,
  home,
  docs,
  path,
}: {
  t: Dictionary["notFound"];
  home: string;
  docs: string;
  path?: string;
}) {
  const shownPath = path && path.length > 48 ? `${path.slice(0, 47)}…` : path;

  return (
    <section className="relative isolate overflow-hidden px-6 pt-24 pb-10">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[42rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.03]"
      >
        <path fill="currentColor" fillRule="evenodd" d={MARK_PATH} />
      </svg>

      <div className="mark-on mx-auto max-w-2xl text-center motion-safe:animate-fade-up">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {t.kicker}
        </p>
        <p
          aria-hidden="true"
          data-text="404"
          className="glitch mt-8 font-display text-[7rem] leading-none font-bold tracking-tight text-fg sm:text-[11rem]"
        >
          404
        </p>
        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="mark">{t.title}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted text-pretty">{t.body}</p>

        <div className="mx-auto mt-10 max-w-md overflow-hidden rounded-xl border border-line-strong bg-surface text-left shadow-2xl shadow-black/50">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-white/10" aria-hidden="true" />
            <span className="size-2.5 rounded-full bg-white/10" aria-hidden="true" />
            <span className="size-2.5 rounded-full bg-white/10" aria-hidden="true" />
            <span className="ml-2 font-mono text-[11px] text-subtle">vault</span>
          </div>
          <div className="space-y-1.5 p-4 font-mono text-[13px] leading-6">
            <p className="truncate">
              <span className="text-subtle">$ </span>
              <span className="text-fg">shield.unmask(</span>
              <span className="text-sky">&quot;{shownPath ?? "/…"}&quot;</span>
              <span className="text-fg">)</span>
            </p>
            <p>
              <span className="text-subtle">→ </span>
              <span className="rounded border border-sky/25 bg-brand/15 px-1.5 text-sky">
                {t.placeholder}
              </span>
            </p>
            <p className="text-alert-soft">
              ✕ {t.restored}
              <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-fg/70 motion-safe:animate-blink" />
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href={home} className="btn btn-primary">
            {t.home}
          </Link>
          <Link href={docs} className="btn btn-secondary">
            {t.docs}
          </Link>
        </div>
      </div>
    </section>
  );
}
