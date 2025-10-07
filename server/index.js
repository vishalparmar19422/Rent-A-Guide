import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Port } from "./constants/port.js";
import userRouter from "./routes/userRouter.js"
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();

app.use(express.json());

app.use(cors());
app.use(cookieParser())
app.get("/test",(req,res)=>{
    res.send("test success server is live ");
})

app.use("/api/v1/user",userRouter)

app.listen(Port,()=>{
    console.log(`Server is Live at : http://localhost:${Port}`)
})