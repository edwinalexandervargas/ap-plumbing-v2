import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight, faPhone, faXmark } from "@fortawesome/free-solid-svg-icons";
import { business, services } from "../lib/business";
import { serviceMedia } from "../lib/serviceMedia";
import ServiceMedia from "./ServiceMedia";

const tones = {
  brand: "bg-brand-900/60 text-brand-400",
  amber: "bg-amber-500/15 text-amber-400",
  red: "bg-red-500/15 text-red-400",
};

function IconTile({ service, size = "h-11 w-11 text-lg md:h-14 md:w-14 md:text-2xl" }) {
  return (
    <div aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-2xl ${size} ${tones[service.tone]}`}>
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
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-500"
            >
              <FontAwesomeIcon icon={faPhone} /> Call Angel
            </a>
            <a
              href="#contact"
              onClick={onQuote}
              className="flex-1 rounded-xl border border-white/10 bg-slate-800 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-slate-700"
            >
              Get a Free Quote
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
      className={`shrink-0 text-sm text-slate-500 transition-transform duration-300 group-hover:text-brand-400 ${open ? "rotate-90 text-brand-400" : ""}`}
    >
      <FontAwesomeIcon icon={faChevronRight} />
    </span>
  );
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The popup trimmed to its card's size and place. Nothing is scaled, so text and photos never stretch.
function atCard(popup, card) {
  const from = card.getBoundingClientRect();
  const screen = popup.parentElement.getBoundingClientRect();
  // A card wider than the popup lines up on the left, so the icon stays over the icon
  const x = from.left + Math.min(from.width, popup.offsetWidth) / 2 - (screen.left + screen.width / 2);
  const y = from.top + from.height / 2 - (screen.top + screen.height / 2);
  const trimX = Math.max(0, (popup.offsetWidth - from.width) / 2);
  const trimY = Math.max(0, (popup.offsetHeight - from.height) / 2);
  return { transform: `translate(${x}px, ${y}px)`, clipPath: `inset(${trimY}px ${trimX}px round 1rem)` };
}

// Loads a service's first picture on hover, so it's ready when the popup opens
function preload(service) {
  const item = serviceMedia[service.title]?.[0];
  if (!item) return;
  const img = new Image();
  if (item.small) {
    img.sizes = "400px";
    img.srcset = `${item.small} 600w, ${item.src} 900w`;
  }
  img.src = item.poster ?? item.src;
}

// Desktop only: the details popup. The clicked card expands into it, and it folds back into the card.
function DetailsPopup({ service, card, onClose }) {
  const backdrop = useRef(null);
  const popup = useRef(null);
  const content = useRef(null);
  const closing = useRef(false);
  const hasMedia = Boolean(serviceMedia[service.title]);

  useLayoutEffect(() => {
    if (!popup.current.animate) return; // jsdom (tests) has no animations
    const fadeIn = [{ opacity: 0 }, { opacity: 1 }];
    const running = [
      backdrop.current.animate(fadeIn, { duration: 320, easing: "ease-out" }),
      popup.current.animate(fadeIn, { duration: calm() ? 200 : 90, easing: "ease-out" }),
    ];
    if (!calm()) {
      running.push(
        popup.current.animate(
          [atCard(popup.current, card), { transform: "translate(0px, 0px)", clipPath: "inset(0px 0px round 1.5rem)" }],
          { duration: 460, easing: "cubic-bezier(0.35, 0.1, 0.1, 1)" },
        ),
        content.current.animate(fadeIn, { duration: 260, delay: 100, easing: "ease-out", fill: "backwards" }),
      );
    }
    return () => running.forEach((a) => a.cancel());
  }, [card]);

  // Animates from wherever the popup is now, so closing halfway through opening doesn't jump.
  // toCard: false just fades, for the quote link, because the page scrolls away from the card.
  const close = (toCard = true) => {
    if (closing.current) return;
    if (!popup.current.animate) return onClose();
    closing.current = true;
    const fold = toCard && !calm();
    const timing = { duration: fold ? 300 : 200, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" };
    backdrop.current.animate({ opacity: 0 }, timing);
    if (fold) {
      content.current.animate({ opacity: 0 }, { duration: 200, easing: "ease-in-out", fill: "forwards" });
      popup.current.animate(atCard(popup.current, card), timing);
    }
    // Folding: stays solid until it reaches the card, then clears to show the card's own text
    popup.current.animate({ opacity: 0 }, fold ? { duration: 110, delay: 210, fill: "forwards" } : timing).onfinish = onClose;
  };

  return (
    <div onClick={() => close()} className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div ref={backdrop} className="absolute inset-0 bg-black/85" />
      <div ref={popup} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={service.title} className={`relative max-h-full w-full overflow-y-auto rounded-3xl will-change-transform border border-white/10 bg-card p-7 text-slate-200 sm:p-8 ${hasMedia ? "max-w-4xl" : "max-w-lg"}`}>
        <div ref={content}>
          <button onClick={() => close()} aria-label="Close details" className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-slate-400 hover:text-white">
            <FontAwesomeIcon icon={faXmark} />
          </button>
          <div className={hasMedia ? "grid grid-cols-2 items-center gap-8" : ""}>
            {hasMedia && <ServiceMedia title={service.title} popup />}
            <div>
              <div className="mb-5"><IconTile service={service} size="h-16 w-16 text-3xl" /></div>
              <h3 className="mb-2 pr-12 font-display text-2xl font-extrabold text-white">{service.title}</h3>
              <p className="mb-6 text-sm leading-relaxed text-slate-300">{service.description}</p>
              <div className={`flex flex-col gap-3 ${hasMedia ? "lg:flex-row" : "sm:flex-row"}`}>
                <a href={business.phoneHref} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3.5 text-sm font-bold text-white hover:bg-brand-500">
                  <FontAwesomeIcon icon={faPhone} /> Call Angel
                </a>
                <a href="#contact" onClick={() => close(false)} className="flex-1 rounded-xl border border-white/10 bg-slate-800 px-4 py-3.5 text-center text-sm font-bold text-white hover:bg-slate-700">
                  Get a Free Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [selected, setSelected] = useState(null); // desktop: { service, card } shown in the popup
  const [openTitle, setOpenTitle] = useState(null); // phones: which row is expanded
  const isDesktop = useIsDesktop();

  // Desktop opens the popup; phones expand the row in place (only one open at a time)
  const choose = (s, card) => {
    if (isDesktop) return setSelected({ service: s, card });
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

  return (
    <section id="services" className="bg-night py-14 sm:py-20">
      <div className="site-container">
        <h2 className="mb-8 text-center font-display text-3xl font-extrabold text-white sm:text-4xl">Plumbing services</h2>

        {/* Phones: rows that expand in place. md+: cards that open a details popup. The last one fills its row. */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 2xl:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.title}
              onPointerEnter={() => isDesktop && preload(s)}
              className={`group flex scroll-mt-24 flex-col rounded-2xl bg-card transition-colors hover:bg-raised ${
                s.featured ? "md:col-span-2 lg:col-span-3 2xl:col-span-2" : ""
              }`}
            >
              <button
                type="button"
                onClick={(e) => choose(s, e.currentTarget.parentElement)}
                {...rowProps(s)}
                className="flex w-full items-center gap-4 p-4 text-left md:h-full md:items-start md:p-6"
              >
                <IconTile service={s} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-bold text-white md:text-xl">{s.title}</h3>
                  <p className="mt-2 hidden text-sm leading-relaxed text-slate-400 md:block">{s.description}</p>
                </div>
                <Chevron open={openTitle === s.title} />
              </button>
              <MobileDetails service={s} open={openTitle === s.title} onQuote={() => setOpenTitle(null)} />
            </div>
          ))}
        </div>
      </div>

      {selected && <DetailsPopup service={selected.service} card={selected.card} onClose={() => setSelected(null)} />}
    </section>
  );
}
