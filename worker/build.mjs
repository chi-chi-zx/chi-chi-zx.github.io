import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";

const assetDirectory = new URL("../dist/", import.meta.url);
const types = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  jpg: "image/jpeg",
  woff2: "font/woff2",
  svg: "image/svg+xml",
  json: "application/json; charset=utf-8",
  txt: "text/plain; charset=utf-8",
};
const files = {};
for (const name of await readdir(assetDirectory, { recursive: true })) {
  const assetPath = name.replaceAll("\\", "/");
  if (assetPath.startsWith("server/") || assetPath.startsWith(".openai/")) continue;
  const extension = assetPath.slice(assetPath.lastIndexOf(".") + 1);
  if (!Object.hasOwn(types, extension)) continue;
  const contents = await readFile(new URL(assetPath, assetDirectory));
  files["/" + assetPath] = [types[extension], contents.toString("base64")];
}
const source = await readFile(new URL("index.js", import.meta.url), "utf8");
const bundle = `const files = ${JSON.stringify(files)};\n${source}`;
const moduleUrl = "data:text/javascript;base64," + Buffer.from(bundle).toString("base64");
const built = await import(moduleUrl);
if (typeof built.default?.fetch !== "function") throw new Error("Expected a Worker fetch handler.");
await mkdir(new URL("server/", assetDirectory), { recursive: true });
await writeFile(new URL("server/index.js", assetDirectory), bundle);
console.log(`Built Worker with ${Object.keys(files).length} local assets.`);
