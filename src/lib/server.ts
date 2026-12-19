import { createServer, type Server } from "node:http";
import type { Handler, Interceptor } from "./handler.ts";

export interface RunServer {
  /** Application request handler. */
  readonly handler: Handler;

  /** Request interceptors (middleware). */
  readonly interceptors: Interceptor[];

  readonly port: number;
  readonly hostname: string;
}

export const runServer = (config: RunServer): Server => {
  const { handler, interceptors, port, hostname } = config;

  // Build the application by iteratively applying interceptors to the router.
  const app = interceptors.reduce((bundle, next) => next(bundle), handler);

  // Build the server by binding the application to a port.
  const server = createServer(app);
  server.listen(port, hostname);

  // Log on server start.
  server.once("listening", () => console.log(`listening on 0.0.0.0:${port}`));

  // Abort if requested port is unavailable.
  server.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      console.error(`port ${port} already in use`);
      process.exitCode = 1;
    } else {
      throw err;
    }
  });

  // Unbind application on process interrupt.
  process.on("SIGINT", () => {
    console.log("SIGINT received: closing http server");
    server.close(() => {
      console.log("http server closed");
    });
  });

  return server;
};
