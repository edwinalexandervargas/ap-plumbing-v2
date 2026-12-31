/* global process */
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import handler from "../../api/google-reviews";

// A stand-in for Vercel's response object that records what the handler did
function fakeRes() {
  const res = { headers: {} };
  res.status = vi.fn(() => res);
  res.json = vi.fn((body) => ((res.body = body), res));
  res.setHeader = vi.fn((k, v) => (res.headers[k] = v));
  return res;
}

const googleSays = (status, body) =>
  vi.fn().mockResolvedValue({
    ok: status === 200,
    status,
    json: async () => body,
    text: async () => JSON.stringify(body),
  });

beforeEach(() => {
  process.env.GOOGLE_PLACES_API_KEY = "test-key";
  process.env.GOOGLE_PLACE_ID = "test-place";
  vi.spyOn(console, "error").mockImplementation(() => {}); // keep expected errors out of the output
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("/api/google-reviews", () => {
  test("missing key or Place ID: turns the Google section off without calling Google", async () => {
    delete process.env.GOOGLE_PLACES_API_KEY;
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);

    const res = fakeRes();
    await handler({}, res);

    expect(fetch).not.toHaveBeenCalled();
    expect(res.body).toEqual({ enabled: false, reason: "not_configured" });
  });

  test("returns the rating, count and reviews in the site's format, cached for 6 hours", async () => {
    vi.stubGlobal(
      "fetch",
      googleSays(200, {
        rating: 5,
        userRatingCount: 3,
        googleMapsUri: "https://maps.google.com/?cid=1",
        reviews: [
          {
            name: "places/x/reviews/1",
            rating: 5,
            text: { text: "Fixed our leak fast." },
            authorAttribution: { displayName: "Lia Romero" },
            relativePublishTimeDescription: "a week ago",
          },
        ],
      }),
    );

    const res = fakeRes();
    await handler({}, res);

    expect(res.body).toMatchObject({ enabled: true, rating: 5, count: 3 });
    expect(res.body.reviews[0]).toMatchObject({
      source: "google",
      name: "Lia Romero",
      comment: "Fixed our leak fast.",
    });
    expect(res.headers["Cache-Control"]).toContain("s-maxage=21600");
  });

  test("puts the newest review first and undated ones last", async () => {
    const reviews = [
      { name: "old", rating: 5, publishTime: "2025-03-01T10:00:00Z" },
      { name: "undated", rating: 5 },
      { name: "new", rating: 5, publishTime: "2026-12-20T10:00:00.123456789Z" },
    ];
    vi.stubGlobal("fetch", googleSays(200, { rating: 5, userRatingCount: 3, reviews }));

    const res = fakeRes();
    await handler({}, res);

    expect(res.body.reviews.map((r) => r.id)).toEqual(["new", "old", "undated"]);
  });

  test("a review with no text and no author still comes through safely", async () => {
    vi.stubGlobal("fetch", googleSays(200, { rating: 5, userRatingCount: 1, reviews: [{ name: "r1", rating: 5 }] }));

    const res = fakeRes();
    await handler({}, res);

    expect(res.body.reviews[0]).toMatchObject({ name: "Google user", comment: "" });
  });

  test("Google returns an error: the site gets enabled:false and the error is cached only briefly", async () => {
    vi.stubGlobal("fetch", googleSays(403, { error: "API not enabled" }));

    const res = fakeRes();
    await handler({}, res);

    expect(res.body).toEqual({ enabled: false, reason: "places_error", status: 403 });
    expect(res.headers["Cache-Control"]).toContain("s-maxage=60");
  });

  test("network failure or timeout: the site gets enabled:false instead of crashing", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("timeout")));

    const res = fakeRes();
    await handler({}, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.body).toEqual({ enabled: false, reason: "request_failed" });
  });
});
