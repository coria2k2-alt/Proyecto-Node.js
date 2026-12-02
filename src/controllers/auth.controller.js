import { loginService } from "../services/auth.service.js";

export const login = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Debes enviar email y password en el cuerpo de la petición."
      });
    }

    const token = loginService(email, password);

    return res.status(200).json({
      mensaje: "Autenticación exitosa",
      token: `Bearer ${token}`
    });
  } catch (error) {
    const statusCode = error.status || 500;
    return res.status(statusCode).json({
      error: error.message
    });
  }
};