import { describe, expect, test, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Reviews from "./Reviews";

// ---- test data -------------------------------------------------------------
const siteReview = (name, rating = 5) => ({
  id: name,
  name,
  rating,
  comment: `${name}'s review from the website`,
  date: "2026-10-20",
});

const googleReview = (name, comment = `${name}'s Google review`) => ({
  id: `g-${name}`,
  source: "google",
  name,
  rating: 5,
  comment,
  relativeDate: "a week ago",
  url: "https://maps.google.com/?cid=1",
});

function reviewsApi(reviews = []) {
  return {
    reviews,
    filtered: reviews,
    loading: false,
    filter: 0,
    setFilter: vi.fn(),
    average: reviews.length ? "5.0" : null,
    count: reviews.length,
    addReview: vi.fn(),
    deleteReview: vi.fn(),
  };
}

function googleApi(reviews = []) {
  return {
    enabled: true,
    rating: 5,
    count: reviews.length,
    mapsUrl: "https://maps.google.com/?cid=1",
    writeReviewUrl: "https://search.google.com/local/writereview?placeid=TEST",
    reviews,
  };
}

const cardNames = () =>
  screen.getAllByRole("article").map((card) => within(card).getByText(/^[A-Z][a-z]+ [A-Z][a-z]+$/).textContent);

// ---- tests -----------------------------------------------------------------
describe("review list", () => {
  test("Google reviews come first, then the website's", () => {
    render(
      <Reviews
        reviewsApi={reviewsApi([siteReview("Nick Castro")])}
        googleApi={googleApi([googleReview("Lia Romero")])}
      />,
    );
    expect(cardNames()).toEqual(["Lia Romero", "Nick Castro"]);
  });

  test("if Google is unavailable, the website's reviews still show", () => {
    render(
      <Reviews
        reviewsApi={reviewsApi([siteReview("Nick Castro")])}
        googleApi={{ enabled: false, reviews: [] }}
      />,
    );
    expect(cardNames()).toEqual(["Nick Castro"]);
  });

  test("a star-only Google review shows without empty quote marks", () => {
    render(<Reviews reviewsApi={reviewsApi()} googleApi={googleApi([googleReview("Dan Kim", "")])} />);
    const card = screen.getByRole("article");
    expect(card).not.toHaveTextContent('""');
  });

  test("shows 3 reviews, then 3 more after 'View more reviews'", async () => {
    const many = ["Ann Lee", "Bob Ray", "Cam Diaz", "Dee Fox", "Eli Ng"].map((n) => siteReview(n));
    render(<Reviews reviewsApi={reviewsApi(many)} googleApi={{ enabled: false, reviews: [] }} />);

    expect(screen.getAllByRole("article")).toHaveLength(3);
    await userEvent.click(screen.getByRole("button", { name: "View more reviews" }));
    expect(screen.getAllByRole("article")).toHaveLength(5);
    expect(screen.queryByRole("button", { name: "View more reviews" })).not.toBeInTheDocument();
  });

  test("with no reviews at all, it says so instead of showing an empty list", () => {
    render(<Reviews reviewsApi={reviewsApi()} googleApi={{ enabled: false, reviews: [] }} />);
    expect(screen.getByText(/No reviews yet/)).toBeInTheDocument();
  });
});

describe("leaving a review", () => {
  test("Google is the main option; the website form starts hidden", () => {
    const { container } = render(<Reviews reviewsApi={reviewsApi()} googleApi={googleApi()} />);

    const google = screen.getByRole("link", { name: /Leave a Google review/ });
    expect(google).toHaveAttribute("href", expect.stringContaining("writereview"));
    expect(container.querySelector("#review-form")).not.toBeVisible();
  });

  test("the backup link opens the form, and Cancel goes back to Google", async () => {
    const { container } = render(<Reviews reviewsApi={reviewsApi()} googleApi={googleApi()} />);
    const form = container.querySelector("#review-form");

    await userEvent.click(screen.getByRole("button", { name: /No Google account/ }));
    expect(form).toBeVisible();
    expect(within(form).getByRole("link", { name: /Use Google instead/ })).toBeInTheDocument();

    await userEvent.click(within(form).getByRole("button", { name: "Cancel" }));
    expect(form).not.toBeVisible();
    expect(screen.getByRole("link", { name: /Leave a Google review/ })).toBeInTheDocument();
  });

  test("won't submit without a star rating", async () => {
    const api = reviewsApi();
    render(<Reviews reviewsApi={api} googleApi={googleApi()} />);
    await userEvent.click(screen.getByRole("button", { name: /No Google account/ }));

    await userEvent.type(screen.getByPlaceholderText(/Maria Gonzalez/), "Test Person");
    await userEvent.type(screen.getByPlaceholderText(/Tell us about/), "Great work");
    await userEvent.click(screen.getByRole("button", { name: "Submit Review" }));

    expect(api.addReview).not.toHaveBeenCalled();
    expect(screen.getByText("Please pick a star rating.")).toBeInTheDocument();
  });

  test("submits once with the rating, name and experience", async () => {
    const api = reviewsApi();
    render(<Reviews reviewsApi={api} googleApi={googleApi()} />);
    await userEvent.click(screen.getByRole("button", { name: /No Google account/ }));

    await userEvent.click(screen.getByRole("button", { name: "5 stars" }));
    await userEvent.type(screen.getByPlaceholderText(/Maria Gonzalez/), "Test Person");
    await userEvent.type(screen.getByPlaceholderText(/Tell us about/), "Great work");
    await userEvent.click(screen.getByRole("button", { name: "Submit Review" }));

    expect(api.addReview).toHaveBeenCalledTimes(1);
    expect(api.addReview).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Test Person", comment: "Great work", rating: 5 }),
    );
  });

  test("if saving fails, it shows an error and keeps what they typed", async () => {
    const api = reviewsApi();
    api.addReview.mockRejectedValue(new Error("Firestore is down"));
    render(<Reviews reviewsApi={api} googleApi={googleApi()} />);
    await userEvent.click(screen.getByRole("button", { name: /No Google account/ }));

    await userEvent.click(screen.getByRole("button", { name: "5 stars" }));
    await userEvent.type(screen.getByPlaceholderText(/Maria Gonzalez/), "Test Person");
    await userEvent.type(screen.getByPlaceholderText(/Tell us about/), "Great work");
    await userEvent.click(screen.getByRole("button", { name: "Submit Review" }));

    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Maria Gonzalez/)).toHaveValue("Test Person");
  });

  test("double-clicking Submit only saves one review", async () => {
    const api = reviewsApi();
    let finish;
    api.addReview.mockReturnValue(new Promise((resolve) => (finish = resolve)));
    render(<Reviews reviewsApi={api} googleApi={googleApi()} />);
    await userEvent.click(screen.getByRole("button", { name: /No Google account/ }));

    await userEvent.click(screen.getByRole("button", { name: "5 stars" }));
    await userEvent.type(screen.getByPlaceholderText(/Maria Gonzalez/), "Test Person");
    await userEvent.type(screen.getByPlaceholderText(/Tell us about/), "Great work");
    await userEvent.dblClick(screen.getByRole("button", { name: "Submit Review" }));

    expect(screen.getByRole("button", { name: "Submitting…" })).toBeDisabled();
    finish();
    expect(await screen.findByText(/Your review is posted/)).toBeInTheDocument();
    expect(api.addReview).toHaveBeenCalledTimes(1);
  });
});

describe("ratings box", () => {
  test("shows Google's own rating and count, separate from the website's", () => {
    const site = reviewsApi([siteReview("Nick Castro"), siteReview("Ann Lee")]); // site average 5.0
    const google = { ...googleApi([googleReview("Lia Romero")]), rating: 4.8, count: 12 };
    render(<Reviews reviewsApi={site} googleApi={google} />);

    const googleTile = screen.getByText("12 on Google").closest("a");
    expect(googleTile).toHaveTextContent("4.8");
    expect(googleTile).toHaveAttribute("href", google.mapsUrl);
    expect(screen.getByText("2 on our site").parentElement).toHaveTextContent("5.0");
    // the total adds both sources; Google's count comes from Google, not the 5 reviews it sends
    expect(screen.getByText(/14 customer reviews on Google and our site/)).toBeInTheDocument();
  });
});
