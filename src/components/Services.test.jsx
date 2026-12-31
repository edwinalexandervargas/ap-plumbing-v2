import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { services } from "../lib/business";
import { serviceMedia } from "../lib/serviceMedia";
import Services from "./Services";

const asDesktop = () =>
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));

const rowButton = (title) =>
  screen.getByRole("heading", { level: 3, name: title }).closest("button");

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("service photos", () => {
  it("only uses service titles that exist", () => {
    const titles = services.map((s) => s.title);
    for (const title of Object.keys(serviceMedia)) expect(titles).toContain(title);
  });

  it("loads no photos on phones until a row is opened", async () => {
    const { container } = render(<Services />);
    expect(container.querySelector("img, video")).toBeNull();

    await userEvent.click(rowButton("Water Heaters"));
    expect(screen.getByAltText(/Navien tankless/)).toBeInTheDocument();
  });

  it("gives every picture a caption and a description", () => {
    for (const item of Object.values(serviceMedia).flat()) {
      expect(item.caption).toBeTruthy();
      expect(item.alt).toBeTruthy();
    }
  });

  it("moves through the pictures with the arrows on phones", async () => {
    render(<Services />);
    await userEvent.click(rowButton("Water Heaters"));
    expect(screen.getByText("1 of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous picture" })).toBeDisabled();

    await userEvent.click(screen.getByRole("button", { name: "Next picture" }));
    expect(screen.getByText("2 of 3")).toBeInTheDocument();
    expect(screen.getByText(/Bradford White tank, strapped/)).toBeInTheDocument();
  });

  it("downloads only the current picture and its neighbors", async () => {
    render(<Services />);
    await userEvent.click(rowButton("Water Heaters"));

    expect(screen.getByAltText(/in a closet/)).toBeInTheDocument();
    expect(screen.queryByAltText(/Noritz/)).not.toBeInTheDocument();
  });

  it("jumps to a picture from its thumbnail", async () => {
    asDesktop();
    render(<Services />);
    await userEvent.click(rowButton("Water Heaters"));
    const thumbnail = screen.getByRole("button", { name: /Show photo: Noritz/ });
    await userEvent.click(thumbnail);

    expect(thumbnail).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByAltText(/Noritz/)).toBeInTheDocument();
  });

  it("labels the drain repair before and after in the desktop popup", async () => {
    asDesktop();
    render(<Services />);
    await userEvent.click(rowButton("Drain Repairs"));

    const popup = within(screen.getByRole("dialog", { name: "Drain Repairs" }));
    expect(popup.getByText("Before")).toBeInTheDocument();
    expect(popup.getByText("After")).toBeInTheDocument();
    expect(popup.getAllByRole("img", { name: /pipe/ })).toHaveLength(2);
  });

  it("closes the desktop popup from the X", async () => {
    asDesktop();
    render(<Services />);
    await userEvent.click(rowButton("Water Heaters"));
    await userEvent.click(screen.getByRole("button", { name: "Close details" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows the gas photo and clips", async () => {
    asDesktop();
    render(<Services />);
    await userEvent.click(rowButton("Gas Repairs"));

    const popup = within(screen.getByRole("dialog", { name: "Gas Repairs" }));
    expect(popup.getByAltText(/Row of gas meters/)).toBeInTheDocument();
    expect(popup.getAllByRole("button", { name: /^Show video/ })).toHaveLength(4);
  });

  it("still opens a service that has no photos", async () => {
    // Every service has photos today, so empty one for this test
    vi.spyOn(serviceMedia, "Gas Repairs", "get").mockReturnValue(undefined);
    asDesktop();
    render(<Services />);
    await userEvent.click(rowButton("Gas Repairs"));

    const popup = screen.getByRole("dialog", { name: "Gas Repairs" });
    expect(popup.querySelector("img, video")).toBeNull();
    expect(within(popup).getByRole("link", { name: /Call Angel/ })).toBeInTheDocument();
  });
});
