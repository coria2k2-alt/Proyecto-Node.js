import jwt from "jsonwebtoken";

// Usuario mockeado para validar credenciales en el login
const ADMIN_USER = {
  email: "admin@techlab.com",
  password: "admin123",
  role: "admin"
};

export const loginService = (email, password) => {
  if (email !== ADMIN_USER.email || password !== ADMIN_USER.password) {
    const error = new Error("Credenciales inválidas.");
    error.status = 401;
    throw error;
  }

  const token = jwt.sign(
    { email: ADMIN_USER.email, role: ADMIN_USER.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return token;
};