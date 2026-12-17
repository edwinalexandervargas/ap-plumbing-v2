import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeadset,
  faPaperPlane,
  faPhone,
  faChevronDown,
  faIdCard,
  faEnvelope,
  faLocationDot,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import { business, services } from "../lib/business";
import { useContactForm } from "../hooks/useContactForm";

const serviceOptions = [
  ...services.map(({ title }) => ({ label: title, value: title })),
  { label: "Other / Not sure", value: "Other" },
];

function InfoRow({ icon, label, children }) {
  return (
    <div className="flex items-start gap-3.5">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-raised text-sm text-brand-400">
        <FontAwesomeIcon icon={icon} />
      </div>
      <div>
        <span className="block text-xs font-medium text-slate-400">
          {label}
        </span>
        {children}
      </div>
    </div>
  );
}

export default function Contact() {
  const [serviceOpen, setServiceOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const serviceSelectRef = useRef(null);
  const {
    formRef,
    status,
    nameError,
    phoneError,
    onSubmit,
    onNameChange,
    onPhoneChange,
  } = useContactForm();

  useEffect(() => {
    if (!serviceOpen) return undefined;

    function closeOnOutsidePointer(event) {
      if (!serviceSelectRef.current?.contains(event.target)) {
        setServiceOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [serviceOpen]);

  function handleServiceKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!serviceOpen) {
        const selectedIndex = serviceOptions.findIndex(
          ({ value }) => value === selectedService,
        );
        setActiveServiceIndex(selectedIndex >= 0 ? selectedIndex : 0);
        setServiceOpen(true);
      } else {
        setActiveServiceIndex((index) => (index + 1) % serviceOptions.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!serviceOpen) {
        const selectedIndex = serviceOptions.findIndex(
          ({ value }) => value === selectedService,
        );
        setActiveServiceIndex(
          selectedIndex >= 0 ? selectedIndex : serviceOptions.length - 1,
        );
        setServiceOpen(true);
      } else {
        setActiveServiceIndex(
          (index) =>
            (index - 1 + serviceOptions.length) % serviceOptions.length,
        );
      }
    } else if (event.key === "Home" && serviceOpen) {
      event.preventDefault();
      setActiveServiceIndex(0);
    } else if (event.key === "End" && serviceOpen) {
      event.preventDefault();
      setActiveServiceIndex(serviceOptions.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (serviceOpen) {
        setSelectedService(serviceOptions[activeServiceIndex].value);
        setServiceOpen(false);
      } else {
        setServiceOpen(true);
      }
    } else if (event.key === "Escape" && serviceOpen) {
      event.preventDefault();
      setServiceOpen(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-night py-14 text-white sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0 [background-size:24px_24px] bg-[radial-gradient(#38bdf8_1px,transparent_1px)] opacity-15" />
      <div className="site-container relative z-10">
        <div className="mx-auto mb-8 max-w-3xl space-y-3 text-center sm:mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-400/25 bg-accent-500/10 px-3 py-1 text-xs font-bold tracking-widest text-accent-400 uppercase">
            <FontAwesomeIcon icon={faHeadset} /> Free Estimates
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-5xl">
            Get in Touch for a Free Quote
          </h2>
          <p className="text-base text-slate-400 sm:text-lg">
            Need an emergency repair or planning an upgrade? Contact Angel
            directly.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Quote form (EmailJS) */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-card p-5 text-slate-200 shadow-2xl sm:p-7 lg:col-span-7">
            <div>
              <div className="mb-5 text-center">
                <h3 className="font-display text-2xl font-bold text-white">
                  Request a Free Estimate
                </h3>
              </div>
              {/* Field names must match the EmailJS template: user_name, user_phone, user_email, service, message */}
              <form ref={formRef} onSubmit={onSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <label>
                    <span className="field-label">Your Name *</span>
                    <input
                      name="user_name"
                      required
                      placeholder="John Doe"
                      aria-invalid={!!nameError}
                      aria-describedby={nameError ? "name-error" : undefined}
                      onChange={onNameChange}
                      className="field"
                    />
                    {nameError && (
                      <span
                        id="name-error"
                        className="mt-1.5 block text-xs font-medium text-red-400"
                      >
                        {nameError}
                      </span>
                    )}
                  </label>
                  <label>
                    <span className="field-label">Phone Number *</span>
                    <input
                      name="user_phone"
                      type="tel"
                      required
                      placeholder="(323) 000-0000"
                      inputMode="tel"
                      autoComplete="tel"
                      aria-invalid={!!phoneError}
                      aria-describedby={phoneError ? "phone-error" : undefined}
                      onChange={onPhoneChange}
                      className="field"
                    />
                    {phoneError && (
                      <span
                        id="phone-error"
                        className="mt-1.5 block text-xs font-medium text-red-400"
                      >
                        {phoneError}
                      </span>
                    )}
                  </label>
                </div>
                <label className="block">
                  <span className="field-label">Email Address</span>
                  <input
                    name="user_email"
                    type="email"
                    placeholder="john@example.com"
                    className="field"
                  />
                </label>
                <div className="block">
                  <span id="service-label" className="field-label">
                    Service Needed
                  </span>
                  <div className="relative" ref={serviceSelectRef}>
                    <input
                      type="hidden"
                      name="service"
                      value={selectedService}
                    />
                    <button
                      type="button"
                      role="combobox"
                      aria-labelledby="service-label"
                      aria-haspopup="listbox"
                      aria-expanded={serviceOpen}
                      aria-controls="service-options"
                      aria-activedescendant={
                        serviceOpen
                          ? `service-option-${activeServiceIndex}`
                          : undefined
                      }
                      onKeyDown={handleServiceKeyDown}
                      onClick={() => setServiceOpen((open) => !open)}
                      className="field flex cursor-pointer items-center justify-between text-left"
                    >
                      <span
                        className={
                          selectedService ? "text-white" : "text-slate-400"
                        }
                      >
                        {serviceOptions.find(
                          ({ value }) => value === selectedService,
                        )?.label ?? "Select a service…"}
                      </span>
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        className={`ml-3 text-xs text-slate-400 transition-transform duration-200 ${serviceOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`service-select-panel ${serviceOpen ? "is-open" : ""}`}
                    >
                      <div className="service-select-content">
                        <div
                          id="service-options"
                          role="listbox"
                          aria-label="Service Needed"
                          className="service-select-options"
                        >
                          {serviceOptions.map(({ label, value }, index) => (
                            <div
                              key={value}
                              id={`service-option-${index}`}
                              role="option"
                              aria-selected={selectedService === value}
                              onMouseEnter={() => setActiveServiceIndex(index)}
                              onClick={() => {
                                setSelectedService(value);
                                setActiveServiceIndex(index);
                                setServiceOpen(false);
                              }}
                              className={`cursor-pointer px-4 py-2.5 text-sm transition-colors ${
                                activeServiceIndex === index
                                  ? "bg-brand-500/20 text-white"
                                  : "text-slate-300 hover:bg-white/5 hover:text-white"
                              }`}
                            >
                              {label}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <label className="block">
                  <span className="field-label">How Can Angel Help? *</span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="Describe the issue and your city…"
                    className="field resize-none"
                  />
                </label>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent-400/40 bg-accent-500 py-3.5 text-base font-extrabold text-ink shadow-xl shadow-accent-500/30 transition-all hover:bg-accent-600 disabled:opacity-60"
                >
                  {status === "loading" ? (
                    "Sending…"
                  ) : (
                    <>
                      Send Free Quote Request{" "}
                      <FontAwesomeIcon
                        icon={faPaperPlane}
                        className="text-sm"
                      />
                    </>
                  )}
                </button>
                {status === "success" && (
                  <p className="rounded-xl border border-emerald-500/40 bg-emerald-950/60 p-3 text-center text-sm font-semibold text-emerald-400">
                    Thanks for the message! Angel will reach out as soon as
                    possible.
                  </p>
                )}
                {status === "error" && (
                  <p className="rounded-xl border border-red-500/40 bg-red-950/60 p-3 text-center text-sm font-semibold text-red-400">
                    Something went wrong. Please try again or call directly.
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Call card + business info */}
          <div className="order-first flex flex-col justify-between space-y-6 lg:order-none lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-brand-400/30 bg-gradient-to-br from-[#0c4a6e] to-[#041a29] p-6 shadow-2xl sm:p-8">
              <div className="mb-4 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-500 text-2xl text-white shadow-lg">
                  <FontAwesomeIcon icon={faPhone} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-sky-200 uppercase">
                    Fastest Way to Reach Us
                  </p>
                  <h4 className="font-display text-2xl font-extrabold text-white">
                    Call Angel Now
                  </h4>
                </div>
              </div>
              <p className="mb-6 text-center text-sm leading-relaxed text-slate-200 sm:text-left">
                Skip the form for active leaks, backed-up drains, or gas
                concerns.
              </p>
              <a
                href={business.phoneHref}
                className="block w-full rounded-xl bg-white py-3.5 text-center text-xl font-extrabold text-slate-900 shadow-xl transition-transform hover:bg-sky-50 active:scale-95"
              >
                {business.phoneDisplay}
              </a>
            </div>

            <div className="hidden flex-1 space-y-5 rounded-3xl border border-white/10 bg-card p-7 shadow-xl sm:p-8 lg:block">
              <h4 className="border-b border-white/[0.08] pb-3 font-display text-lg font-bold text-white">
                Business Info
              </h4>
              <div className="space-y-4 text-sm text-slate-300">
                <InfoRow icon={faIdCard} label="CA Lic. No.">
                  <span className="text-base font-bold text-white">
                    {business.license}
                  </span>
                </InfoRow>
                <InfoRow icon={faEnvelope} label="Email">
                  <a
                    href={`mailto:${business.email}`}
                    className="font-semibold break-all text-white transition-colors hover:text-accent-400"
                  >
                    {business.email}
                  </a>
                </InfoRow>
                <InfoRow icon={faLocationDot} label="Service Area">
                  <span className="font-semibold text-slate-200">
                    {business.serviceArea}
                  </span>
                </InfoRow>
                <InfoRow icon={faClock} label="Availability">
                  <span className="font-bold text-white">
                    24/7 Emergency Service
                  </span>
                </InfoRow>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
