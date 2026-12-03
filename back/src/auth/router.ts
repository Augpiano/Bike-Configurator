import { Router } from "express"
import authService from "./service.js";
import { validateBody } from "../middleware/validate.js";
import { LoginInput, loginSchema, meSchema, RegisterInput, registerSchema } from "./schemas.js";
import authenticate from "../middleware/authenticate.js";

const router = Router();

router.post("/register", validateBody(registerSchema), async (req, res) => {
    const { pseudo, password} = req.body as RegisterInput;
    const user = await authService.register(pseudo, password);
    if (!user) return
    res.status(201).json({ pseudo: user.username, user_token: user.token, role: user.role})
})

router.post("/login", validateBody(loginSchema), async (req, res) => {
    const { pseudo, password} = req.body as LoginInput;
    const user = await authService.login(pseudo, password);
    if (!user) return
    res.status(200).json({ pseudo: user.username, user_token: user.token, role: user.role})
})

router.get("/auth/me", validateBody(meSchema), authenticate, (req, res) => {
    const user = req.user;
    res.status(200).json({ pseudo: user?.username, role: user?.role});
})

// TODO: router.post("/logout") when adding token blacklisting

export default router;