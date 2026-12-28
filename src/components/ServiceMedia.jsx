import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faPlay } from "@fortawesome/free-solid-svg-icons";
import { serviceMedia } from "../lib/serviceMedia";
import PictureLabel from "./PictureLabel";

function Photo({ item, sizes }) {
  return (
    <img
      src={item.src}
      srcSet={item.small ? `${item.small} 600w, ${item.src} 900w` : undefined}
      sizes={item.small ? sizes : undefined}
      alt={item.alt}
      decoding="async"
      className="relative h-full w-full object-contain"
    />
  );
}

// Before/after jobs on phones: both photos side by side
function BeforeAfter({ items }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {items.map((item) => (
        <figure key={item.label}>
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-night">
            <Photo item={item} sizes="(min-width: 768px) 220px, 45vw" />
            <PictureLabel label={item.label} />
          </div>
          <figcaption className="mt-2 text-sm leading-snug text-slate-300">{item.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function ArrowButton({ icon, label, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-11 w-16 items-center justify-center rounded-xl border border-white/10 bg-slate-800 text-white transition-colors hover:bg-slate-700 disabled:opacity-30"
      {...props}
    >
      <FontAwesomeIcon icon={icon} />
    </button>
  );
}

// One picture at a time. Phones swipe or use the arrows; desktop picks a thumbnail.
function Gallery({ items, active }) {
  const [current, setCurrent] = useState(0);
  const track = useRef(null);

  const show = (i) => {
    setCurrent(i);
    const el = track.current;
    el.scrollLeft = i * el.clientWidth;
    el.animate?.([{ opacity: 0.2 }, { opacity: 1 }], { duration: 280, easing: "ease-out" }); // soft change, not a hard cut
  };
  const onScroll = ({ currentTarget: el }) => {
    if (el.clientWidth) setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  };

  // Stop a clip once it's swiped away or its service is closed
  useEffect(() => {
    track.current.querySelectorAll("video").forEach((video) => {
      if (!active || Number(video.dataset.index) !== current) video.pause();
    });
  }, [active, current]);

  return (
    <div className="space-y-2">
      {/* Phones: same shape as the pictures (3:4, or 4:3 when wide), so nothing is cropped and no empty bars show.
          Desktop: always 3:4, so every popup matches; wide pictures get a blurred copy behind them.
          Short screens narrow the frame rather than squash it. */}
      <div
        ref={track}
        onScroll={onScroll}
        className={`review-scrollbar-hidden mx-auto flex w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-xl border border-white/10 bg-night md:mx-0 ${
          items[0].wide ? "aspect-[4/3] max-w-[calc(65svh*4/3)] md:aspect-[3/4] md:max-w-[calc(65svh*3/4)]" : "aspect-[3/4] max-w-[calc(65svh*3/4)]"
        }`}
      >
        {items.map((item, i) => (
          <div key={item.alt} inert={i !== current} className="relative h-full w-full shrink-0 snap-center snap-always overflow-hidden">
            {items[0].wide && Math.abs(i - current) <= 1 && (
              <img src={item.poster ?? item.src} alt="" className="absolute inset-0 hidden h-full w-full scale-125 object-cover opacity-50 blur-xl md:block" />
            )}
            {/* Only this picture and its neighbors download */}
            {Math.abs(i - current) <= 1 &&
              (item.video ? (
                <video
                  src={item.video}
                  poster={item.poster}
                  data-index={i}
                  aria-label={item.alt}
                  controls
                  muted
                  playsInline
                  preload="none"
                  className="relative h-full w-full object-contain"
                />
              ) : (
                <Photo item={item} sizes="(min-width: 768px) 400px, 80vw" />
              ))}
            {item.label && <PictureLabel label={item.label} />}
          </div>
        ))}
      </div>

      {/* Tablets: room for two lines, so a longer caption doesn't resize the popup */}
      <p className="text-sm leading-snug text-slate-300 md:max-lg:min-h-[2lh]">{items[current].caption}</p>

      {items.length > 1 && (
        <>
          <div className="flex items-center justify-between md:hidden">
            <ArrowButton icon={faChevronLeft} label="Previous picture" disabled={current === 0} onClick={() => show(current - 1)} />
            <p aria-live="polite" className="text-sm font-semibold text-slate-300">
              {current + 1} of {items.length}
            </p>
            <ArrowButton icon={faChevronRight} label="Next picture" disabled={current === items.length - 1} onClick={() => show(current + 1)} />
          </div>

          <div className="hidden grid-cols-6 gap-2 md:grid">
            {items.map((item, i) => (
              <button
                key={item.alt}
                type="button"
                onClick={() => show(i)}
                aria-label={`Show ${item.video ? "video" : "photo"}: ${item.alt}`}
                aria-pressed={i === current}
                className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-opacity ${
                  i === current ? "border-brand-400" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img loading="lazy" src={item.poster ?? item.small ?? item.src} alt="" className="h-full w-full object-cover" />
                {item.video && (
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/40 text-sm text-white">
                    <FontAwesomeIcon icon={faPlay} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Job photos and clips inside a service's details. active: false while a phone row is closed
// popup: the desktop popup, where every service uses the same gallery so the boxes match
export default function ServiceMedia({ title, active = true, popup = false }) {
  const items = serviceMedia[title];
  if (!items) return null;
  return items[0].label && !popup ? <BeforeAfter items={items} /> : <Gallery items={items} active={active} />;
}
