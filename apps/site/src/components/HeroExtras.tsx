import { ar } from "privyl/ar";
import { br } from "privyl/br";
import { cl } from "privyl/cl";
import { global } from "privyl/global";
import { mx } from "privyl/mx";
import { pt } from "privyl/pt";
import { us } from "privyl/us";
import {
  siClaude,
  siDeepseek,
  siGithubcopilot,
  siGooglegemini,
  siHuggingface,
  siMeta,
  siMistralai,
  siOllama,
  siPerplexity,
  siQwen,
} from "simple-icons";
import type { Dictionary } from "@/i18n/dictionaries";
import { benchmark } from "@/lib/benchmark";
import { BrandSvg, siOpenai, type BrandIcon } from "./brands";
import { CountUp } from "./CountUp";
import { LogoMark } from "./Logo";

/* ---------- Real AI models, sliding sideways ---------- */

const MODELS: { name: string; icon: BrandIcon }[] = [
  { name: "Claude", icon: siClaude },
  { name: "ChatGPT", icon: siOpenai },
  { name: "Gemini", icon: siGooglegemini },
  { name: "Llama", icon: siMeta },
  { name: "Mistral", icon: siMistralai },
  { name: "DeepSeek", icon: siDeepseek },
  { name: "Qwen", icon: siQwen },
  { name: "Perplexity", icon: siPerplexity },
  { name: "Copilot", icon: siGithubcopilot },
  { name: "Hugging Face", icon: siHuggingface },
  { name: "Ollama", icon: siOllama },
];

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {MODELS.map((m) => (
        <li
          key={m.name}
          className="flex items-center gap-2.5 font-display text-lg font-semibold whitespace-nowrap text-muted transition-colors hover:text-fg"
        >
          <BrandSvg icon={m.icon} className="size-5" />
          {m.name}
          <LogoMark className="ml-10 size-3 opacity-40" />
        </li>
      ))}
    </ul>
  );
}

export function ModelMarquee({ label }: { label: string }) {
  return (
    <div className="mx-auto mt-24 max-w-6xl px-6">
      <p className="mb-6 text-center font-mono text-[11px] tracking-[0.2em] text-subtle uppercase">
        {label}
      </p>
      <div className="marquee">
        <MarqueeRow />
        {/* Second copy makes the loop seamless; screen readers skip it. */}
        <MarqueeRow hidden />
      </div>
    </div>
  );
}

/* ---------- Orbit: data types circling the vault ---------- */

const CHIPS: [ring: 1 | 2, at: 0 | 90 | 180 | 270, label: string, exposed: boolean][] = [
  [1, 0, "[CPF_1]", false],
  [1, 180, "[EMAIL_1]", false],
  [2, 90, "4111 •••• 1111", true],
  [2, 270, "[PIX_1]", false],
  [2, 0, "[PHONE_1]", false],
  [2, 180, "sk-•••• ", true],
];

/** Decorative rings behind the hero window. Hidden from screen readers. */
export function HeroOrbit() {
  return (
    <div
      aria-hidden="true"
      className="orbit pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden w-[min(115%,980px)] -translate-x-1/2 -translate-y-1/2 sm:block"
    >
      {([1, 2, 3] as const).map((ring) => (
        <div key={ring} className={`orbit-ring orbit-ring-${ring} ${ring === 2 ? "rev" : ""}`}>
          {CHIPS.filter(([r]) => r === ring).map(([, at, label, exposed]) => (
            <div key={label} className={`orbit-chip orbit-at-${at}`}>
              <span
                className={`rounded-md border px-2 py-1 font-mono text-[11px] whitespace-nowrap backdrop-blur ${
                  exposed
                    ? "border-alert/30 bg-alert/10 text-alert-soft"
                    : "border-sky/25 bg-brand/15 text-sky"
                }`}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ---------- Numbers under the hero ---------- */

const countries = [br, pt, ar, us, mx, cl];
const allDetectors = [...global, ...countries.flat()];

export function HeroStats({ t }: { t: Dictionary["stats"] }) {
  const stats = [
    { value: allDetectors.length, decimals: 0, suffix: "", label: t.detectors },
    { value: countries.length, decimals: 0, suffix: "", label: t.countries },
    { value: benchmark.overall.f1 * 100, decimals: 1, suffix: "%", label: t.f1 },
    { value: 0, decimals: 0, suffix: "", label: t.network },
  ];
  return (
    <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse bg-bg px-5 py-5 text-left">
          <dt className="mt-1 text-xs text-muted">{s.label}</dt>
          <dd className="font-display text-3xl font-bold text-fg">
            <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
