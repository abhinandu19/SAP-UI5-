const http = require("http");
const fs = require("fs");
const path = require("path");

const root = process.cwd();
const port = 8080;
const host = "127.0.0.1";

const contentTypes = {
    ".css": "text/css",
    ".html": "text/html",
    ".js": "application/javascript",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".xml": "application/xml"
};

http.createServer((req, res) => {
    let requestPath = decodeURIComponent((req.url || "/").split("?")[0]);

    if (requestPath === "/") {
        requestPath = "/index.html";
    }

    const filePath = path.join(root, requestPath);

    if (!filePath.startsWith(root)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
    }

    fs.readFile(filePath, (error, data) => {
        if (error) {
            res.writeHead(404);
            res.end("Not found");
            return;
        }

        res.writeHead(200, {
            "Content-Type": contentTypes[path.extname(filePath)] || "text/plain"
        });
        res.end(data);
    });
}).listen(port, host, () => {
    console.log(`Preview server running at http://${host}:${port}`);
});
