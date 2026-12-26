import { recentWork } from "../lib/serviceMedia";
import PictureLabel from "./PictureLabel";

// Angel's best job photos. Phones swipe sideways; large screens show them in one row.
export default function RecentWork() {
  return (
    <section id="work" className="bg-night py-14 sm:py-20">
      <div className="site-container">
        <h2 className="mb-8 text-center font-display text-3xl font-extrabold text-white sm:text-4xl">Recent work</h2>

        <ul className="review-scrollbar-hidden -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0">
          {recentWork.map((item) => (
            <li key={item.alt} className="w-[68%] shrink-0 snap-start sm:w-[36%] lg:w-auto">
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-card">
                  <img src={item.small ?? item.src} alt={item.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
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
