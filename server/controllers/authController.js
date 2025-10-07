import prisma from "../prisma/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { generateTokens } from "../helpers/generateTokens.js";


export const signup = async (req, res) => {
   try {
    const { username, email, password } = req.body;

    // 1️⃣ Basic input validation
    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // 2️⃣ Check if user already exists (by email or username)
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ error: "User with this email or username already exists" });
    }

    // 3️⃣ Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create the new user
    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
      },
    });
    const { password: _, ...userWithoutPassword } = user;

  const {accessToken, refreshToken}  = generateTokens(userWithoutPassword)

    // 5️⃣ Send a clean response (hide password)
res.cookie("refresh_token",refreshToken , {
  httpOnly:true,
  secure:process.env.NODE_ENV === "production",
  sameSite:"lax",
  maxAge: 1000 * 60 * 60 *24 * 7,
  path:"/",
})
    res
      .status(201)  
      .json({ message: "User created successfully", user: userWithoutPassword , access_Token : accessToken });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


export const signin = async (req, res) => {
   try {
    const { username, password } = req.body;

    // 1️⃣ Basic input validation
    if (!username || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // 2️⃣ Check if user already exists (by email or username)
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (!existingUser) {
      return res
        .status(400)
        .json({ error: "User with this email or username dosen't exist" });
    }

    // 3️⃣ Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4️⃣ Create the new user
    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
      },
    });
    const { password: _, ...userWithoutPassword } = user;

  const {accessToken, refreshToken}  = generateTokens(userWithoutPassword)

    // 5️⃣ Send a clean response (hide password)
res.cookie("refresh_token",refreshToken , {
  httpOnly:true,
  secure:process.env.NODE_ENV === "production",
  sameSite:"lax",
  maxAge: 1000 * 60 * 60 *24 * 7,
  path:"/",
})
    res
      .status(201)  
      .json({ message: "User created successfully", user: userWithoutPassword , access_Token : accessToken });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
