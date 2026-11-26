import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, cpSync, readdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import http from "node:http";

const PORT = 4600;
const root = process.cwd();
const publicDir = resolve(root, ".output", "public");
const distDir = resolve(root, "dist");
const serverEntry = resolve(root, ".output", "server", "index.mjs");

function fetchUrl(path) {
  return new Promise((res, rej) => {
    http.get(`http://127.0.0.1:${PORT}${path}`, (response) => {
      let data = "";
      response.on("data", (chunk) => (data += chunk));
      response.on("end", () => res(data));
      response.on("error", rej);
    }).on("error", rej);
  });
}

async function main() {
  if (!existsSync(serverEntry)) {
    console.log("No server entry found at", serverEntry);
    return;
  }

  console.log("Starting temporary server for static prerender...");
  const child = spawn("node", [serverEntry], {
    env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1" },
    stdio: "ignore",
  });

  // Wait 1.5s for server to start
  await new Promise((r) => setTimeout(r, 1500));

  try {
    mkdirSync(publicDir, { recursive: true });
    mkdirSync(distDir, { recursive: true });

    const routes = ["/", "/courses", "/companies", "/dsa", "/ai-copilot", "/enterprise"];

    for (const route of routes) {
      try {
        const html = await fetchUrl(route);
        if (route === "/") {
          writeFileSync(join(publicDir, "index.html"), html, "utf-8");
          writeFileSync(join(publicDir, "404.html"), html, "utf-8");
          writeFileSync(join(distDir, "index.html"), html, "utf-8");
          writeFileSync(join(distDir, "404.html"), html, "utf-8");
        } else {
          const subPub = join(publicDir, route.replace(/^\//, ""));
          const subDist = join(distDir, route.replace(/^\//, ""));
          mkdirSync(subPub, { recursive: true });
          mkdirSync(subDist, { recursive: true });
          writeFileSync(join(subPub, "index.html"), html, "utf-8");
          writeFileSync(join(subDist, "index.html"), html, "utf-8");
        }
        console.log(`✓ Prerendered ${route} (${html.length} bytes)`);
      } catch (err) {
        console.warn(`Failed to prerender ${route}:`, err.message);
      }
    }

    // Sync all public assets to dist
    cpSync(publicDir, distDir, { recursive: true });
    console.log("✓ Synchronized static assets to dist/ and .output/public/");
  } finally {
    child.kill("SIGTERM");
  }
}

main().catch(console.error);
