import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.webp";
import { business, navLinks } from "../lib/business";

export default function Header() {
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
              <span className="font-display text-xl leading-none font-extrabold tracking-tight text-white sm:text-2xl">
                {business.name}
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 xl:flex xl:gap-7">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-1 transition-colors hover:text-brand-400"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={business.phoneHref}
              aria-label={`Call ${business.owner} at ${business.phoneDisplay}`}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-brand-400/60 px-4 text-sm font-bold text-white transition-colors hover:bg-brand-600"
            >
              <FontAwesomeIcon icon={faPhone} />
              <span className="sm:hidden">Call</span>
              <span className="hidden sm:inline">{business.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              className="hidden h-11 items-center rounded-xl bg-accent-500 px-4 text-sm font-bold text-ink transition-colors hover:bg-accent-600 xl:inline-flex"
            >
              Get a Free Quote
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
            </a>
          ))}
          <div className="flex gap-2 border-t border-slate-800 pt-2">
            <a
              href={business.phoneHref}
              className="flex-1 rounded-xl bg-brand-600 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-brand-500"
            >
              Call Angel
            </a>
            <a
              href="#contact"
              onClick={(e) => goTo(e, "#contact")}
              className="flex-1 rounded-xl bg-accent-500 py-2.5 text-center text-sm font-bold text-ink transition-colors hover:bg-accent-600"
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
