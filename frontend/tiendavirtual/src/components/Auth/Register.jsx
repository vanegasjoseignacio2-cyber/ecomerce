import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, Eye, EyeOff, Loader2, Shield } from 'lucide-react';
import axios from 'axios';

export default function Register() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    const [formData, setFormData] = useState({
        nombre: '',
        apellido: '',
        edad: '',
        email: '',
        telefono: '',
        password: '',
        confirmPassword: '',
        terms: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });

        // Validaciones
        if (!formData.nombre || !formData.apellido || !formData.edad|| !formData.email ||
            !formData.telefono || !formData.password || !formData.confirmPassword) {
            setMessage({ text: 'Todos los campos son obligatorios', type: 'error' });
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setMessage({ text: 'Las contraseñas no coinciden', type: 'error' });
            return;
        }

        if (!formData.terms) {
            setMessage({ text: 'Debes aceptar los términos y condiciones', type: 'error' });
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post('http://localhost:8081/api/user/register', {
                userID: `${Date.now()}`,
                nombre: formData.nombre,
                apellido: formData.apellido,
                edad: formData.edad,
                correo: formData.email,
                telefono: Number(formData.telefono),
                password: formData.password
            });

            setMessage({ text: response.data?.message || 'Registro exitoso. Redirigiendo...', type: 'success' });

            setTimeout(() => {
                navigate('/login');
            }, 1500);

        } catch (error) {
            setMessage({
                text: error.response?.data?.message || 'Error al registrar usuario',
                type: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-linear-to-br from-blue-50 via-white to-purple-50">
            <div className="w-full max-w-2xl">
                <div className="bg-white rounded-2xl shadow-2xl p-10 border border-gray-100">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-r from-blue-600 to-purple-600 rounded-full mb-4">
                            <UserPlus className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            ¡Únete a TechStore Pro!
                        </h2>
                        <p className="text-gray-600">
                            Crea tu cuenta y disfruta de ofertas exclusivas
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Nombre / Apellido */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input
                            type='text'
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                placeholder="Nombre"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                            />
                            <input
                            type='text'
                                name="apellido"
                                value={formData.apellido}
                                onChange={handleChange}
                                placeholder="Apellido"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                            />
                        </div>

                         {/* Edad */}
                        <input
                        type='number'
                            name="edad"
                            value={formData.edad}
                            onChange={handleChange}
                            placeholder="Edad"
                            min="0"
                            max="120"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />

                        {/* Email */}
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Correo electrónico"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />

                        <input
                            type="tel"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="Teléfono"
                            pattern="[0-9]{10}"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                        />
                        {/* Password */}
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Contraseña"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg pr-12"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>
                        </div>

                        {/* Confirm Password */}
                        <div className="relative">
                            <input
                                type={showConfirm ? "text" : "password"}
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirmar contraseña"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg pr-12"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirm(!showConfirm)}
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                                {showConfirm ? <EyeOff /> : <Eye />}
                            </button>
                        </div>

                        {/* Terms */}
                        <label className="flex gap-2 text-sm">
                            <input
                                type="checkbox"
                                name="terms"
                                checked={formData.terms}
                                onChange={handleChange}
                            />
                            Acepto términos y condiciones
                        </label>

                        {/* Message */}
                        {message.text && (
                            <p className={`text-sm ${message.type === "error" ? "text-red-600" : "text-green-600"
                                }`}>
                                {message.text}
                            </p>
                        )}

                        {/* Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold flex justify-center"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : "Crear Cuenta"}
                        </button>

                        <p className="text-center">
                            ¿Ya tienes cuenta?{" "}
                            <button
                                type="button"
                                onClick={() => navigate("/login")}
                                className="text-blue-600 font-semibold"
                            >
                                Inicia sesión aquí
                            </button>
                        </p>
                    </form>
                </div>

                <div className="mt-6 text-center text-sm text-gray-600 flex justify-center gap-2">
                    <Shield className="w-4 h-4" />
                    Tu información está protegida
                </div>
            </div>
        </main>
    );
}