// src/components/pages/CarritoPage.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarrito } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const API_URL = 'http://localhost:8081/api';

/* ── Modal de pedido exitoso ── */
const ModalPedidoExitoso = ({ pedido, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backdropFilter: 'blur(6px)', backgroundColor: 'rgba(0,0,0,0.45)' }}>
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 text-center animate-pulse-once">
            <div className="flex items-center justify-center mb-5">
                <div className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
            </div>
            <h2 className="text-2xl font-extrabold text-gray-800 mb-1">¡Pedido Realizado!</h2>
            <p className="text-gray-500 mb-5 text-sm">Tu compra fue procesada exitosamente. Revisa tu correo para los detalles.</p>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-6 text-left space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                    <span>Total pagado</span>
                    <span className="font-bold text-gray-800">${pedido?.total?.toLocaleString() || '—'}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Método de pago</span>
                    <span className="font-semibold">{pedido?.metodoPago || '—'}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Envío a</span>
                    <span className="font-semibold text-right ml-2">{pedido?.direccion?.ciudad || '—'}</span>
                </div>
            </div>
            <button
                onClick={onClose}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
                Seguir Comprando
            </button>
            <p className="text-xs text-gray-400 mt-3">Te enviamos la confirmación a tu correo registrado</p>
        </div>
    </div>
);

/* ── Modal confirmación vaciar carrito ── */
const ModalVaciarCarrito = ({ onConfirm, onCancel }) => (
    <AnimatePresence>
        <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
        >
            <motion.div
                className="bg-white rounded-2xl shadow-2xl p-7 w-[90%] max-w-sm text-center"
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 30 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            >
                {/* Ícono animado */}
                <motion.div
                    className="flex items-center justify-center mb-4"
                    initial={{ rotate: -15, scale: 0.7 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
                >
                    <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </div>
                </motion.div>

                <motion.h2
                    className="text-lg font-bold text-gray-800 mb-1"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                >
                    Vaciar carrito
                </motion.h2>

                <motion.p
                    className="text-sm text-gray-500 mb-6"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    ¿Estás seguro de que quieres eliminar <span className="font-semibold text-gray-700">todos los productos</span>?
                    Esta acción no se puede deshacer.
                </motion.p>

                <motion.div
                    className="flex gap-3 justify-center"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                >
                    <button
                        onClick={onCancel}
                        className="flex-1 px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors duration-200"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-colors duration-200 shadow-md hover:shadow-lg"
                    >
                        Sí, vaciar
                    </button>
                </motion.div>
            </motion.div>
        </motion.div>
    </AnimatePresence>
);

const Carrito = () => {
    const navigate = useNavigate();
    const { usuario } = useAuth();
    const { carrito, totales, cambiarCantidad, eliminarProducto, vaciarCarrito } = useCarrito();

    const [form, setForm] = useState({
        calle: '',
        ciudad: '',
        codigoPostal: '',
        metodoPago: 'Efectivo contra entrega',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [pedidoExitoso, setPedidoExitoso] = useState(null);
    const [mostrarModal, setMostrarModal] = useState(false);

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleCerrarModal = () => {
        setPedidoExitoso(null);
        vaciarCarrito();
        navigate('/productos');
    };

    const handleConfirmarVaciar = () => {
        vaciarCarrito();
        setMostrarModal(false);
    };

    const handleFinalizarCompra = async () => {
        setError('');

        if (!usuario) {
            navigate('/login');
            return;
        }
        if (carrito.length === 0) {
            setError('Tu carrito está vacío');
            return;
        }
        if (!form.calle || !form.ciudad || !form.codigoPostal) {
            setError('Por favor completa todos los campos de dirección');
            return;
        }

        const pedidoData = {
            productos: carrito.map(p => ({
                productID: p.productID,
                nombre: p.nombre,
                precio: p.precio,
                cantidad: p.cantidad,
                imagen: p.imagen && p.imagen.startsWith('http') ? p.imagen : '',
            })),
            subtotal: totales.subtotal,
            envio: totales.envio,
            total: totales.total,
            metodoPago: form.metodoPago,
            direccion: {
                calle: form.calle,
                ciudad: form.ciudad,
                codigoPostal: form.codigoPostal,
            },
            correoUsuario: usuario?.correo || usuario?.email || '',
            nombreUsuario: usuario?.nombre || usuario?.name || 'Cliente',
        };

        setLoading(true);
        try {
            const { data } = await axios.post(`${API_URL}/pedido/crear`, pedidoData);
            if (data.success) {
                setPedidoExitoso(data.pedido);
            } else {
                setError(data.message || 'No se pudo procesar el pedido');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Error al procesar el pedido. Intenta nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">

            {/* Modal pedido exitoso */}
            {pedidoExitoso && (
                <ModalPedidoExitoso pedido={pedidoExitoso} onClose={handleCerrarModal} />
            )}

            {/* Modal confirmación vaciar carrito */}
            {mostrarModal && (
                <ModalVaciarCarrito
                    onConfirm={handleConfirmarVaciar}
                    onCancel={() => setMostrarModal(false)}
                />
            )}

            {/* Título */}
            <div className="mt-8 mb-6 text-center">
                <div className="flex items-center justify-center gap-2 text-4xl font-extrabold">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-14 text-blue-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                    </svg>
                    <span>Tu Carrito</span>
                </div>
                <p className="text-gray-600 font-medium text-lg mt-1">
                    Revisa tus productos antes de finalizar la compra
                </p>
            </div>

            {/* Grid principal */}
            <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">

                {/* ── COLUMNA IZQUIERDA: Productos ── */}
                <div className="lg:col-span-2">
                    {carrito.length === 0 ? (
                        <div className="col-span-2 text-center py-16">
                            <div className="bg-white rounded-2xl shadow-xl p-12">
                                <svg className="w-32 h-32 mx-auto text-gray-300 mb-6" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                                </svg>
                                <h2 className="text-3xl font-bold text-gray-800 mb-4">Tu carrito está vacío</h2>
                                <p className="text-gray-600 text-lg mb-8">¡Descubre productos increíbles y comienza tu compra!</p>
                                <Link
                                    to="/productos"
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    Explorar Productos
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <>
                            {carrito.map(producto => (
                                <div
                                    key={producto.productID}
                                    className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl mb-3 shadow-md p-6 flex gap-4 hover:shadow-lg transition-shadow duration-300"
                                >
                                    <img
                                        src={producto.imagen || 'https://placehold.co/150x150?text=Sin+imagen'}
                                        alt={producto.nombre}
                                        className="w-24 h-24 object-cover rounded-lg"
                                        onError={e => { e.target.src = 'https://placehold.co/150x150?text=Sin+imagen'; }}
                                    />
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800">{producto.nombre}</h3>
                                        <p className="text-indigo-600 font-bold">${producto.precio.toLocaleString()}</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <button
                                                onClick={() => cambiarCantidad(producto.productID, -1)}
                                                className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 font-bold shadow flex items-center justify-center transition-colors duration-200"
                                                title="Disminuir cantidad"
                                            >
                                                −
                                            </button>
                                            <span className="font-semibold w-6 text-center">{producto.cantidad}</span>
                                            <button
                                                onClick={() => cambiarCantidad(producto.productID, +1)}
                                                className="w-8 h-8 rounded-full bg-green-100 hover:bg-green-200 text-green-700 font-bold shadow flex items-center justify-center transition-colors duration-200"
                                                title="Aumentar cantidad"
                                            >
                                                +
                                            </button>
                                            <button
                                                onClick={() => eliminarProducto(producto.productID)}
                                                className="ml-4 flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-500 hover:text-red-700 text-sm font-medium px-3 py-1.5 rounded-lg border border-red-200 transition-colors duration-200"
                                                title="Eliminar producto"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-gray-700">${(producto.precio * producto.cantidad).toLocaleString()}</p>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={() => setMostrarModal(true)}
                                className="mt-2 w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-200"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Vaciar carrito
                            </button>
                        </>
                    )}
                </div>

                {/* ── COLUMNA DERECHA: Resumen + Formulario ── */}
                <div className="bg-white rounded-2xl shadow-xl p-6 h-fit sticky top-4">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Resumen del Pedido</h2>

                    <div className="flex justify-between text-gray-700 mb-3">
                        <span>Subtotal</span>
                        <span>${totales.subtotal.toLocaleString()}</span>
                    </div>

                    <div className="flex justify-between text-gray-700 mb-4">
                        <span>Envío</span>
                        {totales.envio === 0
                            ? <span className="text-green-600 font-semibold">Gratis</span>
                            : <span className="text-gray-700">${totales.envio.toLocaleString()}</span>
                        }
                    </div>

                    <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-3 rounded-xl flex justify-between items-center mb-4">
                        <span className="font-semibold">Total</span>
                        <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            ${totales.total.toLocaleString()}
                        </span>
                    </div>

                    <hr className="my-4" />

                    <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-indigo-600">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                        </svg>
                        Información de Envío
                    </h3>

                    <label className="block text-sm font-medium text-gray-700 mb-2">Dirección completa</label>
                    <input type="text" name="calle" value={form.calle} onChange={handleChange}
                        placeholder="Ej: Calle 123 #45-67"
                        className="w-full p-3 border rounded-xl mb-3 focus:ring-2 focus:ring-indigo-500 outline-none" />

                    <div className="flex gap-3 mb-3">
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
                            <input type="text" name="ciudad" value={form.ciudad} onChange={handleChange}
                                placeholder="Bogotá"
                                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                        </div>
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Código Postal</label>
                            <input type="text" name="codigoPostal" value={form.codigoPostal} onChange={handleChange}
                                placeholder="110111"
                                className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                        </div>
                    </div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">Método de pago</label>
                    <select name="metodoPago" value={form.metodoPago} onChange={handleChange}
                        className="w-full p-3 border rounded-xl mb-4 focus:ring-2 focus:ring-indigo-500 outline-none">
                        <option value="Efectivo contra entrega">💵 Efectivo contra entrega</option>
                        <option value="tarjeta">💳 Tarjeta de crédito</option>
                        <option value="nequi">📲 Nequi/Daviplata</option>
                    </select>

                    {!usuario && (
                        <p className="text-amber-600 text-sm mb-3 font-medium bg-amber-50 p-2 rounded-lg">
                            ⚠️ Debes iniciar sesión para finalizar la compra
                        </p>
                    )}

                    {error && (
                        <p className="text-red-600 text-sm mb-3 font-medium">{error}</p>
                    )}

                    <button
                        onClick={handleFinalizarCompra}
                        disabled={loading}
                        className={`w-full gap-2 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center ${loading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer hover:from-blue-700 hover:to-purple-700'}`}
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Procesando...
                            </>
                        ) : (
                            <>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                </svg>
                                {usuario ? 'Finalizar Compra' : 'Iniciar Sesión para Comprar'}
                            </>
                        )}
                    </button>

                    <div className="mt-4 space-y-1 text-gray-600 text-sm">
                        <p className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-green-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                            </svg>
                            Compra segura y protegida
                        </p>
                        <p className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-green-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                            </svg>
                            Envío gratis en compras +$100.000
                        </p>
                        <p className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-green-500">
                                <circle cx="12" cy="8" r="4" />
                                <path d="M6 20v-1.5A4.5 4.5 0 0110.5 14h3A4.5 4.5 0 0118 18.5V20" />
                            </svg>
                            Atención al cliente 24/7
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Carrito;