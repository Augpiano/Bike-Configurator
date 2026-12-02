import app from "./app.js";
import authService from "./auth/service.js";
import { config } from "./core/config.js"
import { pool } from "./core/database.js";
import { runMigrations } from "./core/migrate.js";


try {
    await runMigrations();
    await authService.bootstrapAdmin();
    const server = app.listen(config.port, () => {
        console.log(`Server is running on port ${config.port}`);
    });
    
    process.on("SIGTERM", () => {
        console.log("SIGTERM received. Closing server...");
        server.close(async () => {
            await pool.end();
            console.log("Server closed.");
            process.exit(0);
        });
    });
    
    process.on("SIGINT", () => {
        console.log("SIGINT received. Closing server...");
        server.close(async () => {
            await pool.end();
            console.log("Server closed.");
            process.exit(0);
        });
    });
} catch (err) {
    console.error("Application startup failed:", err);
    await pool.end();
    process.exit(1);
}
