export enum Role {
    ADMIN="admin",
    USER="user",
}

export type User = {
    username: string;
    hashedPassword: string;
    role: Role;
}

export type UserJWT = User & {
    token: string;
}