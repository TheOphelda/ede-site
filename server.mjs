import fs from "node:fs";
import path from "node:path";
import { createServer } from "node:http";
import { parse } from "node:url";
import next from "next";

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = Number(process.env.PORT || 3000);
const publicDir = path.join(process.cwd(), "public");

const mimeByExt = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "image/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".pdf": "application/pdf",
};

function contentType(filePath) {
  return mimeByExt[path.extname(filePath).toLowerCase()] || "application/octet-stream";
}

/** Ancien miroir Drupal : uniquement médias et assets statiques. */
function isLegacyStaticAsset(pathname) {
  const p = pathname.split("?")[0];
  if (/\.(css|js|png|jpe?g|gif|webp|svg|ico|woff2?|ttf|pdf)$/i.test(p)) return true;
  return (
    p.startsWith("/system/") ||
    p.startsWith("/sites/") ||
    p.startsWith("/themes/") ||
    p.startsWith("/core/") ||
    p.startsWith("/modules/") ||
    p.startsWith("/profiles/")
  );
}

function resolveDrupalAsset(cleanPath) {
  const absolute = path.join(publicDir, cleanPath.replace(/^\//, ""));
  if (fs.existsSync(absolute) && fs.statSync(absolute).isFile()) {
    return absolute;
  }

  const dir = path.dirname(absolute);
  const base = path.basename(absolute);
  const stem = base.includes(".") ? base.slice(0, base.lastIndexOf(".")) : base;

  if (!fs.existsSync(dir)) return null;

  const candidates = fs
    .readdirSync(dir)
    .filter((name) => name === base || name.startsWith(`${stem}__`) || name.startsWith(`${stem}.`))
    .sort();

  for (const name of candidates) {
    const candidate = path.join(dir, name);
    if (fs.statSync(candidate).isFile()) return candidate;
  }

  return null;
}

function sendFile(res, filePath) {
  res.statusCode = 200;
  res.setHeader("Content-Type", contentType(filePath));
  fs.createReadStream(filePath).pipe(res);
}

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url || "/", true);
      const pathname = parsedUrl.pathname || "/";

      if (isLegacyStaticAsset(pathname)) {
        const file = resolveDrupalAsset(pathname);
        if (file) {
          sendFile(res, file);
          return;
        }
      }

      await handle(req, res, parsedUrl);
    } catch (error) {
      console.error(error);
      res.statusCode = 500;
      res.end("internal server error");
    }
  }).listen(port, () => {
    console.log(`> EDE refonte — http://${hostname}:${port}/fr`);
    console.log(`> Assets legacy : ${publicDir}`);
  });
});
