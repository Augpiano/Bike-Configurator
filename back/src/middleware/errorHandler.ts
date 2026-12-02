import { Request, Response, NextFunction } from "express"
import ErrorCode from "../core/errors.js";

const errorHandler = (err: Error, req: Request,res: Response, next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({
    error: {
        code: ErrorCode.INTERNAL_ERROR,
        message: "Internal Server Error"
    }
  })
};

export default errorHandler;