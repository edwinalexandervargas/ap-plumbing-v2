import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserShield,
  faArrowDown,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import angel from "../assets/angel.webp";
import angel400 from "../assets/angel-400.webp";
import { business, aboutParagraphs } from "../lib/business";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.08] bg-surface py-14 sm:py-20"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-white/10 bg-card shadow-2xl 2xl:max-w-lg">
              <img
                src={angel}
                srcSet={`${angel400} 400w, ${angel} 560w`}
                sizes="(min-width: 1024px) 480px, 92vw"
                alt={`${business.owner} on the job`}
                width="560"
                height="750"
                loading="lazy"
                decoding="async"
                className="h-[340px] w-full object-cover object-top sm:h-[420px]"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-night/95 via-transparent to-transparent p-6 text-white">
                <p className="text-xs font-bold tracking-wider text-accent-400 uppercase">
                  Direct Accountability
                </p>
                <p className="font-display text-2xl font-bold">
                  When you call {business.name}, you get Angel.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7 lg:max-w-2xl 2xl:max-w-3xl">
            <div className="mx-auto flex w-fit items-center gap-2 rounded-lg border border-brand-500/30 bg-brand-900/60 px-3 py-1 text-sm font-bold tracking-wider text-brand-400 uppercase lg:mx-0">
              <FontAwesomeIcon icon={faUserShield} /> Meet the Owner
            </div>
            <h2 className="text-center font-display text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-left">
              "Plumbing since 18. Built on honest, reliable, and affordable
              service."
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {aboutParagraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#services"
                className="hidden items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3.5 sm:inline-flex font-bold text-white transition-colors hover:bg-slate-700"
              >
                View Services{" "}
                <FontAwesomeIcon icon={faArrowDown} className="text-xs" />
              </a>
              <a
                href={business.phoneHref}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-500/40 bg-brand-900/30 px-4 py-3.5 sm:w-auto font-bold text-brand-400 transition-colors hover:bg-brand-900/50 hover:text-brand-300"
              >
                <FontAwesomeIcon icon={faPhone} /> Call Angel:{" "}
                {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
