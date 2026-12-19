import type { IncomingMessage, ServerResponse } from "node:http";

export type Handler = (
  req: IncomingMessage,
  res: ServerResponse,
) => Promise<void>;

export type Interceptor = (next: Handler) => Handler;
