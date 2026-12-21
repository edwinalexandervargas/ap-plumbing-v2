import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faPhoneVolume,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.webp";
import { business, navLinks } from "../lib/business";

export default function Header({ average }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  // While the mobile menu is open: a tap/click outside the header closes it,
  // and Escape closes it and puts keyboard focus back on the menu button.
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Mobile menu links: close the menu first, then scroll once it has finished collapsing.
  // Scrolling while the header is still shrinking lands in the wrong spot, and iPhone
  // Safari can cancel the scroll entirely.
  const goTo = (e, href) => {
    e.preventDefault();
    close();
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ block: "start" });
      history.replaceState(null, "", href);
    }, 300); // matches the 280ms menu close animation
  };

  return (
    <header ref={headerRef} className="glass-nav sticky top-0 z-40 border-b border-white/[0.08]">
      <div className="site-container">
        <div className="flex h-20 items-center justify-between gap-3 xl:gap-5">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt={`${business.name} logo`}
              width="138"
              height="96"
              className="h-11 w-auto rounded-lg sm:h-12 bg-white p-1"
            />
            <div className="hidden flex-col sm:flex">
              <span className="font-display text-xl leading-none font-extrabold tracking-tight text-brand-400 sm:text-2xl">
                AP <span className="text-white">PLUMBING & ROOTER</span>
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 xl:flex xl:gap-7">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="flex items-center gap-1.5 py-1 transition-colors hover:text-brand-400"
              >
                {l.label}
                {l.href === "#reviews" && average && (
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                    {average} ★
                  </span>
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Phones: compact "Call" button (the hero shows the full number right below).
                sm and up: label + full number. */}
            <a
              href={business.phoneHref}
              aria-label={`Call ${business.owner} at ${business.phoneDisplay}`}
              className="group inline-flex items-center gap-2 rounded-xl border border-brand-400/30 bg-brand-600 h-11 px-4 text-sm font-bold text-white shadow-md shadow-brand-600/20 transition-all hover:bg-brand-500 active:scale-95 sm:h-auto sm:py-2.5 sm:shadow-lg sm:shadow-brand-600/30 xl:px-3.5"
            >
              <span aria-hidden="true" className="text-sm text-accent-400 sm:hidden">
                <FontAwesomeIcon icon={faPhoneVolume} />
              </span>
              <span className="hidden h-7 w-7 items-center justify-center rounded-lg bg-white/20 text-accent-400 transition-transform group-hover:rotate-12 sm:flex">
                <FontAwesomeIcon icon={faPhoneVolume} className="text-sm" />
              </span>
              <span className="leading-none sm:hidden">Call</span>
              <span className="hidden text-left leading-none sm:block">
                <span className="block text-[10px] font-bold text-sky-200 uppercase">
                  Call Angel Direct
                </span>
                <span className="text-sm font-extrabold tracking-tight">
                  {business.phoneDisplay}
                </span>
              </span>
            </a>
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-xl border border-accent-400/30 bg-accent-500 px-4 py-2.5 text-sm font-bold text-ink shadow-lg shadow-accent-500/30 transition-all hover:bg-accent-600 active:scale-95 xl:inline-flex xl:px-3.5 xl:py-2.5"
            >
              Free Quote{" "}
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </a>
            <button
              ref={toggleRef}
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:bg-slate-800/80 hover:text-brand-400 xl:hidden"
            >
              <FontAwesomeIcon
                icon={open ? faXmark : faBars}
                className="text-xl"
                fixedWidth
              />
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!open}
        inert={!open}
        className={`mobile-menu-panel bg-surface/95 backdrop-blur-xl xl:hidden ${open ? "is-open" : ""}`}
      >
        <div className="mobile-menu-content space-y-3">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => goTo(e, l.href)}
              className="block py-1.5 font-semibold text-slate-200 hover:text-brand-400"
            >
              {l.label}
              {l.href === "#reviews" && average && (
                <span className="ml-2 rounded-full border border-amber-500/30 bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                  {average} ★
                </span>
              )}
            </a>
          ))}
          <div className="flex gap-2 border-t border-slate-800 pt-2">
            <a
              href={business.phoneHref}
              className="flex-1 rounded-xl border border-brand-400/30 bg-brand-600 py-2.5 text-center text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-all hover:-translate-y-0.5 hover:bg-brand-500"
            >
              Call Now
            </a>
            <a
              href="#contact"
              onClick={(e) => goTo(e, "#contact")}
              className="flex-1 rounded-xl border border-accent-400/40 bg-accent-500 py-2.5 text-center text-sm font-bold text-ink shadow-lg shadow-accent-500/30 transition-all hover:-translate-y-0.5 hover:bg-accent-600"
            >
              Get Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
