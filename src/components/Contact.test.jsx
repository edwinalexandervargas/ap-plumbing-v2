import { beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import emailjs from "@emailjs/browser";
import Contact from "./Contact";

// Never send real emails from tests: replace EmailJS with a fake we control
vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));

const nameBox = () => screen.getByPlaceholderText("John Doe");
const phoneBox = () => screen.getByPlaceholderText("(323) 000-0000");
const messageBox = () => screen.getByPlaceholderText(/Describe the issue/);
const sendButton = () => screen.getByRole("button", { name: /Send Free Quote Request|Sending/ });

async function fillForm({ name = "Maria Lopez", phone = "6265551234", message = "Kitchen sink is leaking" } = {}) {
  if (name) await userEvent.type(nameBox(), name);
  if (phone) await userEvent.type(phoneBox(), phone);
  if (message) await userEvent.type(messageBox(), message);
}

beforeEach(() => {
  emailjs.sendForm.mockReset();
  emailjs.sendForm.mockResolvedValue({ status: 200 });
});

describe("quote form", () => {
  test("formats the phone number as it's typed", async () => {
    render(<Contact />);
    await userEvent.type(phoneBox(), "6265551234");
    expect(phoneBox()).toHaveValue("(626) 555-1234");
  });

  test("a name that's only spaces is rejected, and nothing is sent", async () => {
    render(<Contact />);
    await fillForm({ name: "   " });
    await userEvent.click(sendButton());

    expect(screen.getByText("Enter your name.")).toBeInTheDocument();
    expect(nameBox()).toHaveAttribute("aria-invalid", "true");
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  test("a phone number that's too short is rejected, and nothing is sent", async () => {
    render(<Contact />);
    await fillForm({ phone: "626555" });
    await userEvent.click(sendButton());

    expect(screen.getByText("Enter a 10-digit phone number.")).toBeInTheDocument();
    expect(phoneBox()).toHaveFocus();
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  test("the error goes away once they start fixing the field", async () => {
    render(<Contact />);
    await fillForm({ phone: "626555" });
    await userEvent.click(sendButton());
    await userEvent.type(phoneBox(), "1");

    expect(screen.queryByText("Enter a 10-digit phone number.")).not.toBeInTheDocument();
  });

  test("a valid request is sent once, shows the thank-you message and clears the form", async () => {
    render(<Contact />);
    await fillForm();
    await userEvent.click(sendButton());

    expect(await screen.findByText(/Thanks for the message/)).toBeInTheDocument();
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
    expect(nameBox()).toHaveValue("");
    expect(messageBox()).toHaveValue("");
  });

  test("sends the fields the email template expects, with the name trimmed", async () => {
    let sent;
    emailjs.sendForm.mockImplementation((_service, _template, form) => {
      sent = Object.fromEntries(new FormData(form)); // capture before the form is cleared
      return Promise.resolve({ status: 200 });
    });
    render(<Contact />);
    await fillForm({ name: "  Maria Lopez  " });
    await userEvent.type(screen.getByPlaceholderText("john@example.com"), "maria@example.com");
    await userEvent.click(sendButton());
    await screen.findByText(/Thanks for the message/);

    expect(sent).toEqual({
      user_name: "Maria Lopez",
      user_phone: "(626) 555-1234",
      user_email: "maria@example.com",
      service: "",
      message: "Kitchen sink is leaking",
    });
  });

  test("if sending fails, it shows an error and keeps what they typed", async () => {
    emailjs.sendForm.mockRejectedValue(new Error("EmailJS is down"));
    render(<Contact />);
    await fillForm();
    await userEvent.click(sendButton());

    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument();
    expect(nameBox()).toHaveValue("Maria Lopez");
    expect(phoneBox()).toHaveValue("(626) 555-1234");
    expect(messageBox()).toHaveValue("Kitchen sink is leaking");
  });

  test("double-clicking Send only sends one request", async () => {
    let finish;
    emailjs.sendForm.mockReturnValue(new Promise((resolve) => (finish = resolve)));
    render(<Contact />);
    await fillForm();

    await userEvent.dblClick(sendButton());
    expect(sendButton()).toBeDisabled();
    expect(sendButton()).toHaveTextContent("Sending…");

    finish({ status: 200 });
    await screen.findByText(/Thanks for the message/);
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
  });

  test("the chosen service is included in the request", async () => {
    let sent;
    emailjs.sendForm.mockImplementation((_service, _template, form) => {
      sent = Object.fromEntries(new FormData(form));
      return Promise.resolve({ status: 200 });
    });
    render(<Contact />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByRole("option", { name: "Water Heaters" }));
    await fillForm();
    await userEvent.click(sendButton());
    await screen.findByText(/Thanks for the message/);

    expect(sent.service).toBe("Water Heaters");
  });
});
