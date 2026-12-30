import React from "react";

import ReactDOM from "react-dom/client";

import { HelmetProvider } from "react-helmet-async";

import App from "./App";

import "./assets/styles/main.css";
import "./assets/styles/pages.css";
import "./assets/styles/mobile.css";

const savedLanguage = localStorage.getItem("language") || "ar";
document.documentElement.lang = savedLanguage;
document.documentElement.dir = savedLanguage === "ar" ? "rtl" : "ltr";

ReactDOM.createRoot(document.getElementById("root")).render(
    <HelmetProvider>
        <React.StrictMode>
            <App />
        </React.StrictMode>
    </HelmetProvider>,
);
