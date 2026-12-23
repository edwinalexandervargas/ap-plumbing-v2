import { useState } from "react";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.webp";
import AdminModal from "./AdminModal";
import { business } from "../lib/business";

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
      <div className="site-container py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:text-left">
          {/* Brand + contact */}
          <div className="space-y-4">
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
            <div className="space-y-1">
              <a
                href={business.phoneHref}
                className="flex items-center justify-center gap-2 py-1.5 font-bold text-white transition-colors hover:text-accent-400 sm:justify-start"
              >
                <FontAwesomeIcon icon={faPhone} className="text-accent-500" />
                {business.phoneDisplay}
              </a>
              <a
                href={`mailto:${business.email}`}
                className="flex items-center justify-center gap-2 py-1.5 transition-colors hover:text-white sm:justify-start"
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

          {/* Service area (one flowing line of cities) + payment methods */}
          <div className="sm:justify-self-end">
            <ColumnTitle>Service Area</ColumnTitle>
            <p className="mx-auto max-w-sm leading-relaxed sm:mx-0">
              {business.cities.join(" · ")}, and surrounding{" "}
              {business.serviceAreaShort} communities.
            </p>
            <div className="mt-8">
              <ColumnTitle>Payment Methods</ColumnTitle>
              <p>{business.payments.join(" · ")}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:flex-row sm:gap-4">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {business.name}. All Rights Reserved.
            <span className="mx-2 hidden text-slate-600 sm:inline">·</span>
            <span className="mt-1 block whitespace-nowrap sm:mt-0 sm:inline">
              CA Lic. No. {business.license}
            </span>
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
                className="py-2 transition-colors hover:text-white"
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
