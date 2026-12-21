import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "./Header";

function renderWithPage() {
  render(
    <>
      <Header average="5.0" />
      <main>
        <p>Page content below the header</p>
      </main>
    </>,
  );
  return screen.getByRole("button", { name: "Toggle navigation menu" });
}

describe("mobile menu", () => {
  test("the menu button opens and closes it", async () => {
    const toggle = renderWithPage();
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("tapping anywhere outside the header closes it", async () => {
    const toggle = renderWithPage();
    await userEvent.click(toggle);

    await userEvent.click(screen.getByText("Page content below the header"));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("tapping inside the open menu doesn't close it", async () => {
    const toggle = renderWithPage();
    await userEvent.click(toggle);

    // the divider area of the menu panel: inside the header, not a link
    await userEvent.click(document.getElementById("mobile-navigation"));
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  test("Escape closes it and puts focus back on the menu button", async () => {
    const toggle = renderWithPage();
    await userEvent.click(toggle);
    await userEvent.tab(); // move focus into the menu

    await userEvent.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  test("Escape does nothing when the menu is already closed", async () => {
    const toggle = renderWithPage();
    await userEvent.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).not.toHaveFocus();
  });
});
