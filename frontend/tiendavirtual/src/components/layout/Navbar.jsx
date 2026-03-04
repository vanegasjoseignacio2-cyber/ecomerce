// src/components/Navbar.jsx
import { useState } from 'react';
import { ShoppingCart, User, Menu, X, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

function Navbar() {
    const { totalItems } = useCart();                  
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { usuario, logout } = useAuth();

    const avatar = usuario
        ? `${usuario.nombre?.[0] ?? ''}${usuario.apellido?.[0] ?? ''}`.toUpperCase()
        : null;

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">

                    {/* Logo */}
                    <div className="flex items-center">
                        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-2 rounded-lg mr-3">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            TechStore Pro
                        </h1>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-6">
                        <a href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                            Inicio
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                        </a>
                        <a href="/productos" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                            Productos
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                        </a>
                        <a href="#categorias" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                            Categorías
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                        </a>
                        <a href="/contacto" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                            Contacto
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
                        </a>
                    </div>

                    {/* Carrito + Avatar/Login */}
                    <div className="flex items-center space-x-2">

                        {/* Carrito */}
                        <a
                            href="/carrito"
                            className="relative group p-2.5 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-300 transform hover:scale-105"
                        >
                            <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-all duration-300 group-hover:rotate-3" />
                            {totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 via-pink-500 to-red-600 text-white text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1 shadow-lg border-2 border-white animate-pulse">
                                    {totalItems}
                                </span>
                            )}
                        </a>

                        {/* AVATAR si hay sesión, ÍCONO LOGIN si no hay */}
                        {usuario ? (
                            <div className="relative group">
                                <button className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-bold flex items-center justify-center hover:scale-105 transition-transform duration-200 shadow-md cursor-pointer select-none">
                                    {avatar}
                                </button>

                                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden">
                                    <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-purple-50">
                                        <p className="text-sm font-semibold text-gray-800 truncate">
                                            {usuario.nombre} {usuario.apellido}
                                        </p>
                                        <p className="text-xs text-gray-500 truncate">{usuario.correo}</p>
                                    </div>

                                    <Link
                                        to="/perfil"
                                        className="flex items-center bg-blue-50 gap-2 px-4 py-2.5 text-sm text-blue-500 hover:bg-blue-100 hover:text-blue-700 transition-colors"
                                    >
                                        <User className='w-4 h-4' />
                                        Mi Perfil
                                    </Link>

                                    {usuario.rol === 'admin' && (
                                        <Link
                                            to="/admin"
                                            className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                                        >
                                            Panel Admin
                                        </Link>
                                    )}

                                    <button
                                        onClick={logout}
                                        className="flex items-center bg-red-50 gap-2 w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-100 hover:text-red-600 transition-colors border-t border-gray-100"
                                    >
                                        <LogOut className='w-4 h-4' />
                                        Cerrar Sesión
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="relative group p-2.5 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-300 transform hover:scale-105"
                            >
                                <User className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-all duration-300" />
                            </Link>
                        )}
                    </div>

                    {/* Botón menú móvil */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2.5 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-300"
                    >
                        {mobileMenuOpen ? (
                            <X className="w-6 h-6 text-gray-700" />
                        ) : (
                            <Menu className="w-6 h-6 text-gray-700" />
                        )}
                    </button>

                </div>

                {/* Menú móvil */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 py-4 border-t border-gray-200">
                        <div className="flex flex-col space-y-4">
                            <a href="/" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2">Inicio</a>
                            <a href="/productos" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2">Productos</a>
                            <a href="#categorias" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2">Categorías</a>
                            <a href="#contacto" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 py-2">Contacto</a>
                            {usuario && (
                                <button
                                    onClick={logout}
                                    className="text-left text-red-500 font-medium py-2"
                                >
                                    Cerrar Sesión
                                </button>
                            )}
                        </div>
                    </div>
                )}

            </nav>
        </header>
    );
}

export default Navbar;