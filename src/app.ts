import { beeHandler } from "./service.ts";
import { pipeline } from "node:stream/promises";
import * as fs from "node:fs";
import {
  type Handler,
  type Interceptor,
  loggingInterceptor,
  runServer,
} from "@jrouly.io/lib-http";

const handler: Handler = async (req, res) => {
  if (req.url?.match(/favicon\.ico/)) {
    return await pipeline(fs.createReadStream("assets/favicon.ico"), res);
  }

  return await beeHandler(req, res);
};

const interceptors: Interceptor[] = [loggingInterceptor];

runServer({
  handler,
  interceptors,
  port: 8080,
  hostname: "0.0.0.0",
});
