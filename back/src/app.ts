import express from 'express';
import helmet from 'helmet';
import logger from './middleware/logger.js';
import notFound from './middleware/notFound.js';
import sql from './core/database.js'

const app = express();

// Middlewares

app.use(helmet())
app.use(logger);

// Routes

// Temporary route to test Database connection
app.get("/", async (req, res) => {
    console.log("Start");
    const result = await sql`
        SELECT current_database()
    `;
    console.log("end");
    res.send(`The database name is: ${result[0].current_database}`);
});

// Health check

app.get("/health", (req, res) => {
    res.json({
        status: "ok"
    });
});

// Error Handling

app.use(notFound);

export default app;