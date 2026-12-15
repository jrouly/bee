import express, { type Express } from "express";
import { runServer } from "./server.ts";
import helmet from "helmet";
import { serverError } from "./errors.ts";
import { waitForDrain } from "./drain.ts";

const app: Express = express();

app.use(helmet()); // Enable security headers.
app.disable("x-powered-by"); // Disable server version header.

// Bees.
app.get("/", async (req, res) => {
  res.writeHead(200, {
    Connection: "keep-alive",
    "Content-Type": "text/plain; charset=UTF-8",
    "Cache-Control": "no-cache, no-transform",
    "Transfer-Encoding": "chunked",
    Server: "oh my god it's full of bees",
  });
  res.flushHeaders();

  // response termination flag
  let closed = false;
  const onClose = () => (closed = true);

  res.once("close", onClose);

  try {
    while (!closed) {
      if (!res.write("🐝")) {
        await waitForDrain(res, onClose);
      }
    }
  } finally {
    res.off("close", onClose);
    if (!res.destroyed) res.end();
  }
});

app.use(serverError); // Register fall-thru error handler.

runServer(app, { port: 8080, hostname: "0.0.0.0" }); // Serve application.
