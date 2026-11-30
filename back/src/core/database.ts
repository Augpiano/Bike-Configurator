import { config } from "./config.js"
import postgres from 'postgres'

const sql = postgres(config.database);


export default sql;