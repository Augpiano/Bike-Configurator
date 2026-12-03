import { Request, Response, NextFunction } from "express";
import { AppError, ErrorCode } from "../core/errors.js";
import { ZodType } from "zod";

export const validateBody = <T>(schema: ZodType<T>) => {
    return (req: Request, _res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            throw new AppError(400, ErrorCode.VALIDATION_ERROR, "Invalid request body");
        }
        req.body = result.data;
        next();
    };
};
