import { useState } from "react";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.webp";
import AdminModal from "./AdminModal";
import { business, navLinks } from "../lib/business";

function ColumnTitle({ children }) {
  return (
    <h4 className="mb-4 text-xs font-bold tracking-wider text-white uppercase">
      {children}
    </h4>
  );
}

export default function Footer({ auth }) {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <footer className="border-t border-white/[0.08] bg-ink text-sm text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-12 lg:gap-8">
          {/* Brand + contact */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center justify-center gap-3 sm:justify-start">
              <img
                src={logo}
                alt={business.name}
                width="138"
                height="96"
                loading="lazy"
                className="h-12 w-auto rounded-lg bg-white p-1"
              />
              <span className="font-display text-lg leading-tight font-extrabold tracking-tight text-white uppercase">
                {business.name}
              </span>
            </div>
            <p className="mx-auto max-w-xs leading-relaxed sm:mx-0">
              Licensed, owner-operated plumbing from {business.owner}, serving{" "}
              {business.serviceArea}.
            </p>
            <div className="space-y-2">
              <a
                href={business.phoneHref}
                className="flex items-center justify-center gap-2 font-bold text-white transition-colors hover:text-accent-400 sm:justify-start"
              >
                <FontAwesomeIcon icon={faPhone} className="text-accent-500" />
                {business.phoneDisplay}
              </a>
              <a
                href={`mailto:${business.email}`}
                className="flex items-center justify-center gap-2 transition-colors hover:text-white sm:justify-start"
              >
                <FontAwesomeIcon icon={faEnvelope} className="text-brand-400" />
                {business.email}
              </a>
            </div>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${business.name} on Instagram`}
              className="inline-flex size-8 items-center justify-center rounded-[8px] bg-[linear-gradient(45deg,#feda75_0%,#fa7e1e_25%,#d62976_55%,#962fbf_78%,#4f5bd5_100%)] text-base text-white transition-transform hover:scale-105"
            >
              <FontAwesomeIcon icon={faInstagram} aria-hidden="true" />
            </a>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <ColumnTitle>Quick Links</ColumnTitle>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="font-semibold text-accent-400 transition-colors hover:text-accent-300"
                >
                  Free Quote
                </a>
              </li>
            </ul>
          </nav>

          {/* Service area */}
          <div className="lg:col-span-3">
            <ColumnTitle>Service Area</ColumnTitle>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {business.cities.map((city) => (
                <li key={city}>{city}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              and surrounding {business.serviceAreaShort} communities
            </p>
          </div>

          {/* Credentials */}
          <div className="lg:col-span-3">
            <ColumnTitle>Credentials</ColumnTitle>
            <div className="space-y-3 text-xs">
              <div className="rounded-xl border border-white/[0.08] bg-[#111822] p-3">
                <span className="block font-bold text-slate-200">
                  CA Lic. No. {business.license}
                </span>
                <span>Licensed &amp; Insured</span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#111822] p-3">
                <span className="block font-bold text-emerald-400">
                  24/7 Response
                </span>
                <span>Emergency service available</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:flex-row sm:gap-4">
          <p>
            © {new Date().getFullYear()} {business.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            {/* subtle admin link, same as the old site */}
            {auth.isAdmin ? (
              <button
                onClick={auth.logout}
                className="transition-colors hover:text-white"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="transition-colors hover:text-white"
              >
                Admin
              </button>
            )}
          </div>
        </div>
      </div>

      {showLogin && (
        <AdminModal
          onClose={() => setShowLogin(false)}
          login={auth.login}
          resetPassword={auth.resetPassword}
        />
      )}
    </footer>
  );
}
