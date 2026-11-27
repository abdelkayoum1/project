
import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    // 1. الحصول على Token من Headers
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. Token is required"
      });
    }
   

    // 2. استخراج Token
    const token = authHeader.split(" ")[1];

    // 3. التحقق من Token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // 4. حفظ معلومات المستخدم داخل Request
    req.user = decoded;

    // 5. السماح بمتابعة الطلب
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};
