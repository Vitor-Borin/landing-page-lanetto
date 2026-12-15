import { readFile, writeFile } from "node:fs/promises";
import { jsonLd, llmsTxt, render } from "../dist-ssr/entry-server.js";

const fill = (html, marker, content) => {
  if (!html.includes(marker)) throw new Error(`Faltou ${marker} no index.html`);
  return html.replace(marker, () => content);
};

const data = JSON.stringify(jsonLd()).replaceAll("<", "\\u003c");

let html = await readFile("dist/index.html", "utf8");
html = fill(
  html,
  "<!--json-ld-->",
  `<script type="application/ld+json">${data}</script>`,
);
html = fill(html, "<!--app-html-->", render());

await writeFile("dist/index.html", html);
await writeFile("dist/llms.txt", llmsTxt());
