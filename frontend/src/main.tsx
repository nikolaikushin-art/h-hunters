import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import { getRouter } from "./router";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/archivo/wght.css";
import "./styles.css";

// Prerendered pages link to ".../index.html"; the client router only knows clean paths,
// so normalise the address before the router reads it (prevents a 404 / error flash).
if (window.location.protocol !== "file:" && /\/index\.html$/.test(window.location.pathname)) {
  const clean = window.location.pathname.replace(/\/index\.html$/, "") || "/";
  window.history.replaceState(null, "", clean + window.location.search + window.location.hash);
}

const router = getRouter();

const rootElement = document.getElementById("root");
// Opened straight from disk (file://) the router cannot match paths, so keep the static page.
if (rootElement && window.location.protocol !== "file:") {
  // Pages are prerendered to static HTML for instant paint / SEO; the client
  // app then takes over the same container.
  rootElement.innerHTML = "";
  createRoot(rootElement).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}
