import { beeHandler } from "./service.ts";
import type { Handler, Interceptor } from "./lib/handler.ts";
import { loggingInterceptor } from "./lib/interceptors/logging.ts";
import { runServer } from "./lib/server.ts";

const handler: Handler = async (req, res) => {
  return await beeHandler(req, res);
};

const interceptors: Interceptor[] = [loggingInterceptor];

runServer({
  handler,
  interceptors,
  port: 8080,
  hostname: "0.0.0.0",
});
