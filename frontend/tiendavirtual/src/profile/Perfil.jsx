// src/components/pages/Perfil.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Perfil = () => {
    const navigate = useNavigate();
    const { usuario: sesion, logout } = useAuth(); // datos básicos del contexto (login)

    const [usuario, setUsuario] = useState(null);   // datos completos desde el backend
    const [cargando, setCargando] = useState(true);
    const [toast, setToast] = useState(false);

    // ── 1. Proteger ruta: si no hay sesión, redirigir al login ──
    useEffect(() => {
        if (!sesion) {
            navigate('/login', { replace: true });
        }
    }, [sesion]);

    // ── 2. Pedir perfil completo al backend (igual que perfil.js original) ──
    useEffect(() => {
        if (!sesion?.correo) return;

        const obtenerPerfil = async () => {
            try {
                const { data } = await axios.post(
                    'https://ecomercej.onrender.com/api/perfil/obtener',
                    { email: sesion.correo }
                );
                setUsuario(data.usuario);
            } catch (error) {
                console.error('❌ Error al obtener perfil:', error);
                logout(); // limpia sesión y redirige al login
            } finally {
                setCargando(false);
            }
        };

        obtenerPerfil();
    }, [sesion]);

    // ── 3. Cerrar sesión con toast (igual que el HTML original) ──
    const handleLogout = () => {
        setToast(true);
        setTimeout(() => {
            logout(); // limpia localStorage + redirige a /login
        }, 1000);
    };

    // ── 4. Datos derivados ──
    const avatar    = `${usuario?.nombre?.[0] ?? ''}${usuario?.apellido?.[0] ?? ''}`.toUpperCase() || 'U';
    const nombre    = `${usuario?.nombre ?? ''} ${usuario?.apellido ?? ''}`.trim() || 'Cargando...';
    const correo    = usuario?.correo    || sesion?.correo || 'correo@ejemplo.com';
    const edad      = usuario?.edad      ? `${usuario.edad} años`  : '--';
    const telefono  = usuario?.telefono  || '--';

    // ── Pantalla de carga ──
    if (cargando) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <main className="container mx-auto px-4 py-12">
            <div className="max-w-xl mx-auto">

                {/* Título */}
                <div className="mb-8">
                    <h2 className="text-4xl font-bold text-gray-800 mb-2 text-center">Mi Perfil</h2>
                    <p className="text-gray-600 text-center">Gestiona tu información personal</p>
                </div>

                {/* Tarjeta de Perfil */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-xl overflow-hidden">

                    {/* Header con gradiente + Avatar */}
                    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 h-32 relative">
                        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-white text-5xl font-bold shadow-2xl border-4 border-white">
                                <span id="profile-avatar">{avatar}</span>
                            </div>
                        </div>
                    </div>

                    {/* Cuerpo */}
                    <div className="pt-20 pb-8 px-8">

                        {/* Nombre y correo */}
                        <div className="text-center mb-8">
                            <h3 id="profile-name" className="text-3xl font-bold text-gray-800 mb-2">{nombre}</h3>
                            <p id="profile-email" className="text-gray-600 text-lg">{correo}</p>
                        </div>

                        {/* Detalles */}
                        <div className="space-y-4 mb-8">

                            {/* Edad */}
                            <div className="flex items-center p-4 bg-gradient-to-r from-white to-purple-50 rounded-xl">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Edad</p>
                                    <p id="profile-edad" className="font-semibold text-gray-800">{edad}</p>
                                </div>
                            </div>

                            {/* Teléfono */}
                            <div className="flex items-center p-4 bg-gradient-to-r from-white to-purple-50 rounded-xl">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Teléfono</p>
                                    <p id="profile-telefono" className="font-semibold text-gray-800">{telefono}</p>
                                </div>
                            </div>
                        </div>

                        {/* Botón Editar */}
                        <button
                            id="editar"
                            onClick={() => navigate('/editar')}
                            className="w-full mb-2 bg-blue-600 cursor-pointer hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 mr-2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>
                            Editar perfil
                        </button>

                        {/* Botón Cerrar Sesión */}
                        <button
                            id="cierra"
                            onClick={handleLogout}
                            className="w-full bg-red-500 cursor-pointer hover:bg-red-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Cerrar Sesión
                        </button>

                    </div>
                </div>
            </div>

            {/* Toast de logout (idéntico al HTML original) */}
            {toast && (
                <div className="fixed top-5 right-5 bg-green-600 text-white px-5 py-3 rounded-xl shadow-2xl text-sm font-semibold flex items-center gap-2 animate-fade-in">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Sesión cerrada correctamente
                </div>
            )}
        </main>
    );
};

export default Perfil;