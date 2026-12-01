import { config } from "./config.js"
import { Pool } from 'pg';

export const pool = new Pool(config.database);

export default pool;