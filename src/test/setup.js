// Runs before every test file.
import "@testing-library/jest-dom/vitest"; // adds matchers like toBeInTheDocument()
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => cleanup());

// jsdom (the fake browser) doesn't implement these, but our components call them
Element.prototype.scrollIntoView = vi.fn();
window.matchMedia ??= (query) => ({
  matches: false, // behave like a phone unless a test says otherwise
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
});
