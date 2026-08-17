import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const browser = path.join(dist, "angular", "browser");
const client = path.join(dist, "client");
const server = path.join(dist, "server");
const manifestDir = path.join(dist, ".openai");

await rm(client, { recursive: true, force: true });
await mkdir(client, { recursive: true });
await mkdir(server, { recursive: true });
await mkdir(manifestDir, { recursive: true });
await cp(browser, client, { recursive: true });

const workerSource = `const SPA_ROUTES = new Set([
  "/", "/about", "/our-work", "/stories", "/donate", "/transparency",
  "/volunteer", "/contact", "/privacy", "/terms"
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!env?.ASSETS?.fetch) {
      return new Response("HopeHands Foundation site assets are not configured.", { status: 503 });
    }

    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404 || !SPA_ROUTES.has(url.pathname)) return response;

    const indexRequest = new Request(new URL("/index.html", url), request);
    return env.ASSETS.fetch(indexRequest);
  }
};
`;

await writeFile(path.join(server, "index.js"), workerSource, "utf8");
const manifest = await readFile(path.join(root, ".openai", "hosting.json"), "utf8");
await writeFile(path.join(manifestDir, "hosting.json"), manifest, "utf8");

console.log("Packaged Angular browser files and Sites worker.");
