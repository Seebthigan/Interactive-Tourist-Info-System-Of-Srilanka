const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.argv[2] || process.env.PORT || 3333);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml"
};

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const name = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const filePath = path.resolve(root, name);

    if (!filePath.startsWith(root)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }

    fs.readFile(filePath, (error, data) => {
      if (error) {
        const isAppRoute = !path.extname(filePath) || url.pathname.endsWith("/");
        if (isAppRoute) {
          fs.readFile(path.join(root, "index.html"), (indexError, indexData) => {
            if (indexError) {
              res.writeHead(404);
              res.end("Not found");
              return;
            }
            res.writeHead(200, {
              "Content-Type": types[".html"],
              "Cache-Control": "no-store"
            });
            res.end(indexData);
          });
          return;
        }
        res.writeHead(404);
        res.end("Not found");
        return;
      }

      res.writeHead(200, {
        "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      res.end(data);
    });
  })
  .listen(port, "127.0.0.1", () => {
    console.log(`Sri Lankan Travel Explorer running at http://127.0.0.1:${port}`);
  });
