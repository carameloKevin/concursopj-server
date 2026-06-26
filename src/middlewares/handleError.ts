import { Request, Response, NextFunction } from "express";

export function errorMiddleware(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const status = err.status || 500;

  console.log(`ERROR: ${err.message || "Error interno del servidor"}`);

  res.status(status).json({
    error: true,
    message: err.message || "Error interno del servidor",
  });
}
