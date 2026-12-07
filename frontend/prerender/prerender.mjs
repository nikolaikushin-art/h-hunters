import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const { render } = await import(pathToFileURL(path.join(root, "prerender/out/entry-server.js")).href);
const tplPath = path.join(dist, "_template.html");
if (!fs.existsSync(tplPath)) fs.copyFileSync(path.join(dist, "index.html"), tplPath);
const template = fs.readFileSync(tplPath, "utf8");
const routes = JSON.parse(fs.readFileSync(path.join(root, "prerender/routes.json"), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const results = [];
for (const url of routes) {
  const { html, metas, links, notFound } = await render(url);
  const depth = url === "/" ? 0 : url.split("/").filter(Boolean).length;
  const prefix = depth === 0 ? "./" : "../".repeat(depth);
  // head tags are injected below; drop the copies React hoisted into the body markup
  const body = html
    .replace(/<title>[\s\S]*?<\/title>/g, "")
    .replace(/<meta\b[^>]*>/g, "")
    .replace(/<link\b[^>]*rel="canonical"[^>]*>/g, "");
  let out = template.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  // per-page head
  const title = [...metas].reverse().find((m) => m.title)?.title;
  if (title) out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  const extra = [];
  const seenKeys = new Set();
  for (const m of [...metas].reverse()) {
    if (m.title) continue;
    const key = m.name || m.property;
    if (key) { if (seenKeys.has(key)) continue; seenKeys.add(key); }
    if (m.name === "description") {
      out = out.replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(m.content)}" />`);
      continue;
    }
    const attrs = Object.entries(m).map(([k, v]) => `${k}="${esc(v)}"`).join(" ");
    extra.push(`<meta ${attrs} />`);
  }
  for (const l of links) {
    const attrs = Object.entries(l).map(([k, v]) => `${k}="${esc(v)}"`).join(" ");
    extra.push(`<link ${attrs} />`);
  }
  out = out.replace("</head>", `    ${extra.join("\n    ")}\n  </head>`);
  // make asset references relative so the page is self-locating
  out = out.replace(/(src|href)="\/(assets|favicon\.png|manifest\.webmanifest)/g, `$1="${prefix}$2`);
  // static-file portability: internal links and media resolve relative to this file
  out = out.replace(/\b(href|src|poster)="\/(?!\/)([^"]*)"/g, (m, attr, rest) => {
    const [pathPart, tail = ""] = rest.split(/(?=[?#])/);
    const clean = pathPart.replace(/\/$/, "");
    if (/\.[a-z0-9]+$/i.test(clean)) return `${attr}="${prefix}${clean}${tail}"`; // asset file
    return `${attr}="${prefix}${clean ? clean + "/" : ""}index.html${tail}"`; // page link
  });
  out = out.replace(/url\(\/(images|leadership)\//g, `url(${prefix}$1/`);
  if (url === "/web-it-consultancy") // client-side redirect route in the app -> static equivalent
    out = out.replace("</head>", `    <meta http-equiv="refresh" content="0;url=${prefix}people-hr-technology/index.html" />\n  </head>`);
  const file = url === "/" ? path.join(dist, "index.html") : path.join(dist, url, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  results.push({ url, notFound, bytes: out.length });
}
fs.renameSync(tplPath, path.join(dist, "spa.html")); // absolute-path SPA fallback for unknown URLs
fs.writeFileSync(path.join(root, "prerender/report.json"), JSON.stringify(results, null, 2));
const bad = results.filter((r) => r.notFound);
console.log(`prerendered ${results.length} pages; notFound: ${bad.length}`);
bad.forEach((b) => console.log("  404:", b.url));
