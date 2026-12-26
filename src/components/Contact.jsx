import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { business, services } from "../lib/business";
import { useContactForm } from "../hooks/useContactForm";

const serviceOptions = [
  ...services.map(({ title }) => ({ label: title, value: title })),
  { label: "Other / Not sure", value: "Other" },
];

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
    <section id="contact" className="relative overflow-hidden bg-night py-14 text-white sm:py-20">
      <div className="pointer-events-none absolute inset-0 [background-size:24px_24px] bg-[radial-gradient(#38bdf8_1px,transparent_1px)] opacity-15" />
      <div className="site-container relative z-10">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 space-y-4 text-center">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Get in Touch for a Free Quote
            </h2>
            <p className="text-base text-slate-400">
              For active leaks, backed-up drains or gas concerns, call instead of using the form.
            </p>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-brand-400/60 px-6 py-3 text-lg font-extrabold text-white transition-colors hover:bg-brand-600"
            >
              <FontAwesomeIcon icon={faPhone} /> {business.phoneDisplay}
            </a>
          </div>

          {/* Quote form (EmailJS) */}
          <div className="rounded-3xl bg-card p-5 text-slate-200 sm:p-7">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-500 py-3.5 text-base font-extrabold text-ink transition-colors hover:bg-accent-600 disabled:opacity-60"
                >
                  {status === "loading" ? (
                    "Sending…"
                  ) : (
                    <>
                      Send Free Quote Request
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
      </div>
    </section>
  );
}
