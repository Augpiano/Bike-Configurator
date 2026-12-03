import pool from "../core/database.js";
import { UniqueViolationError } from "../core/errors.js";
import { Role, User } from "./types.js";

const mapRole = (role: string): Role => {
    switch (role) {
        case "admin":
            return Role.ADMIN;
        case "user":
        default:
            return Role.USER;
    };
}

const findByUsername = async (username: string): Promise<User | undefined> => {
    const query = 'SELECT username, hashed_password, role FROM users WHERE username=$1';
    const values = [username];
    const result = await pool.query(query, values);
    if (result.rows.length > 0) {
        return {
            username: result.rows[0].username,
            hashedPassword: result.rows[0].hashed_password,
            role: mapRole(result.rows[0].role)
        }
    }
}
const insert = async (user: User): Promise<User> => {
    try {
        const query ='INSERT INTO users (username, hashed_password, role) VALUES ($1, $2, $3) RETURNING *';
        const values = [user.username, user.hashedPassword, user.role];
        const result = await pool.query(query, values);
        return {
            username: result.rows[0].username,
            hashedPassword: result.rows[0].hashed_password,
            role: mapRole(result.rows[0].role)
        };
    } catch (err) {
        if (err instanceof Error && 'code' in err && err.code === '23505') throw new UniqueViolationError();
        throw err;
    }
}


const authRepository = {
    insert,
    findByUsername,
}

export default authRepository;