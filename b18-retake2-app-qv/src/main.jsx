import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App.jsx";
import "./App.css";
import { BrowserRouter } from "react-router";

/*
  INSTRUCTION:
  - Import BrowserRouter from "react-router"
    (the react-router package is already installed by npm install)
  - Wrap the App component in BrowserRouter so that routing works in the
    whole app

  Bootstrap's CSS is loaded above, so you can use Bootstrap classes
  (container, form-control, form-select, list-group, card, pagination, ...)
  anywhere.
*/
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
