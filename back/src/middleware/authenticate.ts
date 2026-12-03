import { NextFunction, Request, Response } from "express";
import { AppError, ErrorCode } from "../core/errors.js";
import { verifyToken } from "../auth/token.js";

const authenticate = (req: Request, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new AppError(401, ErrorCode.UNAUTHENTICATED, "No token Provided");
    }

    const token = authHeader.split(" ")[1];

    // TODO: Add token blacklisting verification

    const decoded = verifyToken(token);

    req.user = decoded;
    next();
}

export default authenticate;