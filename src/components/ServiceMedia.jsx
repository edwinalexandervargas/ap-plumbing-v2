import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { serviceMedia } from "../lib/serviceMedia";

function Photo({ item, sizes }) {
  return (
    <img
      src={item.src}
      srcSet={item.small ? `${item.small} 600w, ${item.src} 900w` : undefined}
      sizes={item.small ? sizes : undefined}
      alt={item.alt}
      decoding="async"
      className="h-full w-full object-contain"
    />
  );
}

// Before/after jobs: both photos side by side
function BeforeAfter({ items }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item) => (
        <figure key={item.label} className="relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-night">
          <Photo item={item} sizes="(min-width: 768px) 220px, 45vw" />
          <figcaption
            className={`absolute top-2 left-2 rounded-full px-2.5 py-1 text-[11px] font-bold text-white uppercase ${
              item.label === "After" ? "bg-brand-600" : "bg-ink/85"
            }`}
          >
            {item.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

// Job photos and clips inside a service's details: one large, the rest as thumbnails to tap
export default function ServiceMedia({ title }) {
  const [current, setCurrent] = useState(0);
  const items = serviceMedia[title];
  if (!items) return null;
  if (items[0].label) return <BeforeAfter items={items} />;

  const shown = items[current];
  return (
    <div className="space-y-2">
      {/* object-contain: always show the whole picture, never crop it */}
      <div
        className={`max-h-[65vh] w-full overflow-hidden rounded-xl border border-white/10 bg-night ${
          items[0].wide ? "aspect-[4/3]" : "aspect-[3/4]"
        }`}
      >
        {shown.video ? (
          <video
            key={shown.video}
            src={shown.video}
            poster={shown.poster}
            aria-label={shown.alt}
            controls
            muted
            playsInline
            preload="none"
            className="h-full w-full object-contain"
          />
        ) : (
          <Photo key={shown.src} item={shown} sizes="(min-width: 768px) 400px, 90vw" />
        )}
      </div>
      {items.length > 1 && (
        <div className="grid grid-cols-6 gap-2">
          {items.map((item, i) => (
            <button
              key={item.alt}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Show ${item.video ? "video" : "photo"}: ${item.alt}`}
              aria-pressed={i === current}
              className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-opacity ${
                i === current ? "border-brand-400" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={item.poster ?? item.small ?? item.src} alt="" className="h-full w-full object-cover" />
              {item.video && (
                <span className="absolute inset-0 flex items-center justify-center bg-ink/40 text-sm text-white">
                  <FontAwesomeIcon icon={faPlay} />
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
