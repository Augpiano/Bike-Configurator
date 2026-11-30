import { Request, Response, NextFunction } from "express"

const notFound = (req: Request, res: Response, next: NextFunction) => {
    res.status(404).send("This route does not exist.")
};

export default notFound;