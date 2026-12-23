import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import RecentWork from "./components/RecentWork";
import Services from "./components/Services";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useReviews } from "./hooks/useReviews";
import { useAuth } from "./hooks/useAuth";
import { useGoogleReviews } from "./hooks/useGoogleReviews";

export default function App() {
  // Loaded once here so the header badge, hero rating and review list all share the same data
  const reviewsApi = useReviews();
  const auth = useAuth();
  const googleApi = useGoogleReviews();

  // Rating shown in the header and hero: Google's when Angel has Google reviews,
  // otherwise the website's own reviews
  const hasGoogle = googleApi.enabled && googleApi.count > 0 && googleApi.rating != null;
  const rating = hasGoogle
    ? { average: googleApi.rating.toFixed(1), count: googleApi.count, source: "google" }
    : { average: reviewsApi.average, count: reviewsApi.count, source: "site" };

  return (
    <div className="min-h-screen bg-night font-sans text-slate-300 antialiased selection:bg-brand-500 selection:text-white">
      <Header average={rating.average} />
      <main>
        <Hero average={rating.average} count={rating.count} source={rating.source} />
        <About />
        <RecentWork />
        <Services />
        <Reviews reviewsApi={reviewsApi} googleApi={googleApi} isAdmin={auth.isAdmin} />
        <Contact />
      </main>
      <Footer auth={auth} />
    </div>
  );
}
