import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import App from "./App";

// Firebase is replaced with fakes: no network, no real reviews database
vi.mock("./lib/firebase", () => ({
  loadFirestore: async () => ({
    db: {},
    collection: () => ({}),
    orderBy: () => ({}),
    query: () => ({}),
    getDocs: async () => ({ docs: [] }),
  }),
  loadAuth: async () => ({ auth: {}, onAuthStateChanged: () => () => {} }),
}));

let anchorClicks;
let windowOpens;

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    headers: { get: () => "application/json" },
    json: async () => ({ enabled: false }),
  }));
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
    for (const id of ["hero", "about", "services", "reviews", "contact"]) {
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
});
