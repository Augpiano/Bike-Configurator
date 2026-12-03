import jwt from 'jsonwebtoken';
import { config } from '../core/config.js';
import { AppError, ErrorCode } from '../core/errors.js';


export type UserPayload = {
    username: string;
    role: string;
}

const isUserPayload = (payload: unknown): payload is UserPayload => {
    if (typeof payload !== 'object' || payload === null) return false;
    return (
        'username' in payload &&
        typeof payload.username === 'string' &&
        'role' in payload &&
        typeof payload.role === 'string'
    );
}

export const signToken = (userPayload: UserPayload): string => {
    return jwt.sign(userPayload, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
}

export const verifyToken = (token: string): UserPayload => {
    try {
        const decodedToken = jwt.verify(token, config.jwt.secret);
        if (!isUserPayload(decodedToken)) {
            throw new AppError(401, ErrorCode.UNAUTHENTICATED, "Token is not valid");
        } 
        return decodedToken
    } catch (err) {
        if (err instanceof AppError) throw err;
        throw new AppError(401, ErrorCode.UNAUTHENTICATED, "Token is not valid");
    }
}