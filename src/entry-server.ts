import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.tsx";

export { jsonLd, llmsTxt } from "./seo.ts";

export const render = () =>
  renderToString(createElement(StrictMode, null, createElement(App)));
