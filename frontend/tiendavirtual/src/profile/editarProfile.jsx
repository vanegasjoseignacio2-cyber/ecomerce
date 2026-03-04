// src/components/pages/EditarPerfil.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
    Mail, User, Phone, Calendar,
    Check, XCircle, Trash2, Loader2,
    CheckCircle2, AlertCircle, AlertTriangle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext"; 

// ─── Constantes ───────────────────────────────────────────────────────────────
const API_BASE = "https://ecomercej.onrender.com/api/perfil";

// ─── Variantes de animación ───────────────────────────────────────────────────
const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
    }),
};

// ─── Toast ────────────────────────────────────────────────────────────────────
function Toast({ message, type }) {
    const colors = { success: "bg-green-600", error: "bg-red-600", info: "bg-blue-600" };
    const Icon = type === "success" ? CheckCircle2 : AlertCircle;

    return (
        <motion.div
            initial={{ opacity: 0, x: 80, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl text-white text-sm font-semibold ${colors[type]}`}
        >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {message}
        </motion.div>
    );
}

// ─── Modal de confirmación ────────────────────────────────────────────────────
function ConfirmModal({ onConfirm, onCancel }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
            <motion.div
                initial={{ scale: 0.88, opacity: 0, y: 24 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.88, opacity: 0, y: 24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full mx-4 text-center"
            >
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-5">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">¿Eliminar cuenta?</h3>
                <p className="text-gray-500 text-sm mb-7">
                    Esta acción es <span className="font-semibold text-red-600">permanente</span> y no se
                    puede deshacer. Perderás todos tus datos.
                </p>
                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition"
                    >
                        Sí, eliminar
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

// ─── Campo de formulario ──────────────────────────────────────────────────────
function InputField({ label, icon: Icon, animIndex, ...props }) {
    return (
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={animIndex}>
            <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <input
                    {...props}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl bg-white text-gray-700
                               focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
            </div>
        </motion.div>
    );
}

// ─── Componente principal ─────────────────────────────────────────────────────
export default function EditarPerfil() {
    const navigate = useNavigate();

    // ✅ Usa el contexto — fuente de verdad única
    const { usuario: sesion, logout, actualizarDatos } = useAuth();

    const [form, setForm] = useState({
        email: "",
        nombre: "",
        apellido: "",
        edad: "",
        telefono: "",
    });

    const [loadingPerfil, setLoadingPerfil] = useState(true);
    const [saving, setSaving]               = useState(false);
    const [deleting, setDeleting]           = useState(false);
    const [showConfirm, setShowConfirm]     = useState(false);
    const [toast, setToast]                 = useState(null);

    // ── Guard: si no hay sesión, redirigir ────────────────────────────────────
    useEffect(() => {
        if (!sesion) {
            navigate("/login", { replace: true });
        }
    }, [sesion]);

    // ── Cargar perfil completo desde el backend ───────────────────────────────
    useEffect(() => {
        if (!sesion?.correo) return;

        const cargar = async () => {
            try {
                const { data } = await axios.post(`${API_BASE}/obtener`, {
                    email: sesion.correo,
                });

                const u = data.usuario;

                // ── DEBUG: log del objeto que devuelve el backend ─────────────
                console.log("[EditarPerfil] Perfil cargado:", u);

                // ✅ Todo como string — el backend puede devolver números (ej: telefono, edad)
                setForm({
                    email:    String(u?.correo    ?? sesion.correo),
                    nombre:   String(u?.nombre    ?? ""),
                    apellido: String(u?.apellido  ?? ""),
                    edad:     String(u?.edad      ?? ""),
                    telefono: String(u?.telefono  ?? ""),
                });
            } catch (err) {
                console.error("[EditarPerfil] Error al cargar perfil:", err);
                mostrarToast(
                    err.response?.data?.message || "Error al cargar los datos",
                    "error"
                );
            } finally {
                setLoadingPerfil(false);
            }
        };

        cargar();
    }, [sesion]);

    // ── Helpers ───────────────────────────────────────────────────────────────
    const mostrarToast = (message, type = "success") => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3500);
    };

    const avatar =
        `${form.nombre[0] || ""}${form.apellido[0] || ""}`.toUpperCase() || "U";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    // ── Guardar cambios ───────────────────────────────────────────────────────
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validaciones frontend
        if (!form.email?.includes("@")) {
            mostrarToast("Debes ingresar un correo válido", "error");
            return;
        }
        if (!form.nombre.trim() || !form.apellido.trim()) {
            mostrarToast("El nombre y apellido son obligatorios", "error");
            return;
        }
        const edadNum = parseInt(form.edad, 10);
        if (isNaN(edadNum) || edadNum < 1 || edadNum > 120) {
            mostrarToast("La edad debe ser un número entre 1 y 120", "error");
            return;
        }
        if (!form.telefono.trim()) {
            mostrarToast("El teléfono es obligatorio", "error");
            return;
        }

        // ── Payload que va al backend ─────────────────────────────────────────
        const payload = {
            emailActual: sesion.correo,   // ✅ viene del contexto, nunca undefined
            emailNuevo:  form.email.trim(),
            nombre:      form.nombre.trim(),
            apellido:    form.apellido.trim(),
            edad:        edadNum,
            telefono:    form.telefono.trim(),
        };

        // ── DEBUG: ver exactamente qué se envía ───────────────────────────────
        console.log("[EditarPerfil] PUT /actualizar →", payload);

        setSaving(true);
        try {
            const { data } = await axios.put(`${API_BASE}/actualizar`, payload);

            console.log("[EditarPerfil] Respuesta del servidor:", data);

            // ✅ Actualiza contexto + localStorage en un solo paso
            actualizarDatos({
                correo:   payload.emailNuevo,
                nombre:   payload.nombre,
                apellido: payload.apellido,
            });

            mostrarToast("¡Perfil actualizado correctamente!", "success");
            setTimeout(() => navigate("/perfil"), 1500);

        } catch (err) {
            console.error("[EditarPerfil] Error al actualizar:", err);

            const msg =
                err.response?.data?.message ||
                err.response?.data?.error   ||
                "Error al actualizar el perfil";

            mostrarToast(msg, "error");
        } finally {
            setSaving(false);
        }
    };

    // ── Eliminar cuenta ───────────────────────────────────────────────────────
    const handleEliminar = async () => {
        setShowConfirm(false);
        setDeleting(true);

        console.log("[EditarPerfil] DELETE /eliminar → email:", sesion.correo);

        try {
            await axios.delete(`${API_BASE}/eliminar`, {
                data: { email: sesion.correo },
            });

            mostrarToast("Tu cuenta ha sido eliminada correctamente", "success");
            setTimeout(() => {
                logout(); // limpia contexto + localStorage y redirige a /login
            }, 1500);

        } catch (err) {
            console.error("[EditarPerfil] Error al eliminar:", err);
            mostrarToast(
                err.response?.data?.message || "No se pudo eliminar tu cuenta",
                "error"
            );
        } finally {
            setDeleting(false);
        }
    };

    // ─── Render ───────────────────────────────────────────────────────────────
    return (
        <>
            {/* Toast */}
            <AnimatePresence>
                {toast && <Toast {...toast} />}
            </AnimatePresence>

            {/* Modal eliminar */}
            <AnimatePresence>
                {showConfirm && (
                    <ConfirmModal
                        onConfirm={handleEliminar}
                        onCancel={() => setShowConfirm(false)}
                    />
                )}
            </AnimatePresence>

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-xl mx-auto">

                    {/* Título */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        className="mb-8 text-center"
                    >
                        <h2 className="text-4xl font-bold text-gray-800 mb-2">Editar Mi Perfil</h2>
                        <p className="text-gray-500">Actualiza tu información personal</p>
                    </motion.div>

                    {/* Tarjeta */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        custom={1}
                        className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-xl overflow-hidden"
                    >
                        {/* Banner + Avatar */}
                        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 h-32 relative">
                            <motion.div
                                initial={{ scale: 0.6, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                className="absolute -bottom-16 left-1/2 -translate-x-1/2"
                            >
                                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-600 to-purple-600
                                                flex items-center justify-center text-white text-5xl font-bold
                                                shadow-2xl border-4 border-white select-none">
                                    {loadingPerfil ? (
                                        <Loader2 className="w-10 h-10 animate-spin" />
                                    ) : (
                                        <motion.span
                                            key={avatar}
                                            initial={{ scale: 0.7, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            {avatar}
                                        </motion.span>
                                    )}
                                </div>
                            </motion.div>
                        </div>

                        {/* Formulario */}
                        <form onSubmit={handleSubmit} className="pt-20 pb-8 px-8 space-y-5">

                            {loadingPerfil ? (
                                <div className="flex justify-center py-10">
                                    <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                                </div>
                            ) : (
                                <>
                                    {/* Email */}
                                    <InputField
                                        label="Correo Electrónico"
                                        icon={Mail}
                                        animIndex={2}
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="correo@ejemplo.com"
                                        required
                                    />

                                    {/* Nombre + Apellido */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField
                                            label="Nombre"
                                            icon={User}
                                            animIndex={3}
                                            type="text"
                                            name="nombre"
                                            value={form.nombre}
                                            onChange={handleChange}
                                            placeholder="Ingresa tu nombre"
                                            required
                                        />
                                        <InputField
                                            label="Apellido"
                                            icon={User}
                                            animIndex={3.5}
                                            type="text"
                                            name="apellido"
                                            value={form.apellido}
                                            onChange={handleChange}
                                            placeholder="Ingresa tu apellido"
                                            required
                                        />
                                    </div>

                                    {/* Edad + Teléfono */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <InputField
                                            label="Edad"
                                            icon={Calendar}
                                            animIndex={4}
                                            type="number"
                                            name="edad"
                                            value={form.edad}
                                            onChange={handleChange}
                                            placeholder="Tu edad"
                                            min={1}
                                            max={120}
                                            required
                                        />
                                        <InputField
                                            label="Teléfono"
                                            icon={Phone}
                                            animIndex={4.5}
                                            type="tel"
                                            name="telefono"
                                            value={form.telefono}
                                            onChange={handleChange}
                                            placeholder="+57 300 123 4567"
                                            required
                                        />
                                    </div>

                                    {/* Botones Guardar + Cancelar */}
                                    <motion.div
                                        variants={fadeUp}
                                        initial="hidden"
                                        animate="show"
                                        custom={5}
                                        className="grid grid-cols-2 gap-3 pt-2"
                                    >
                                        <motion.button
                                            type="submit"
                                            disabled={saving}
                                            whileHover={{ scale: saving ? 1 : 1.03 }}
                                            whileTap={{ scale: saving ? 1 : 0.97 }}
                                            className="flex items-center justify-center gap-2 py-4 rounded-xl font-semibold
                                                       text-white bg-gradient-to-r from-green-500 to-green-600
                                                       hover:from-green-600 hover:to-green-700 shadow-lg transition-all
                                                       disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {saving ? (
                                                <><Loader2 className="w-5 h-5 animate-spin" /> Guardando...</>
                                            ) : (
                                                <><Check className="w-5 h-5" strokeWidth={2.5} /> Guardar Cambios</>
                                            )}
                                        </motion.button>

                                        <motion.button
                                            type="button"
                                            onClick={() => navigate("/perfil")}
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            className="flex items-center justify-center gap-2 py-4 rounded-xl font-semibold
                                                       text-white bg-gradient-to-r from-blue-700 to-purple-700
                                                       hover:from-blue-800 hover:to-purple-800 shadow-lg transition-all"
                                        >
                                            <XCircle className="w-5 h-5" /> Cancelar
                                        </motion.button>
                                    </motion.div>

                                    {/* Botón Eliminar */}
                                    <motion.div variants={fadeUp} initial="hidden" animate="show" custom={6}>
                                        <motion.button
                                            type="button"
                                            onClick={() => setShowConfirm(true)}
                                            disabled={deleting}
                                            whileHover={{ scale: deleting ? 1 : 1.02 }}
                                            whileTap={{ scale: deleting ? 1 : 0.97 }}
                                            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl
                                                       font-semibold text-white bg-red-600 hover:bg-red-700
                                                       shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                                        >
                                            {deleting ? (
                                                <><Loader2 className="w-5 h-5 animate-spin" /> Eliminando...</>
                                            ) : (
                                                <><Trash2 className="w-5 h-5" /> Eliminar la cuenta</>
                                            )}
                                        </motion.button>
                                    </motion.div>
                                </>
                            )}
                        </form>
                    </motion.div>
                </div>
            </main>
        </>
    );
}