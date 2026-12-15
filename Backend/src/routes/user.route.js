import express from "express";
import verifyJWT from "../middleware/verifyJWT.js"
import {
    register,
    login,
    logout,
    getCurrentUser
} from "../controller/user.controller.js";



const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", verifyJWT, getCurrentUser);

export default router;