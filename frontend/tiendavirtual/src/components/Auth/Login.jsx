// src/components/pages/Loginpag.jsx (o Login.jsx)
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext'; // ← usa el contexto

const Login = () => {
    const navigate = useNavigate();
    const { login, loading } = useAuth(); // ← función login del contexto

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        remember: true
    });
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    useEffect(() => {
        const savedEmail = localStorage.getItem('rememberEmail');
        if (savedEmail) {
            setFormData(prev => ({ ...prev, email: savedEmail, remember: true }));
        }
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: '', type: '' });

        if (!formData.email || !formData.password) {
            setMessage({ text: 'Correo y contraseña son obligatorios', type: 'error' });
            return;
        }

        // Guardar email si "recordarme" está activo
        if (formData.remember) {
            localStorage.setItem('rememberEmail', formData.email.trim());
        } else {
            localStorage.removeItem('rememberEmail');
        }

        try {
            // ← delega al AuthContext: él hace el axios, guarda usuario y navega
            await login(formData.email.trim(), formData.password);
        } catch (error) {
            setMessage({ text: error.message, type: 'error' });
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-blue-50 via-white to-purple-50">
            <div className="w-full max-w-md">
                <div className="bg-white/90 backdrop-blur rounded-2xl shadow-2xl p-8 border border-gray-100">
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white mb-3">
                            <User className="w-7 h-7" />
                        </div>
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            ¡Bienvenido de vuelta!
                        </h2>
                        <p className="text-gray-500 mt-1">Inicia sesión para continuar</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Correo electrónico"
                            required
                            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Contraseña"
                                required
                                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 select-none">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={formData.remember}
                                    onChange={(e) => setFormData(prev => ({ ...prev, remember: e.target.checked }))}
                                />
                                Recordarme
                            </label>
                            <button
                                type="button"
                                onClick={() => navigate('/forgot-password')}
                                className="text-blue-600 font-semibold hover:underline"
                            >
                                ¿Olvidaste tu contraseña?
                            </button>
                        </div>

                        {message.text && (
                            <p className={`text-sm ${message.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>
                                {message.text}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full text-white py-3 rounded-lg font-semibold flex items-center justify-center transition-colors ${loading
                                ? 'bg-blue-400'
                                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                            }`}
                        >
                            {loading ? <Loader2 className="animate-spin" size={24} /> : 'Iniciar Sesión'}
                        </button>

                        <p className="text-center text-sm">
                            ¿No tienes cuenta?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/register')}
                                className="text-blue-600 font-semibold hover:underline"
                            >
                                Regístrate aquí
                            </button>
                        </p>
                    </form>
                </div>
            </div>
        </main>
    );
};

export default Login;