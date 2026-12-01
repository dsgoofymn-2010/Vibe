import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const output = fileURLToPath(new URL("../out/", import.meta.url));
const port = Number(process.env.PORT || 4173);
const files = new Map();
const mime = {
  css: "text/css", html: "text/html", js: "text/javascript", json: "application/json",
  txt: "text/plain", jpg: "image/jpeg", png: "image/png", webp: "image/webp",
  ico: "image/x-icon", svg: "image/svg+xml", woff2: "font/woff2"
};

async function indexDirectory(directory, prefix = "") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    const route = prefix + "/" + entry.name;
    if (entry.isDirectory()) await indexDirectory(path, route);
    if (entry.isFile()) files.set(route, path);
  }
}

try {
  await indexDirectory(output);
  if (!files.has("/index.html")) throw new Error("Missing homepage");
} catch {
  console.error("Build the website with npm run build before starting the preview.");
  process.exit(1);
}

const server = createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  const path = files.get(pathname === "/" ? "/index.html" : pathname);
  if (!path) {
    response.writeHead(404).end("Page not found");
    return;
  }
  response.writeHead(200, {
    "Content-Type": mime[path.split(".").at(-1)] || "application/octet-stream",
    "X-Robots-Tag": "noindex, nofollow"
  });
  if (request.method === "HEAD") response.end();
  else createReadStream(path).on("error", () => response.destroy()).pipe(response);
});

server.on("error", error => {
  console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, "127.0.0.1", () => console.log("Presentation ready at http://127.0.0.1:" + port));
