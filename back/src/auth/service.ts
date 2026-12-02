import bcrypt from "bcryptjs";
import { Role, User } from "./types.js";
import { config } from "../core/config.js";
import authRepository from "./repository.js";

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

const authService = {
    bootstrapAdmin
}

export default authService;