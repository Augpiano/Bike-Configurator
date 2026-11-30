import app from "./app.js";
import { config } from "./core/config.js"
import sql from "./core/database.js";

const server = app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});

process.on("SIGTERM", () => {
    console.log("SIGTERM received. Closing server...");
    server.close(() => {
        console.log("Server closed.");
        process.exit(0);
    });
});

process.on("SIGINT", () => {
    console.log("SIGINT received. Closing server...");
    sql.end();
    server.close(() => {
        console.log("Server closed.");
        process.exit(0);
    });
});