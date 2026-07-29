import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import "./index.css";
import { router } from "./router";
import theme from "./theme/theme";

import { WorkshopProvider } from "./context/WorkshopContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <WorkshopProvider>
        <RouterProvider router={router} />
      </WorkshopProvider>

    </ThemeProvider>
  </StrictMode>
);