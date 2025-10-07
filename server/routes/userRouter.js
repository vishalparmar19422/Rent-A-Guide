import { Router } from "express";
import {signup} from    "../controllers/authController.js"


 const router = Router();


router.post("/auth/signup",signup);



export default router