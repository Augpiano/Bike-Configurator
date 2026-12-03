import { NextFunction, Request, Response } from "express";
import { AppError, ErrorCode } from "../core/errors.js";
import { Role } from "../auth/types.js";

const requireRole = (role: Role) => {
    return (req: Request, _res: Response, next: NextFunction) => {
        if (!req.user || req.user.role !== role) {
            throw new AppError(403, ErrorCode.FORBIDDEN, "Access denied");
        }
    }
}

export default requireRole;