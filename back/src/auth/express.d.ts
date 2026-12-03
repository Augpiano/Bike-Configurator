import type { UserPayload } from "./token.ts";

declare global {
    namespace Express {
        interface Request {
            user?: UserPayload;
        }
    }
}

export {};