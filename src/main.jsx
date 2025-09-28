import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "@fontsource-variable/montserrat";
import MainContext from "./context/MainContext.jsx";
import "./i18n";

createRoot(document.getElementById("root")).render(
  <MainContext>
    <App />
  </MainContext>
);
