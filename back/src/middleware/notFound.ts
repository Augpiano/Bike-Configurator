import { Request, Response, NextFunction } from "express"
import { ErrorCode } from "../core/errors.js";

const notFound = (_req: Request, res: Response, next: NextFunction) => {
    res.status(404).json({
    error: {
        code: ErrorCode.NOT_FOUND,
        message: "This route does not exist."
    }
  })
};

export default notFound;