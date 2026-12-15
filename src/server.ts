import {
  createServer,
  type IncomingMessage,
  type Server,
  type ServerResponse,
} from "node:http";

export interface RunServer {
  readonly port: number;
  readonly hostname: string;
}

export const runServer = <T>(
  app: (req: IncomingMessage, res: ServerResponse) => T,
  config: RunServer,
): Server => {
  const { port, hostname } = config;

  const server = createServer(app);

  server.listen(port, hostname);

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
    console.log("SIGINT received: closing http server");
    server.close(() => {
      console.log("http server closed");
    });
  });

  return server;
};
