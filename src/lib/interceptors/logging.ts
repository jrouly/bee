import type { Interceptor } from "../handler.ts";

export const loggingInterceptor: Interceptor = (next) => async (req, res) => {
  const start = Date.now();

  try {
    await next(req, res);
  } finally {
    const segments = [
      `duration=${Date.now() - start}ms`,
      `ip=${req.socket.remoteAddress}`,
      `method=${req.method}`,
      `status=${res.statusCode}`,
      `url=${req.url}`,
      `userAgent="${req.headers["user-agent"]}"`,
    ];
    console.log(segments.join(" "));
  }
};
