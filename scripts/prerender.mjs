// Runs after `vite build`: writes real HTML for every page, plus 404.html,
// sitemap.xml and robots.txt, into dist/.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import {
  pages,
  render,
  renderHead,
  SITE_URL,
} from "../node_modules/.prerender/entry-server.js";

const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");

for (const marker of ["<!--seo-->", "<!--app-->"]) {
  if (!template.includes(marker)) {
    throw new Error(`index.html is missing the ${marker} marker`);
  }
}

async function write(file, path) {
  const app = await render(path);
  const html = template
    .replace("<!--seo-->", () => renderHead(path))
    .replace("<!--app-->", () => app);
  const target = new URL(file, dist);
  await mkdir(dirname(target.pathname), { recursive: true });
  await writeFile(target, html);
}

// Flat files (blog/post.html) keep Netlify URLs free of a trailing slash.
for (const { path } of pages) {
  await write(path === "/" ? "index.html" : `${path.slice(1)}.html`, path);
}
await write("404.html", "/404");

const urls = pages.map(({ path, published }) => {
  const lastmod = published ? `<lastmod>${published}</lastmod>` : "";
  return `  <url><loc>${SITE_URL}${path}</loc>${lastmod}</url>`;
});
await writeFile(
  new URL("sitemap.xml", dist),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`
);
await writeFile(
  new URL("robots.txt", dist),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

console.log(`Prerendered ${pages.length} pages, 404, sitemap and robots.txt`);
