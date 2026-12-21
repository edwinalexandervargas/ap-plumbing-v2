import { describe, expect, test } from "vitest";
import { render } from "@testing-library/react";
import Header from "./Header";
import Hero from "./Hero";
import Services from "./Services";
import Contact from "./Contact";
import Footer from "./Footer";
import { business } from "../lib/business";

const sections = {
  Header: <Header average="5.0" />,
  Hero: <Hero average="5.0" count={4} />,
  Services: <Services />,
  Contact: <Contact />,
  Footer: <Footer auth={{ isAdmin: false }} />,
};

describe("call links", () => {
  test.each(Object.keys(sections))("every call link in %s dials Angel's number", (name) => {
    const { container } = render(sections[name]);
    const links = container.querySelectorAll('a[href^="tel:"]');

    expect(links.length).toBeGreaterThan(0);
    links.forEach((link) => expect(link).toHaveAttribute("href", business.phoneHref));
  });
});
