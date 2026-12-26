import { useState } from "react";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logo from "../assets/logo.webp";
import AdminModal from "./AdminModal";
import { business } from "../lib/business";

function ColumnTitle({ children }) {
  return (
    <h4 className="mb-2 text-sm font-bold text-white">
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
              <span className="font-display text-lg leading-tight font-extrabold tracking-tight text-white">
                {business.name}
              </span>
            </div>
            <div className="space-y-1">
              <a
                href={business.phoneHref}
                className="flex items-center justify-center gap-2 py-1.5 font-bold text-white transition-colors hover:text-accent-400 sm:justify-start"
              >
                {business.phoneDisplay}
              </a>
              <a
                href={`mailto:${business.email}`}
                className="flex items-center justify-center gap-2 py-1.5 transition-colors hover:text-white sm:justify-start"
              >
                {business.email}
              </a>
            </div>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${business.name} on Instagram`}
              className="inline-flex size-8 items-center justify-center text-2xl text-slate-300 transition-colors hover:text-white"
            >
              <FontAwesomeIcon icon={faInstagram} aria-hidden="true" />
            </a>
          </div>

          {/* Service area (one flowing line of cities) + payment methods */}
          <div className="sm:justify-self-end">
            <ColumnTitle>Service Area</ColumnTitle>
            <p className="mx-auto max-w-sm leading-relaxed sm:mx-0">
              {business.cities.join(", ")} and surrounding{" "}
              {business.serviceAreaShort} communities.
            </p>
            <div className="mt-8">
              <ColumnTitle>Payment Methods</ColumnTitle>
              <ul className="flex flex-wrap justify-center gap-x-6 sm:justify-start">
                {business.payments.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-slate-400 sm:flex-row sm:gap-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1">
            <p>© {new Date().getFullYear()} {business.name}</p>
            <p className="whitespace-nowrap">CA Lic. No. {business.license}</p>
          </div>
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
