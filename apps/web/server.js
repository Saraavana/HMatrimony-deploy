const http = require("http");
const next = require("next");

const mode = process.argv[2] || "dev";
const dev = mode === "dev";
const hostname = process.env.HOSTNAME || "127.0.0.1";
const port = Number(process.env.PORT || 6001);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    http
      .createServer((req, res) => handle(req, res))
      .listen(port, hostname, () => {
        console.log(`> Ready on http://localhost:${port}`);
      });
  })
  .catch((error) => {
    console.error("Failed to start Halal Interactions server:", error);
    process.exit(1);
  });
