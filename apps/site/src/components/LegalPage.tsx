import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isLocale, type Locale } from "@/i18n/dictionaries";
import { getLegal, LEGAL_LINKS, LEGAL_UPDATED, type LegalSlug } from "@/i18n/legal";
import { Reveal } from "./Reveal";
import { ButtonLink } from "./ui";

type Props = { params: Promise<{ lang: string }> };

/** Builds generateMetadata + the page component for one legal document. */
export function legalRoute(slug: LegalSlug) {
  async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    const doc = getLegal(lang, slug);
    return { title: doc.title, description: doc.summary };
  }

  async function Page({ params }: Props) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    return <LegalPage lang={lang} slug={slug} />;
  }

  return { generateMetadata, Page };
}

const anchor = (i: number) => `s${i + 1}`;

function LegalPage({ lang, slug }: { lang: Locale; slug: LegalSlug }) {
  const doc = getLegal(lang, slug);
  const t = getDictionary(lang).legal;
  const date = new Date(`${LEGAL_UPDATED}T12:00:00Z`).toLocaleDateString(
    lang === "pt" ? "pt-BR" : "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );

  return (
    <div className="relative isolate">
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-96"
      />

      <header className="mark-on mx-auto max-w-5xl px-6 pt-20 motion-safe:animate-fade-up">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {doc.kicker}
        </p>
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          <span className="mark">{doc.title}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
          {doc.summary}
        </p>
        <p className="mt-4 font-mono text-xs text-subtle">
          {t.updated}: <time dateTime={LEGAL_UPDATED}>{date}</time>
        </p>
      </header>

      <Reveal className="mx-auto mt-12 max-w-5xl px-6">
        <ul className="stagger grid gap-4 sm:grid-cols-3">
          {doc.highlights.map((h) => (
            <li key={h.title} className="card card-hover p-6">
              <p className="font-display text-2xl font-bold text-fg">{h.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{h.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mx-auto mt-16 grid max-w-5xl gap-12 px-6 lg:grid-cols-[220px_1fr]">
        <nav aria-label={t.onThisPage} className="hidden lg:block">
          <div className="sticky top-28">
            <p className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">
              {t.onThisPage}
            </p>
            <ol className="mt-4 space-y-2 border-l border-line text-sm">
              {doc.blocks.map((b, i) => (
                <li key={b.heading}>
                  <a
                    href={`#${anchor(i)}`}
                    className="-ml-px block border-l border-transparent pl-4 text-muted transition-colors hover:border-brand hover:text-fg"
                  >
                    {b.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="prose-legal max-w-2xl">
          {doc.blocks.map((b, i) => (
            <section key={b.heading} id={anchor(i)} className="scroll-mt-28">
              <h2>
                <span className="mr-3 font-mono text-sm text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {b.heading}
              </h2>
              {b.paragraphs?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {b.list && (
                <ul>
                  {b.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="mt-14 flex flex-wrap gap-3 border-t border-line pt-8">
            {slug === "security" ? (
              <ButtonLink href={LEGAL_LINKS.advisories} variant="primary" external>
                {t.report}
              </ButtonLink>
            ) : (
              <ButtonLink href={LEGAL_LINKS.issues} external>
                {t.question}
              </ButtonLink>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
