import jwt from "jsonwebtoken"
 
export const generateTokens = (user) => {
  // 🔑 Create a short-lived Access Token
  const accessToken = jwt.sign(
    { userId: user.id, username: user.username },
    process.env.ACCESS_TOKEN_SECRET, // Use a separate secret
    { expiresIn: '15m' } // Expires in 15 minutes
  );

  // 🔄 Create a long-lived Refresh Token
  const refreshToken = jwt.sign(
    { userId: user.id }, // Minimal payload
    process.env.REFRESH_TOKEN_SECRET, // Use a separate secret
    { expiresIn: '7d' } // Expires in 7 days
  );

  return { accessToken, refreshToken };
};