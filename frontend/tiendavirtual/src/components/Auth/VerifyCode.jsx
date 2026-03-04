import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ShieldCheck, Lock, Eye, EyeOff, Loader2, ArrowLeft, CheckCircle, Shield } from "lucide-react";
import axios from "axios";

/* Inicio código imagen 1 */
export default function VerifyCode() {
    const navigate = useNavigate();
    const location = useLocation();

    // Recupera el email que ForgotPassword envio al navegar
    const email = location.state?.email || "";

    // Codigo OTP: array de 6 posiciones, una por cada digito
    const [code, setCode] = useState(["", "", "", "", "", ""]);

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    // Referencia a los 6 inputs para mover el foco automaticamente
    const inputsRef = useRef([]);
    /* Fin código imagen 1 */
    /* Inicio código imagen 2 */
    // Si no hay email, redirige al paso anterior
    useEffect(() => {
        if (!email) {
            navigate("/forgot-password");
        }
    }, [email, navigate]);
    /* Fin código imagen 2 */
    /* Inicio código imagen 3 */
    // Cuando el usuario escribe en una caja
    function handleCodeChange(index, value) {
        if (value && !/^\d$/.test(value)) return; // Solo digitos

        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);

        // Mueve el foco a la siguiente caja si escribio algo
        if (value && index < 5) {
            inputsRef.current[index + 1]?.focus();
        }
    }

    // Cuando el usuario presiona Backspace en caja vacia, retrocede
    function handleKeyDown(index, e) {
        if (e.key === "Backspace" && !code[index] && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    }

    // Cuando el usuario pega el codigo completo de 6 digitos
    function handlePaste(e) {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").trim();
        if (/^\d{6}$/.test(pasted)) {
            setCode(pasted.split(""));
            inputsRef.current[5]?.focus();
        }
    }
    /* Fin código imagen 3 */
    /* Inicio código imagen 4 */
    async function handleSubmit(e) {
        e.preventDefault();
        setMessage({ type: "", text: "" });

        // Une los 6 digitos en un solo string
        const codigoCompleto = code.join("");

        // Validaciones antes de llamar al backend
        if (codigoCompleto.length !== 6)
            return setMessage({
                type: "error",
                text: "Debes ingresar el codigo completo de 6 digitos"
            });

        if (newPassword.length < 6)
            return setMessage({
                type: "error",
                text: "La contrasena debe tener al menos 6 caracteres"
            });

        if (newPassword !== confirmPassword)
            return setMessage({
                type: "error",
                text: "Las contrasenias no coinciden"
            });

        setLoading(true);
        try {
            const response = await axios.post(
                "http://localhost:8081/api/recuperar/cambiar-password",
                {
                    correo: email,
                    codigo: codigoCompleto,
                    nuevaPassword: newPassword,
                }
            );
            setMessage({
                type: "success",
                text: response.data.message || "Contrasena actualizada"
            });
            setTimeout(() => navigate("/login"), 2500);
        } catch (error) {
            setMessage({
                type: "error",
                text: error.response?.data?.message || "Error al cambiar"
            });
        } finally {
            setLoading(false);
        }
    }

    if (!email) return null; // Guard: no renderiza sin email
    /* Fin código imagen 4 */
    /* Inicio código imagen 5 */
    return (
        <main className="min-h-screen flex items-center justify-center
                     bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-2xl p-8">

                    {/* ENCABEZADO */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16
                            bg-gradient-to-r from-blue-600 to-purple-600
                            rounded-full mb-4">
                            <ShieldCheck className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            Codigo de Verificacion
                        </h2>
                        <p className="text-gray-600">Ingresa el codigo enviado a</p>
                        <p className="text-blue-600 font-semibold text-sm mt-1">{email}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* 6 CAJAS DEL CODIGO OTP */}
                        <div>
                            <label className="block text-sm font-medium
                                text-gray-700 mb-3 text-center">
                                Codigo de 6 digitos
                            </label>
                            <div className="flex justify-center gap-2"
                                onPaste={handlePaste}>
                                {code.map((digit, index) => (
                                    <input
                                        key={index}
                                        ref={(el) => (inputsRef.current[index] = el)}
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleCodeChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        className="w-12 h-14 text-center text-2xl font-bold
                               border-2 border-gray-300 rounded-lg
                               focus:ring-2 focus:ring-blue-500 text-gray-900"
                                    />
                                ))}
                            </div>
                        </div>
                        {/* NUEVA CONTRASENA */}
                        <div>
                            <label htmlFor="new-password"
                                className="block text-sm font-medium text-gray-700 mb-2">
                                <Lock className="w-4 h-4 inline mr-2 text-gray-400" />
                                Nueva contrasena
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="new-password"
                                    placeholder="Minimo 6 caracteres"
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    value={newPassword}
                                    className="w-full px-4 py-3 border border-gray-300
                             rounded-lg pr-12 text-gray-900"
                                    required
                                />
                                <button type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2
                                   text-gray-400 hover:text-gray-600">
                                    {showPassword
                                        ? <EyeOff className="w-5 h-5" />
                                        : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* CONFIRMAR CONTRASENA */}
                        <div>
                            <label htmlFor="confirm-password"
                                className="block text-sm font-medium text-gray-700 mb-2">
                                <Lock className="w-4 h-4 inline mr-2 text-gray-400" />
                                Confirmar contrasena
                            </label>
                            <div className="relative">
                                <input
                                    type={showConfirm ? "text" : "password"}
                                    id="confirm-password"
                                    placeholder="Repite tu contrasena"
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    value={confirmPassword}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg pr-12 text-gray-900"
                                    required/>
                                <button type="button"
                                    onClick={() => setShowConfirm(!showConfirm)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2
                                   text-gray-400 hover:text-gray-600">
                                    {showConfirm
                                        ? <EyeOff className="w-5 h-5" />
                                        : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {/* MENSAJE */}
                        {message.text && (
                            <div className={`p-4 rounded-lg ${message.type === "success"
                                    ? "bg-green-50 border border-green-200 text-green-800"
                                    : "bg-red-50 border border-red-200 text-red-800"
                                }`}>
                                <div className="flex items-center">
                                    {message.type === "success" && (
                                        <CheckCircle className="w-5 h-5 mr-2" />
                                    )}
                                    <span>{message.text}</span>
                                </div>
                            </div>
                        )}

                        {/* BOTON CAMBIAR */}
                        <button type="submit" disabled={loading}
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold disabled:opacity-50 flex items-center justify-center">
                            {loading ? (
                                <><Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                    Cambiando contrasena...</>
                            ) : (
                                <><CheckCircle className="w-5 h-5 mr-2" />
                                    CAMBIAR CONTRASENA</>
                            )}
                        </button>
                    </form>

                    {/* REENVIAR */}
                    <div className="mt-6 text-center">
                        <button type="button"
                            onClick={() => navigate("/forgot-password")}
                            className="text-blue-600 font-semibold inline-flex items-center">
                            <ArrowLeft className="w-4 h-4 mr-1" />
                            Reenviar codigo
                        </button>
                    </div>

                </div>
            </div>
        </main>
    );
} // fin VerifyCode
/* Fin código imagen 7 */