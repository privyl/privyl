import { notFound } from "next/navigation";
import { CopyCommand } from "@/components/CopyCommand";
import { DropScan } from "@/components/DropScan";
import { HeroDemo } from "@/components/HeroDemo";
import { HeroOrbit, HeroStats, ModelMarquee } from "@/components/HeroExtras";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/ui";
import { ScanDemo } from "@/components/ScanDemo";
import {
  Anywhere,
  BeforeAfter,
  Coverage,
  FinalCta,
  Heading,
  heroParts,
  HowItWorks,
  Section,
  Trust,
} from "@/components/Sections";
import { getDictionary, isLocale } from "@/i18n/dictionaries";
import { loadExamples } from "@/lib/server";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const examples = loadExamples();

  return (
    <>
      {/* Hero */}
      <section className="relative isolate -mt-17 overflow-hidden pt-36 pb-8">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />

        <div className="mark-on relative z-10 mx-auto max-w-4xl px-6 text-center motion-safe:animate-fade-up">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t.hero.badge}
          </p>
          <h1 className="mt-8 text-[2.35rem] leading-[1.04] font-bold tracking-tight text-balance sm:text-6xl lg:text-[5rem]">
            {t.hero.title1}
            <br />
            <span className="mark">{t.hero.title2}</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
            {t.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink href={`/${lang}/docs`} variant="primary">
                {t.hero.getStarted}
              </ButtonLink>
              <ButtonLink href={`/${lang}/playground`} arrow={false}>
                {t.hero.tryIt}
              </ButtonLink>
            </div>
            <CopyCommand
              command="npm install privyl"
              copyLabel={t.hero.copy}
              copiedLabel={t.hero.copied}
            />
          </div>

          <HeroStats t={t.stats} />
        </div>

        {/* Product window, with protected data circling around it */}
        <div className="relative isolate mx-auto mt-24 max-w-3xl px-6">
          <HeroOrbit />
          <div className="brackets">
            <HeroDemo parts={heroParts(t.heroDemo.sample, lang)} t={t.heroDemo} />
          </div>
        </div>

        <ModelMarquee label={t.marquee} />
      </section>

      {/* Live scan demo: the centerpiece */}
      <section id="demo" className="mx-auto mt-28 max-w-5xl scroll-mt-24 px-6">
        <Reveal>
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="eyebrow mb-5">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.demo.kicker}
            </p>
            <Heading title={t.demo.title} center />
            <p className="mt-3 text-lg text-muted text-pretty">{t.demo.subtitle}</p>
          </div>
          <ScanDemo projects={examples} lang={lang} t={t.demo} />
        </Reveal>
      </section>

      <Section id="try" title={t.drop.title} subtitle={t.drop.subtitle}>
        <DropScan lang={lang} t={t.drop} />
      </Section>

      <BeforeAfter lang={lang} t={t.beforeAfter} />
      <HowItWorks lang={lang} t={t.how} />
      <Anywhere t={t.anywhere} />
      <Coverage lang={lang} t={t.coverage} />
      <Trust lang={lang} t={t.trust} />
      <FinalCta lang={lang} t={t.cta} copy={t.hero} />
    </>
  );
}
