import { Request, Response, NextFunction } from "express";

const logger = (req: Request, res: Response, next: NextFunction) => {
    const { method, url } = req;
    const date = new Date().toISOString();
    res.on("finish", () => {
        console.log(`${date}: ${method} ${url} ${res.statusCode}`);
    });
    next();
};

export default logger;