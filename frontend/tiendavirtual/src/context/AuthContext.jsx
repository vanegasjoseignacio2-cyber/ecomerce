// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Restaurar sesión al recargar la página
    useEffect(() => {
        const sesion = localStorage.getItem("sesionActiva");
        const datos = localStorage.getItem("usuario");
        if (sesion && datos) {
            try {
                setUsuario(JSON.parse(datos));
            } catch {
                localStorage.clear();
            }
        }
    }, []);

    const login = async (correo, password) => {
        setLoading(true);
        try {
            const response = await axios.post("http://localhost:8081/api/login", {
                correo,
                password,
            });

            const data = response.data;

            const usuarioConToken = {
                ...data.usuario,
                token: data.token,
            };

            localStorage.setItem("sesionActiva", "true");
            localStorage.setItem("token", data.token);
            localStorage.setItem("usuario", JSON.stringify(data.usuario));

            setUsuario(usuarioConToken);

            if (data.usuario.rol === "admin") {
                navigate("/admin");
            } else {
                navigate("/productos");
            }

        } catch (error) {
            if (error.response) {
                throw new Error(error.response.data.message || "Error al iniciar sesión");
            } else if (error.request) {
                throw new Error("No se pudo conectar con el servidor");
            } else {
                throw new Error("Error al procesar la solicitud");
            }
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem("sesionActiva");
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        setUsuario(null);
        navigate("/login");
    };

    /**
     * Actualiza los datos del usuario tanto en el estado del contexto
     * como en el localStorage, para que Navbar y demás componentes
     * reflejen los cambios sin recargar la página.
     *
     * @param {Object} nuevosDatos - Campos actualizados (correo, nombre, apellido, etc.)
     */
    const actualizarDatos = (nuevosDatos) => {
        const usuarioActualizado = { ...usuario, ...nuevosDatos };
        setUsuario(usuarioActualizado);
        localStorage.setItem("usuario", JSON.stringify(usuarioActualizado));
    };

    return (
        <AuthContext.Provider value={{ usuario, login, logout, loading, actualizarDatos }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth debe usarse dentro de un AuthProvider");
    }
    return context;
};