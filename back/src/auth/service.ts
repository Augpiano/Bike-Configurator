import bcrypt from "bcryptjs";
import { Role, UserJWT } from "./types.js";
import { config } from "../core/config.js";
import authRepository from "./repository.js";
import { AppError, ErrorCode, UniqueViolationError } from "../core/errors.js";
import { signToken } from "./token.js";

const hashPassword = async (password: string): Promise<string> => {
    return await bcrypt.hash(password, 10);
}

const bootstrapAdmin = async (): Promise<void> => {
    const { username, password } = config.admin;
    if (!username) {
        throw new Error("Admin username missing in config");
    }
    if (await authRepository.findByUsername(username)) return;
    if (!password) {
        throw new Error("Admin password missing in config");
    }
    const hashedPassword = await hashPassword(password);
    await authRepository.insert({ username, hashedPassword, role: Role.ADMIN});
}

const register = async (username: string, password: string): Promise<UserJWT> => {
    const hashedPassword = await hashPassword(password);
    const token = signToken({ username, role: Role.USER })
    try {
        const user = await authRepository.insert({ username, hashedPassword, role: Role.USER });
        return {token, ...user};
    } catch (err) {
        if (err instanceof UniqueViolationError) throw new AppError(409, ErrorCode.PSEUDO_TAKEN, "This pseudo is already taken");
        throw err;
    }
}

const login = async (username: string, password: string): Promise<UserJWT> => {
    const user = await authRepository.findByUsername(username);
    if (!user || !(await bcrypt.compare(password, user.hashedPassword))) {
        throw new AppError(401, ErrorCode.INVALID_CREDENTIALS, "Incorrect username or password");
    }
    const token = signToken({ username, role: user.role });
    return {token, ...user};
}

const authService = {
    bootstrapAdmin,
    register,
    login,
}

export default authService;