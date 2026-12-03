import { Request, Response, NextFunction } from "express"
import { AppError, ErrorCode } from "../core/errors.js";

const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message
      }
    })
    return;
  }
  console.error(err);
  res.status(500).json({
    error: {
        code: ErrorCode.INTERNAL_ERROR,
        message: "Internal Server Error"
    }
  })
};

export default errorHandler;