import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { config } from "@fortawesome/fontawesome-svg-core";
import App from "./App.jsx";

config.autoAddCss = false

// Used only at build time: renders the page to HTML so visitors see it before any JavaScript runs.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
