import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
// Supports weights 100-900
// import "@fontsource-variable/roboto";
import "@fontsource/poppins";
import { routes } from "./routes";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routes)} />
  </StrictMode>
);

// Production pages are prerendered; the dev server starts with an empty root.
if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
