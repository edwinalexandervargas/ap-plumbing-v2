import { describe, expect, test } from "vitest";
import { business } from "./business";

const digits = (s) => s.replace(/\D/g, "");

describe("business details", () => {
  test("the phone number shown matches the number dialed", () => {
    // This mismatch happened once on the live site
    expect(digits(business.phoneHref)).toBe(digits(business.phoneDisplay));
  });

  test("the dial link is a valid 10-digit tel: link", () => {
    expect(business.phoneHref).toMatch(/^tel:\d{10}$/);
  });

  test("license number matches the one on Angel's truck", () => {
    expect(business.license).toBe("1087944");
  });
});
