import z from 'zod';

export const registerSchema = z.object({
    pseudo: z.string().trim().min(3).max(20).regex(/^[a-zA-Z0-9_-]+$/),
    password: z.string().min(10).max(128)
}).strict();

export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
    pseudo: z.string().trim().min(3).max(20).regex(/^[a-zA-Z0-9_-]+$/),
    password: z.string().min(10).max(128)
}).strict();

export type LoginInput = z.infer<typeof loginSchema>;

export const meSchema = z.object({}).strict();

export type meSchema = z.infer<typeof meSchema>;