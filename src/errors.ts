import { type NextFunction, type Request, type Response } from "express";

export const serverError = (
  err: unknown,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction,
) => {
  console.error(err);
  res.status(500).send("oopsie poopsie");
};
