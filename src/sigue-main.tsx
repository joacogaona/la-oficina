import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { SiguePage } from "./features/sigue/SiguePage";
import "./styles.css";
import { medir } from "./vercel";

const root = document.getElementById("root")!;
const page = <StrictMode><SiguePage /></StrictMode>;
// The build pre-renders the page into #root (scripts/prerender.mjs); the dev server serves it empty.
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
medir();
