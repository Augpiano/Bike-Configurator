import express from 'express';
import helmet from 'helmet';
import logger from './middleware/logger.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';
import authRoutes from './auth/router.js'
import dotenv from 'dotenv';

dotenv.config({path: "../.env"});

const app = express();

// Middlewares

app.use(helmet());
app.use(express.json());
app.use(logger);

// Routes

app.use("/auth", authRoutes);

// Health check

app.get("/health", (req, res) => {
    res.json({
        status: "ok"
    });
});

// Error Handling

app.use(notFound);

app.use(errorHandler);

export default app;