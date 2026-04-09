// src/main.tsx
import React from "react";
import { createRoot } from "react-dom/client"; // 👈 Use named import, not default
import { CartProvider } from "./context/CartContext";
import App from "./App";
import "./index.css";

const root = createRoot(document.getElementById("root")!);
root.render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>,
);
