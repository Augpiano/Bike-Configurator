import { runner } from 'node-pg-migrate';
import { config } from './config.js';
import path from 'node:path';

export const runMigrations = async (): Promise<void> => {
    await runner({
        databaseUrl: config.database,
        dir: path.resolve(import.meta.dirname, '../../migrations'),
        direction: 'up',
        migrationsTable: 'schema_migrations',
        log: console.log,
    });
}