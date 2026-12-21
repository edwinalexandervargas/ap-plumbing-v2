import { expect, test } from "@playwright/test";

// Keep the test offline and harmless: no real emails, no Google or Firestore calls
test.beforeEach(async ({ page }) => {
  await page.route("**/api/google-reviews**", (route) =>
    route.fulfill({ json: { enabled: false } }),
  );
  await page.route(/firestore\.googleapis\.com/, (route) => route.abort());
});

test("a visitor can request a free quote from the top of the page", async ({ page }) => {
  const emails = [];
  await page.route("https://api.emailjs.com/**", async (route) => {
    emails.push(route.request().postDataBuffer()?.toString() ?? "");
    await route.fulfill({ status: 200, body: "OK" });
  });

  await page.goto("/");
  await page.getByRole("link", { name: /Get a Free Quote/ }).first().click();
  await expect(page.getByRole("heading", { name: "Get in Touch for a Free Quote" })).toBeInViewport();

  await page.getByPlaceholder("John Doe").fill("Maria Lopez");
  await page.getByPlaceholder("(323) 000-0000").pressSequentially("+1 626 555 1234");
  await expect(page.getByPlaceholder("(323) 000-0000")).toHaveValue("(626) 555-1234");
  await page.getByRole("combobox").click();
  await page.getByRole("option", { name: "Water Heaters" }).click();
  await page.getByPlaceholder(/Describe the issue/).fill("No hot water since this morning");
  await page.getByRole("button", { name: /Send Free Quote Request/ }).click();

  await expect(page.getByText(/Thanks for the message/)).toBeVisible();
  expect(emails).toHaveLength(1);
  expect(emails[0]).toContain("Maria Lopez");
  expect(emails[0]).toContain("(626) 555-1234");
  expect(emails[0]).toContain("Water Heaters");
});

test("if EmailJS is down, the visitor sees an error and can call instead", async ({ page }) => {
  await page.route("https://api.emailjs.com/**", (route) => route.fulfill({ status: 500, body: "error" }));

  await page.goto("/#contact");
  await page.getByPlaceholder("John Doe").fill("Maria Lopez");
  await page.getByPlaceholder("(323) 000-0000").fill("6265551234");
  await page.getByPlaceholder(/Describe the issue/).fill("Leak under the sink");
  await page.getByRole("button", { name: /Send Free Quote Request/ }).click();

  await expect(page.getByText(/Something went wrong. Please try again or call directly/)).toBeVisible();
  await expect(page.getByPlaceholder("John Doe")).toHaveValue("Maria Lopez");
});
