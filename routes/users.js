import { Router } from "express";

import {registerUser,loginUser} from "../controllers/user.controller.js"

const router = Router();

router.post("/login",loginUser);
router.post("/signup",registerUser);


export default router;