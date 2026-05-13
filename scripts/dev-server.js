const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const root = path.resolve(__dirname, "..");
const preferredPort = Number(process.env.PORT || 3000);

loadEnv(path.join(root, ".env.local"));

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

const server = http.createServer(async (request, response) => {
  applyCors(response);

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host}`);

  if (url.pathname.startsWith("/api/")) {
    await handleApi(url, request, response);
    return;
  }

  serveStatic(url, response);
});

startServer(preferredPort);

function startServer(port, attempts = 0) {
  server.once("error", (error) => {
    if (error.code === "EADDRINUSE" && attempts < 10 && !process.env.PORT) {
      const nextPort = port + 1;
      console.warn(`Port ${port} is busy; trying http://localhost:${nextPort}`);
      startServer(nextPort, attempts + 1);
      return;
    }

    throw error;
  });

  server.listen(port, () => {
    console.log(`MinePulse dev server running at http://localhost:${port}`);
  });
}

async function handleApi(url, request, response) {
  const routeName = url.pathname.replace(/^\/api\//, "");
  const routePath = path.join(root, "api", `${routeName}.js`);

  if (!fs.existsSync(routePath)) {
    sendJson(response, 404, { success: false, cause: "API route not found" });
    return;
  }

  delete require.cache[require.resolve(routePath)];
  const handler = require(routePath);
  const wrappedRequest = {
    ...request,
    query: Object.fromEntries(url.searchParams.entries()),
    headers: request.headers,
  };
  const wrappedResponse = createResponse(response);

  try {
    await handler(wrappedRequest, wrappedResponse);
  } catch (error) {
    sendJson(response, 500, { success: false, cause: error.message || "Local API route failed" });
  }
}

function serveStatic(url, response) {
  const safePath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const filePath = path.normalize(path.join(root, safePath));

  if (!filePath.startsWith(root)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    response.writeHead(404);
    response.end("Not found");
    return;
  }

  const ext = path.extname(filePath);
  response.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(response);
}

function applyCors(response) {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Dev-Hypixel-Key");
}

function createResponse(response) {
  return {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      sendJson(response, this.statusCode, data);
    },
  };
}

function sendJson(response, status, data) {
  if (response.headersSent) return;
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(data));
}

function loadEnv(filePath) {
  if (!fs.existsSync(filePath)) return;

  for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const index = trimmed.indexOf("=");
    if (index === -1) continue;
    const key = trimmed.slice(0, index).trim();
    const value = trimmed.slice(index + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}
