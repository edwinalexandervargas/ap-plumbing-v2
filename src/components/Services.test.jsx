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

afterEach(() => vi.unstubAllGlobals());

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

  it("swaps the large photo when a thumbnail is tapped", async () => {
    render(<Services />);
    await userEvent.click(rowButton("Water Heaters"));
    await userEvent.click(screen.getByRole("button", { name: /Show photo: Bradford White tank water heater in a closet/ }));

    expect(screen.getByAltText(/Bradford White.*closet/)).toBeInTheDocument();
    expect(screen.queryByAltText(/Navien tankless/)).not.toBeInTheDocument();
  });

  it("shows the drain repair before and after together in the desktop popup", async () => {
    asDesktop();
    render(<Services />);
    await userEvent.click(rowButton("Drain Repairs"));

    const popup = within(screen.getByRole("dialog", { name: "Drain Repairs" }));
    expect(popup.getByText("Before")).toBeInTheDocument();
    expect(popup.getByText("After")).toBeInTheDocument();
    expect(popup.getAllByRole("img", { name: /pipe/ })).toHaveLength(2);
  });

  it("still opens a service that has no photos", async () => {
    asDesktop();
    render(<Services />);
    await userEvent.click(rowButton("Gas Repairs"));

    const popup = screen.getByRole("dialog", { name: "Gas Repairs" });
    expect(popup.querySelector("img, video")).toBeNull();
    expect(within(popup).getByRole("link", { name: /Call for Service/ })).toBeInTheDocument();
  });
});
