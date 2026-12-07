// Puts the rendered page into dist/index.html. The browser shows that HTML straight away,
// then React takes it over (hydrates) instead of building the page from nothing.
import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const htmlPath = `${root}dist/index.html`;
const { render } = await import(`${root}dist-ssr/entry-server.js`);

const template = await readFile(htmlPath, "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("index.html is missing <!--app-html-->");
await writeFile(htmlPath, template.replace("<!--app-html-->", render()));
await rm(`${root}dist-ssr`, { recursive: true, force: true });
console.log("Prerendered dist/index.html");
