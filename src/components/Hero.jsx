import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhoneFlip, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Stars from "./Stars";
import { business } from "../lib/business";

const checkTones = [
  "bg-emerald-500/20 border-emerald-500/40 text-emerald-400",
  "bg-accent-500/20 border-accent-500/40 text-accent-400",
  "bg-brand-500/20 border-brand-500/40 text-brand-400",
];

export default function Hero({ average, count, source = "site" }) {
  return (
    <section
      id="hero"
      className="hero-mesh relative overflow-hidden border-b border-white/[0.08] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-20 lg:pb-24"
    >
      <div className="site-container relative z-10 max-w-5xl space-y-5 text-center sm:space-y-7 2xl:max-w-6xl">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-card px-3.5 py-1.5 text-xs font-semibold text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          {/* short version on phones so the pill stays on one line */}
          <span className="sm:hidden">Serving {business.serviceAreaShort}</span>
          <span className="hidden sm:inline">Serving {business.serviceArea}</span>
          <span className="text-slate-600">•</span>
          <span className="font-bold text-brand-400">
            <span className="hidden sm:inline">CA </span>Lic. No. {business.license}
          </span>
        </div>

        <h1 className="font-display text-4xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl 2xl:text-7xl">
          Your Local Plumber in the <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-brand-400 via-sky-300 to-teal-300 bg-clip-text text-transparent">
            San Gabriel Valley
          </span>
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl">
          Honest, prompt work straight from owner-operator{" "}
          <strong className="font-bold text-white">{business.owner}</strong>.
          From emergency leaks and drain clearing to water heaters and gas lines
          — done right at fair rates.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 pt-1 sm:flex-row">
          <a
            href={business.phoneHref}
            className="inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-brand-400/30 bg-brand-600 px-8 py-4 text-lg font-extrabold text-white shadow-xl shadow-brand-600/35 transition-all hover:-translate-y-0.5 hover:bg-brand-500 sm:w-auto"
          >
            <FontAwesomeIcon icon={faPhoneFlip} className="text-accent-400" />
            Call Now: {business.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-accent-400/40 bg-accent-500 px-7 py-4 text-lg font-extrabold text-ink shadow-lg shadow-accent-500/30 transition-all hover:-translate-y-0.5 hover:bg-accent-600 sm:w-auto"
          >
            Get a Free Quote <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>

        {count > 0 && (
          <a
            href="#reviews"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
          >
            <Stars rating={Math.round(average)} className="text-sm" />
            {average} from {count} {source === "google" ? "Google" : "customer"} review{count === 1 ? "" : "s"}
          </a>
        )}

        {/* Trust chips: 3 even tiles on phones, one row of pills from sm up */}
        <ul className="grid grid-cols-3 gap-2 border-t border-white/10 pt-6 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
          {business.badges.map((b, i) => (
            <li
              key={b}
              className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-card/90 px-1 py-2.5 text-center text-[11px] leading-tight sm:flex-row sm:gap-2 sm:rounded-full sm:py-1.5 sm:pr-3.5 sm:pl-1.5 sm:text-left sm:text-sm"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${checkTones[i]}`}
              >
                ✓
              </span>
              <span className="font-semibold text-white">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
