import { SignOptions } from "jsonwebtoken";

const requiredEnv = (name: string): string => {
    const value = process.env[name];
    if (!value) {
        throw new Error("Missing required environment variable: ${name}");
    }
    return value;
}

export const config = {
    port: 3000,
    database: {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 5432,
        database: requiredEnv("DB_NAME"),
        user: requiredEnv("DB_USERNAME"),
        password: requiredEnv("DB_PASSWORD"),
        onnotice: () => {}
    },
    admin: {
        username: requiredEnv("APP_ADMIN_USERNAME"),
        password: requiredEnv("APP_ADMIN_PASSWORD")
    },
    jwt: {
        secret: requiredEnv("JWT_SECRET"),
        expiresIn: "1d" as SignOptions["expiresIn"]
    }
};