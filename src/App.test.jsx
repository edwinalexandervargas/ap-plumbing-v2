import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import App from "./App";

// Firebase is replaced with fakes: no network, no real reviews database
// Website reviews the fake Firestore returns (tests can change this)
let siteReviews = [];

vi.mock("./lib/firebase", () => ({
  loadFirestore: async () => ({
    db: {},
    collection: () => ({}),
    orderBy: () => ({}),
    query: () => ({}),
    getDocs: async () => ({ docs: siteReviews.map((r) => ({ id: r.name, data: () => r })) }),
  }),
  loadAuth: async () => ({ auth: {}, onAuthStateChanged: () => () => {} }),
}));

let anchorClicks;
let windowOpens;

const googleResponds = (body) =>
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    headers: { get: () => "application/json" },
    json: async () => body,
  }));

beforeEach(() => {
  siteReviews = [];
  googleResponds({ enabled: false });
  // Watch every way a script could start a phone call without a tap
  anchorClicks = vi.spyOn(HTMLAnchorElement.prototype, "click");
  windowOpens = vi.spyOn(window, "open").mockImplementation(() => null);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("whole page", () => {
  test("renders every section", async () => {
    render(<App />);
    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(/Your Local Plumber/);
    for (const id of ["hero", "about", "work", "services", "reviews", "contact"]) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
  });

  test("nothing starts a phone call on page load or while scrolling", async () => {
    const startUrl = window.location.href;
    render(<App />);
    await screen.findByRole("heading", { level: 1 });

    // scroll down past the footer and back up, the way the iPhone popup was first seen
    for (const y of [400, 1600, 4000, 8000, 0]) {
      await act(async () => {
        window.scrollY = y;
        window.dispatchEvent(new Event("scroll"));
      });
    }

    expect(anchorClicks).not.toHaveBeenCalled();
    expect(windowOpens).not.toHaveBeenCalled();
    expect(window.location.href).toBe(startUrl);
  });

  test("the hero and header use Google's rating when Angel has Google reviews", async () => {
    siteReviews = [{ name: "Nick Castro", rating: 4, comment: "Good", date: "2026-10-01" }];
    googleResponds({ enabled: true, rating: 4.9, count: 12, reviews: [] });
    render(<App />);

    const heroLine = await screen.findByText(/from 12 Google reviews/);
    expect(heroLine).toHaveTextContent("4.9 from 12 Google reviews");
    expect(screen.getAllByText("4.9 ★").length).toBeGreaterThan(0); // header Reviews badge
  });

  test("without Google, they fall back to the website's reviews", async () => {
    siteReviews = [
      { name: "Nick Castro", rating: 5, comment: "Great", date: "2026-10-01" },
      { name: "Ann Lee", rating: 4, comment: "Good", date: "2026-09-01" },
    ];
    render(<App />);

    expect(await screen.findByText(/4\.5 from 2 customer reviews/)).toBeInTheDocument();
  });
});
