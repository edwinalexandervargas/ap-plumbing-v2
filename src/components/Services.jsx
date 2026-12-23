import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWrench, faChevronRight, faPhone, faXmark } from "@fortawesome/free-solid-svg-icons";
import { business, services } from "../lib/business";
import { serviceMedia } from "../lib/serviceMedia";
import ServiceMedia from "./ServiceMedia";

const tones = {
  brand: "bg-brand-900/60 border-brand-500/30 text-brand-400 group-hover:bg-brand-600",
  amber: "bg-amber-500/15 border-amber-500/30 text-amber-400 group-hover:bg-amber-600",
  red: "bg-red-500/15 border-red-500/30 text-red-400 group-hover:bg-red-600",
};

function IconTile({ service, size = "h-14 w-14 text-2xl" }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-2xl border transition-colors group-hover:text-white ${size} ${tones[service.tone]}`}>
      <FontAwesomeIcon icon={service.icon} />
    </div>
  );
}

// true on screens 768px and wider (Tailwind's md); false while prerendering
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}

const panelId = (service) =>
  `service-${service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

// Phones only: the details that open under a service row (accordion)
function MobileDetails({ service, open, onQuote }) {
  // Photos load the first time a row opens, then stay so closing still animates
  const [opened, setOpened] = useState(open);
  if (open && !opened) setOpened(true);

  return (
    <div
      id={panelId(service)}
      inert={!open}
      className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
    >
      <div className="overflow-hidden">
        <div className="space-y-4 border-t border-white/[0.06] px-4 pt-3 pb-4">
          <p className="text-sm leading-relaxed text-slate-300">{service.description}</p>
          {opened && <ServiceMedia title={service.title} active={open} />}
          <div className="flex gap-2">
            <a
              href={business.phoneHref}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-brand-400/30 bg-brand-600 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-colors hover:bg-brand-500"
            >
              <FontAwesomeIcon icon={faPhone} /> Call Angel
            </a>
            <a
              href="#contact"
              onClick={onQuote}
              className="flex-1 rounded-xl border border-white/10 bg-slate-800 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-slate-700"
            >
              Free Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Chevron({ open }) {
  return (
    <span
      aria-hidden="true"
      className={`shrink-0 text-sm text-slate-500 transition-transform duration-300 md:hidden ${open ? "rotate-90 text-brand-400" : ""}`}
    >
      <FontAwesomeIcon icon={faChevronRight} />
    </span>
  );
}

export default function Services() {
  const [selected, setSelected] = useState(null); // desktop: details popup
  const [openTitle, setOpenTitle] = useState(null); // phones: which row is expanded
  const isDesktop = useIsDesktop();

  // Desktop opens the popup; phones expand the row in place (only one open at a time)
  const choose = (s, card) => {
    if (isDesktop) return setSelected(s);
    setOpenTitle((t) => (t === s.title ? null : s.title));
    // Closing a taller row above can push this one off the top, so bring it back once they've settled
    setTimeout(() => {
      if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 350);
  };
  const rowProps = (s) =>
    isDesktop
      ? {}
      : { "aria-expanded": openTitle === s.title, "aria-controls": panelId(s) };
  const regular = services.filter((s) => !s.featured);
  const featured = services.find((s) => s.featured);
  const selectedHasMedia = Boolean(selected && serviceMedia[selected.title]);

  return (
    <section id="services" className="border-b border-white/[0.08] bg-night py-14 sm:py-20">
      <div className="site-container">
        <div className="mx-auto mb-8 max-w-3xl space-y-3 text-center md:mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-900/60 px-3 py-1 text-xs font-bold tracking-widest text-brand-400 uppercase">
            <FontAwesomeIcon icon={faWrench} /> What We Do
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Our Plumbing Services</h2>
          <p className="text-base text-slate-400 sm:text-lg">Tap any service for details, or call for a quick estimate.</p>
        </div>

        {/* Phones: compact rows that expand in place. md+: full cards that open a details popup. */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3 2xl:grid-cols-4">
          {regular.map((s) => (
            <div
              key={s.title}
              className="service-card group flex scroll-mt-24 flex-col rounded-2xl border border-white/[0.08] bg-card shadow-lg"
            >
              <button
                type="button"
                onClick={(e) => choose(s, e.currentTarget.parentElement)}
                {...rowProps(s)}
                className="flex w-full items-center gap-4 p-4 text-left md:h-full md:flex-col md:items-stretch md:justify-between md:gap-0 md:p-7"
              >
                <div className="md:mb-6">
                  <IconTile service={s} size="h-11 w-11 text-lg md:h-14 md:w-14 md:text-2xl" />
                </div>
                <div className="min-w-0 flex-1 md:flex md:flex-col md:justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-white transition-colors group-hover:text-brand-400 md:mb-2 md:text-xl">
                      {s.title}
                    </h3>
                    <p className="text-xs font-semibold text-brand-400 md:hidden">{s.tag}</p>
                    <p className="mb-4 hidden text-sm leading-relaxed text-slate-400 md:block">{s.description}</p>
                  </div>
                  <div className="hidden w-full items-center justify-between border-t border-white/[0.06] pt-4 text-xs font-semibold text-brand-400 md:flex">
                    <span>{s.tag}</span>
                    <span className="underline group-hover:no-underline">Details →</span>
                  </div>
                </div>
                <Chevron open={openTitle === s.title} />
              </button>
              <MobileDetails service={s} open={openTitle === s.title} onQuote={() => setOpenTitle(null)} />
            </div>
          ))}

          {featured && (
            <div className="service-card group flex scroll-mt-24 flex-col rounded-2xl border border-white/[0.08] bg-card shadow-lg md:col-span-2 lg:col-span-3 2xl:col-span-2">
              <button
                type="button"
                onClick={(e) => choose(featured, e.currentTarget.parentElement)}
                {...rowProps(featured)}
                className="flex w-full items-center gap-4 p-4 text-left md:h-full md:gap-5 md:p-7"
              >
                <IconTile service={featured} size="h-11 w-11 text-lg md:h-14 md:w-14 md:text-2xl" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-white transition-colors group-hover:text-brand-400 md:text-xl">{featured.title}</h3>
                    <span className="rounded-full border border-red-500/30 bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-300 uppercase">{featured.tag}</span>
                  </div>
                  <p className="mt-1 hidden max-w-2xl text-sm leading-relaxed text-slate-400 md:block">{featured.description}</p>
                </div>
                <Chevron open={openTitle === featured.title} />
                <span className="hidden shrink-0 text-xs font-bold text-brand-400 underline group-hover:no-underline md:inline">Details →</span>
              </button>
              <MobileDetails service={featured} open={openTitle === featured.title} onQuote={() => setOpenTitle(null)} />
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-card p-6 text-center shadow-lg sm:flex-row sm:p-8 sm:text-left">
          <div>
            <h4 className="font-display text-lg font-bold text-white">Don't see your plumbing problem listed?</h4>
            <p className="text-sm text-slate-400">Give Angel a quick call — he can usually point you in the right direction over the phone.</p>
          </div>
          <a href={business.phoneHref} className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-brand-400/30 bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-colors hover:bg-brand-500">
            <FontAwesomeIcon icon={faPhone} /> {business.phoneDisplay}
          </a>
        </div>
      </div>

      {selected && (
        <div onClick={() => setSelected(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={selected.title} className={`relative max-h-full w-full overflow-y-auto rounded-3xl border border-white/10 bg-card p-7 text-slate-200 shadow-2xl sm:p-8 ${selectedHasMedia ? "max-w-4xl" : "max-w-lg"}`}>
            <button onClick={() => setSelected(null)} aria-label="Close details" className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-slate-400 hover:text-white">
              <FontAwesomeIcon icon={faXmark} />
            </button>
            <div className={selectedHasMedia ? "grid grid-cols-2 items-center gap-8" : ""}>
              {selectedHasMedia && <ServiceMedia key={selected.title} title={selected.title} />}
              <div>
                <div className="mb-5"><IconTile service={selected} size="h-16 w-16 text-3xl" /></div>
                <h3 className="mb-2 font-display text-2xl font-extrabold text-white">{selected.title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-slate-300">{selected.description}</p>
                <div className={`flex flex-col gap-3 ${selectedHasMedia ? "lg:flex-row" : "sm:flex-row"}`}>
                  <a href={business.phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-brand-400/30 bg-brand-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-500">
                    <FontAwesomeIcon icon={faPhone} /> Call for Service
                  </a>
                  <a href="#contact" onClick={() => setSelected(null)} className="flex-1 rounded-xl border border-white/10 bg-slate-800 px-4 py-3.5 text-center text-sm font-bold text-white hover:bg-slate-700">
                    Request Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
