export const enum ErrorCode{
    NOT_FOUND="NOT_FOUND",
    INTERNAL_ERROR="INTERNAL_ERROR",
    PSEUDO_TAKEN="PSEUDO_TAKEN",
    UNAUTHENTICATED="UNAUTHENTICATED",
    VALIDATION_ERROR="VALIDATION_ERROR",
    INVALID_CREDENTIALS="INVALID_CREDENTIALS",
    FORBIDDEN="FORBIDDEN",
}

export class AppError extends Error {
    constructor(readonly status: number, readonly code: ErrorCode, readonly message: string) { super(code); }
}

export class UniqueViolationError extends Error {};