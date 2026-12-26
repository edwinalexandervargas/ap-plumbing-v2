import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import Stars from "./Stars";
import { business } from "../lib/business";

export default function Hero({ average, count, source = "site" }) {
  return (
    <section id="hero" className="hero-mesh pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-24 lg:pb-20">
      <div className="site-container max-w-5xl space-y-6 text-center sm:space-y-8 2xl:max-w-6xl">
        <div className="space-y-4">
          <h1 className="font-display text-4xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl 2xl:text-7xl">
            Your Local Plumber in the <br className="hidden sm:inline" />
            San Gabriel Valley
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-xl">
            {business.owner} fixes leaks, clogged drains, water heaters and gas lines.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={business.phoneHref}
            className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-brand-600 px-8 py-4 text-lg font-extrabold text-white transition-colors hover:bg-brand-500 sm:w-auto"
          >
            <FontAwesomeIcon icon={faPhone} />
            Call {business.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-xl bg-accent-500 px-8 py-4 text-lg font-extrabold text-ink transition-colors hover:bg-accent-600 sm:w-auto"
          >
            Get a Free Quote
          </a>
        </div>

        <div className="space-y-3">
          {count > 0 && (
            <a
              href="#reviews"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <Stars rating={Math.round(average)} className="text-sm" />
              {average} from {count} {source === "google" ? "Google" : "customer"} review{count === 1 ? "" : "s"}
            </a>
          )}
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-1 text-sm font-bold text-white">
            {business.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
            <li>CA Lic. No. {business.license}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
