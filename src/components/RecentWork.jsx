import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons";
import { recentWork } from "../lib/serviceMedia";
import PictureLabel from "./PictureLabel";

// Angel's best job photos. Phones swipe sideways; large screens show them in one row.
export default function RecentWork() {
  return (
    <section id="work" className="border-b border-white/[0.08] bg-night py-14 sm:py-20">
      <div className="site-container">
        <div className="mx-auto mb-8 max-w-3xl space-y-3 text-center md:mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-500/30 bg-brand-900/60 px-3 py-1 text-xs font-bold tracking-widest text-brand-400 uppercase">
            <FontAwesomeIcon icon={faCamera} /> Recent Work
          </span>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Real Jobs, Done by Angel</h2>
        </div>

        <ul className="review-scrollbar-hidden -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0">
          {recentWork.map((item) => (
            <li key={item.alt} className="w-[68%] shrink-0 snap-start sm:w-[36%] lg:w-auto">
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-card">
                  {/* Taller photos show whole, with a blurred copy filling the sides */}
                  <img src={item.small ?? item.src} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-xl" />
                  <img src={item.small ?? item.src} alt={item.alt} loading="lazy" decoding="async" className="relative h-full w-full object-contain" />
                  {item.label && <PictureLabel label={item.label} />}
                </div>
                <figcaption className="mt-3 text-sm leading-snug font-semibold text-slate-200">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
