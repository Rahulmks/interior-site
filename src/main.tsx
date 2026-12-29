// ============================================
// Entry Point - Spaciq Interiors
// Mounts the React application to the DOM.
// HelmetProvider enables react-helmet-async
// for SEO meta tags across all pages.
// ============================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/theme.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);
