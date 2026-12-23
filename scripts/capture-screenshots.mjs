#!/usr/bin/env node
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);
const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = join(__dirname, "..");
const outDir = join(rootDir, "site-output");
const shotDir = join(rootDir, "screenshots");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const server = http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url, "http://127.0.0.1");
    let p = decodeURIComponent(u.pathname);
    if (p.endsWith("/")) p += "index.html";
    const full = join(outDir, p);
    const data = await readFile(full);
    res.writeHead(200, { "Content-Type": MIME[extname(full)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

async function snap(route, filename) {
  const outPath = join(shotDir, filename);
  const url = `http://127.0.0.1:${port}${route}`;
  await execFileAsync("/usr/bin/google-chrome", [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--window-size=1280,900",
    "--virtual-time-budget=3000",
    `--screenshot=${outPath}`,
    url,
  ], { timeout: 30000 });
  const info = await stat(outPath);
  console.log(`Captured ${outPath} (${info.size} bytes)`);
}

try {
  await snap("/", "homepage-hero.png");
  await snap("/tools/security-triage/?profile=sme-micro&devices=mixed&budget=value", "triage-interactive.png");
} finally {
  await new Promise((resolve) => server.close(resolve));
}
