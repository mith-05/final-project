/*
  main.tsx
  Responsible: All
*/

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css"; // removed the global css styling import and replaced it with index.css which has the styling followed across the rest of the pages

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
