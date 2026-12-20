import fs from "node:fs/promises";
import path from "node:path";
import { getPageMeta, pagePaths } from "./src/data/pageMeta.js";

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// data-rh lets react-helmet-async replace these tags instead of adding duplicates.
const renderHead = ({ title, tags }) =>
  [
    `<title>${escapeHtml(title)}</title>`,
    ...tags.map((tag) => {
      const attributes = Object.entries(tag).map(([key, value]) => `${key}="${escapeHtml(value)}"`);
      return `<meta data-rh="true" ${attributes.join(" ")} />`;
    }),
  ].join("\n  ");

// Writes one HTML file per route, because link-preview crawlers do not run JavaScript.
export const prerenderMeta = () => ({
  name: "prerender-meta",
  apply: "build",
  async writeBundle({ dir }) {
    const template = await fs.readFile(path.join(dir, "index.html"), "utf8");
    const titlePattern = /<title>[^<]*<\/title>/;
    if (!titlePattern.test(template)) throw new Error("index.html needs a <title> to replace");

    for (const page of pagePaths) {
      const file = path.join(dir, page, "index.html");
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, template.replace(titlePattern, () => renderHead(getPageMeta(page))));
    }
  },
});
