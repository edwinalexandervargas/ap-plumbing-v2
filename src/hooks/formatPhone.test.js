import { describe, expect, test } from "vitest";
import { formatPhone } from "./useContactForm";

describe("formatPhone (runs as the customer types)", () => {
  test.each([
    ["", ""],
    ["3", "(3"],
    ["3232", "(323) 2"],
    ["3232397204", "(323) 239-7204"],
    ["323-239-7204", "(323) 239-7204"],
    ["323 239 7204", "(323) 239-7204"],
    ["(323) 239-7204", "(323) 239-7204"],
    ["323.239.7204", "(323) 239-7204"],
    ["32323972049999", "(323) 239-7204"], // extra digits are cut off
    ["abc", ""], // letters are ignored
  ])("%j -> %j", (typed, shown) => {
    expect(formatPhone(typed)).toBe(shown);
  });

  // Edge case: people often type the US country code first
  test.each([
    ["+1 323 239 7204", "(323) 239-7204"],
    ["1-323-239-7204", "(323) 239-7204"],
    ["13232397204", "(323) 239-7204"],
  ])("country code is dropped: %j -> %j", (typed, shown) => {
    expect(formatPhone(typed)).toBe(shown);
  });
});
