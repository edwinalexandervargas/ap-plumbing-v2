import angel from "../assets/angel.webp";
import angel400 from "../assets/angel-400.webp";
import { business, aboutParagraphs } from "../lib/business";

export default function About() {
  return (
    <section
      id="about"
      className="bg-surface py-14 sm:py-20"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-3xl bg-card 2xl:max-w-lg">
              <img
                src={angel}
                srcSet={`${angel400} 400w, ${angel} 560w`}
                sizes="(min-width: 1024px) 480px, 92vw"
                alt={`${business.owner} on the job`}
                width="560"
                height="750"
                loading="lazy"
                decoding="async"
                className="h-[340px] w-full object-cover object-top sm:h-[420px]"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7 lg:max-w-2xl 2xl:max-w-3xl">
            <h2 className="text-center font-display text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-left">
              Meet {business.owner}, the owner
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {aboutParagraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
