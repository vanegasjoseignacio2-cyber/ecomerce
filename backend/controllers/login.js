import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

// Iniciar sesión
export const loginUsuario = async (req, res) => {
    try {
        const { correo, password } = req.body;

        // Validar campos
        if (!correo || !password) {
            return res.status(400).json({ message: "Correo y contraseña son obligatorios" });
        }

        // Buscar usuario por correo
        const usuario = await User.findOne({ correo });
        if (!usuario) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        // Comparar contraseñas
        const passwordValida = await bcrypt.compare(password, usuario.password);
        if (!passwordValida) {
            return res.status(401).json({ message: "Contraseña incorrecta" });
        }

        //genaramos token JWT con el rol incluído
        const token = jwt.sign(
            {
                id: usuario._id,
                rol: usuario.rol,
            },
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        );

        // Si todo es correcto
        res.status(200).json({ message: "Inicio de sesión correcto",
            token,
            usuario:{
                id:usuario.userID,
                nombre:usuario.nombre,
                apellido:usuario.apellido,
                edad:usuario.edad,
                correo:usuario.correo,
                telefono:usuario.telefono,
                rol: usuario.rol
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error al iniciar sesión",
            error: error.message,
        });
    }
};
