import type { Express } from "express";
import type { Server } from "node:http";

export interface RunServer {
  readonly port: number;
  readonly hostname: string;
}

export const runServer = (app: Express, config: RunServer): Server => {
  const { port, hostname } = config;

  const server = app.listen(port, hostname);

  server.once("listening", () => {
    console.log(`listening on 0.0.0.0:${port}`);
  });

  server.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      console.error(`port ${port} already in use`);
      process.exitCode = 1;
    } else {
      throw err;
    }
  });

  process.on("SIGINT", () => {
    console.log("SIGTERM received: closing http server");
    server.close(() => {
      console.log("http server closed");
    });
  });

  return server;
};
