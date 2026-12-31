import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPenToSquare,
  faTrash,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
import Stars from "./Stars";

const REVIEWS_PER_BATCH = 3;

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);
  return isNaN(d)
    ? iso
    : d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

export default function Reviews({ reviewsApi, googleApi, isAdmin }) {
  const {
    reviews,
    loading,
    average,
    count,
    addReview,
    deleteReview,
  } = reviewsApi;
  const [form, setForm] = useState({ name: "", city: "", comment: "" });
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState("idle");
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [deletingReview, setDeletingReview] = useState(false);
  const deletingReviewRef = useRef(false);
  const deleteTriggerRef = useRef(null);
  const cancelDeleteRef = useRef(null);
  const deleteDialogRef = useRef(null);
  const [visibleReviewCount, setVisibleReviewCount] =
    useState(REVIEWS_PER_BATCH);
  const [showForm, setShowForm] = useState(false); // review form stays collapsed until asked for
  const google = googleApi ?? { enabled: false, reviews: [] };

  const openForm = () => {
    setShowForm(true);
    // wait for the form to render, then bring it into view
    setTimeout(() => {
      document
        .getElementById("review-form")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  // Back out of the site form (e.g. opened by mistake): collapse it and return to the
  // Google button. What they typed is kept in case they come back.
  const closeForm = () => {
    setShowForm(false);
    setTimeout(() => {
      document
        .getElementById("review-cta")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 0);
  };

  // Google reviews lead, then the website's; each list arrives in its own order
  const combined = [...google.reviews, ...reviews.map((r) => ({ ...r, source: "site" }))];
  const visibleReviews = combined.slice(0, visibleReviewCount);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return setStatus("needRating");
    setStatus("loading");
    try {
      await addReview({ ...form, rating });
      setForm({ name: "", city: "", comment: "" });
      setRating(0);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const confirmDelete = async () => {
    if (!reviewToDelete || deletingReview) return;
    deletingReviewRef.current = true;
    setDeletingReview(true);
    setDeleteError("");
    try {
      await deleteReview(reviewToDelete.id);
      setReviewToDelete(null);
    } catch {
      setDeleteError("Could not delete this review. Please try again.");
    } finally {
      deletingReviewRef.current = false;
      setDeletingReview(false);
    }
  };

  useEffect(() => {
    if (!reviewToDelete) return;

    const restoreFocus = deleteTriggerRef.current;
    cancelDeleteRef.current?.focus();

    const handleDialogKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (!deletingReviewRef.current) setReviewToDelete(null);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = deleteDialogRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const items = [...(focusable ?? [])].filter(
        (item) => item.getClientRects().length > 0,
      );
      if (items.length === 0) {
        event.preventDefault();
        deleteDialogRef.current?.focus();
      } else if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === items[items.length - 1]
      ) {
        event.preventDefault();
        items[0].focus();
      }
    };

    document.addEventListener("keydown", handleDialogKeyDown);
    return () => {
      document.removeEventListener("keydown", handleDialogKeyDown);
      if (restoreFocus?.isConnected) restoreFocus.focus();
      else document.querySelector("#reviews h2")?.focus();
    };
  }, [reviewToDelete]);

  return (
    <section
      id="reviews"
      className="bg-surface py-14 sm:py-20"
    >
      <div className="site-container">
        <h2
          tabIndex={-1}
          className="mb-6 text-center font-display text-3xl font-extrabold text-white sm:text-4xl"
        >
          Customer reviews
        </h2>

        {(count > 0 || (google.enabled && google.count > 0)) && (
          <div className="mb-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-slate-400">
            {google.enabled && google.count > 0 && (
              <a
                href={google.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <span className="font-display text-2xl font-extrabold text-white">
                  {google.rating?.toFixed(1)}
                </span>
                <Stars rating={Math.round(google.rating)} className="text-sm" />
                <span className="underline underline-offset-4">{google.count} on Google</span>
              </a>
            )}
            {count > 0 && (
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl font-extrabold text-white">{average}</span>
                <Stars rating={Math.round(average)} className="text-sm" />
                <span>{count} on our site</span>
              </div>
            )}
          </div>
        )}

        {/* Google requires a note on how its reviews are chosen and ordered */}
        {google.reviews.length > 0 && (
          <p className="-mt-6 mb-8 text-center text-xs text-slate-400">
            Google reviews are picked by Google and shown newest first.
          </p>
        )}

        {loading ? (
          <p className="text-center text-slate-400">Loading reviews…</p>
        ) : combined.length === 0 ? (
          <p className="text-center text-slate-400">
            No reviews yet.
          </p>
        ) : (
          <div className="review-scrollbar-hidden -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
            {visibleReviews.map((r) => (
              <article
                key={r.id}
                className="flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-2xl bg-card p-6 md:w-auto md:shrink"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <Stars rating={r.rating} className="text-sm" />
                    <span className="text-xs font-medium text-slate-400">
                      {r.source === "google"
                        ? r.relativeDate
                        : formatDate(r.date)}
                    </span>
                  </div>
                  {r.comment && (
                    <p className="mb-4 text-sm leading-relaxed text-slate-300">
                      "{r.comment}"
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3 pt-3">
                  {r.photo ? (
                    <img
                      src={r.photo}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 rounded-full"
                    />
                  ) : (
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-raised text-xs font-extrabold text-slate-300"
                    >
                      {initials(r.name)}
                    </div>
                  )}
                  <div className="flex-1">
                    {r.source === "google" && r.authorUrl ? (
                      <a
                        href={r.authorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-white hover:text-brand-400"
                      >
                        {r.name}
                      </a>
                    ) : (
                      <p className="text-xs font-bold text-white">{r.name}</p>
                    )}
                    {r.city && (
                      <p className="text-[11px] text-slate-400">{r.city}</p>
                    )}
                  </div>
                  {r.source === "google" && (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View on Google"
                      className="p-2"
                    >
                      <FontAwesomeIcon icon={faGoogle} className="text-base text-slate-300 hover:text-white" />
                    </a>
                  )}
                  {isAdmin && r.source === "site" && (
                    <button
                      onClick={() => {
                        setDeleteError("");
                        deleteTriggerRef.current = document.activeElement;
                        setReviewToDelete(r);
                      }}
                      aria-label={`Delete review by ${r.name}`}
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1.5 text-xs font-bold text-red-300 hover:bg-red-500/20"
                    >
                      <FontAwesomeIcon icon={faTrash} /> Delete
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && visibleReviews.length < combined.length && (
          <div className="mt-8 text-center">
            <button
              onClick={() =>
                setVisibleReviewCount((current) => current + REVIEWS_PER_BATCH)
              }
              className="rounded-xl bg-card px-5 py-3 text-sm font-bold text-slate-200 transition-colors hover:bg-raised hover:text-white"
            >
              View more reviews
            </button>
          </div>
        )}

        {/* Google first: new reviews also help Angel's Google ranking.
            The site form stays as a backup for people without a Google account. */}
        {!showForm && (
          <div
            id="review-cta"
            className="mt-10 flex flex-col items-center gap-3 text-center"
          >
            {google.enabled && google.writeReviewUrl ? (
              <>
                <a
                  href={google.writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-500"
                >
                  <FontAwesomeIcon icon={faGoogle} aria-hidden="true" />
                  Leave a Google review
                  <FontAwesomeIcon
                    icon={faArrowUpRightFromSquare}
                    className="text-xs"
                    aria-hidden="true"
                  />
                </a>
                <button
                  type="button"
                  onClick={openForm}
                  aria-expanded={false}
                  aria-controls="review-form"
                  className="py-2 text-xs font-medium text-slate-400 underline underline-offset-4 transition-colors hover:text-white"
                >
                  No Google account? Leave a review here instead
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openForm}
                aria-expanded={false}
                aria-controls="review-form"
                className="inline-flex items-center gap-2 py-3 text-sm font-semibold text-slate-400 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                <FontAwesomeIcon icon={faPenToSquare} />
                Leave a review
              </button>
            )}
          </div>
        )}

        <div
          id="review-form"
          hidden={!showForm}
          className="mx-auto mt-14 max-w-2xl scroll-mt-24 rounded-3xl bg-card p-6 sm:p-8"
        >
          <h3 className="mb-4 text-center font-display text-xl font-bold text-white">
            Leave a Review
          </h3>
          {google.enabled && google.writeReviewUrl && (
            <p className="mb-6 text-center text-xs">
              <a
                href={google.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 font-semibold text-brand-400 underline underline-offset-4 hover:text-brand-300"
              >
                <FontAwesomeIcon icon={faGoogle} aria-hidden="true" />
                Have a Google account? Use Google instead
              </a>
            </p>
          )}
          <form onSubmit={submit} className="space-y-4">
            <div className="text-center">
              <span className="mb-1 block text-xs font-semibold text-slate-300">
                Your Rating
              </span>
              <div
                className="flex justify-center gap-1.5 text-3xl"
                onMouseLeave={() => setHover(0)}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    type="button"
                    key={n}
                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    onClick={() => setRating(n)}
                    onMouseEnter={() => setHover(n)}
                    className={`transition-transform hover:scale-110 ${n <= (hover || rating) ? "text-amber-400" : "text-slate-600"}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label>
                <span className="field-label">Your Name *</span>
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  required
                  placeholder="e.g. Maria Gonzalez"
                  className="field"
                />
              </label>
              <label>
                <span className="field-label">City</span>
                <input
                  name="city"
                  value={form.city}
                  onChange={update}
                  placeholder="e.g. Pasadena, CA"
                  className="field"
                />
              </label>
            </div>
            <label className="block">
              <span className="field-label">Your Experience *</span>
              <textarea
                name="comment"
                value={form.comment}
                onChange={update}
                required
                rows={3}
                placeholder="Tell us about the service you received…"
                className="field resize-none"
              />
            </label>
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-xl bg-brand-600 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-500 disabled:opacity-60"
            >
              {status === "loading" ? "Submitting…" : "Submit Review"}
            </button>
            <button
              type="button"
              onClick={closeForm}
              className="w-full py-2 text-center text-xs font-medium text-slate-400 transition-colors hover:text-white"
            >
              Cancel
            </button>
            {status === "needRating" && (
              <p className="text-center text-xs font-semibold text-amber-400">
                Please pick a star rating.
              </p>
            )}
            {status === "success" && (
              <p className="rounded-lg border border-emerald-500/40 bg-emerald-950/60 py-2 text-center text-xs font-semibold text-emerald-400">
                Thank you! Your review is posted.
              </p>
            )}
            {status === "error" && (
              <p className="text-center text-xs font-semibold text-red-400">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>

      {reviewToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !deletingReview) {
              setReviewToDelete(null);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-review-title"
            aria-describedby="delete-review-description"
            tabIndex={-1}
            ref={deleteDialogRef}
            className="w-full max-w-sm space-y-5 rounded-2xl border border-white/10 bg-card p-6 shadow-2xl"
          >
            <div>
              <h3
                id="delete-review-title"
                className="font-display text-lg font-bold text-white"
              >
                Delete this review?
              </h3>
              <p
                id="delete-review-description"
                className="mt-2 text-sm leading-relaxed text-slate-300"
              >
                This will permanently remove the review by {reviewToDelete.name}
                .
              </p>
            </div>
            {deleteError && (
              <p role="alert" className="text-sm font-medium text-red-400">
                {deleteError}
              </p>
            )}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                ref={cancelDeleteRef}
                disabled={deletingReview}
                onClick={() => setReviewToDelete(null)}
                className="rounded-lg border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingReview}
                onClick={confirmDelete}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-500 disabled:cursor-wait disabled:opacity-60"
              >
                <FontAwesomeIcon icon={faTrash} />
                {deletingReview ? "Deleting…" : "Delete review"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
