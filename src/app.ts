import { waitForDrain } from "./drain.ts";
import { runServer } from "./server.ts";
import type { IncomingMessage, ServerResponse } from "node:http";

const app = async (req: IncomingMessage, res: ServerResponse) => {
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
};

runServer(app, { port: 8080, hostname: "0.0.0.0" });
