// src/components/pages/Productos.jsx
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import toast from 'react-hot-toast';
import { useCart } from "../../context/CartContext";
import { useCarrito } from '../../context/CartContext';

export default function Productos() {
    const { agregarAlCarrito } = useCart();            // ← función del contexto

    const [productos, setProductos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [categoria, setCategoria] = useState("");
    const [precioFiltro, setPrecioFiltro] = useState("");
    const [orden, setOrden] = useState("relevance");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const response = await fetch("https://ecomercej.onrender.com/api/productos");
                if (!response.ok) throw new Error("Error al cargar productos");
                const data = await response.json();
                setProductos(data);
            } catch (err) {
                setError("Error al cargar productos");
            } finally {
                setLoading(false);
            }
        };
        cargarProductos();
    }, []);

    // ── Filtros ──
    const productosFiltrados = productos
        .filter((producto) => {
            const matchBusqueda = producto.nombre?.toLowerCase().includes(busqueda.toLowerCase());
            const matchCategoria = !categoria || producto.categoria === categoria;

            let matchPrecio = true;
            if (precioFiltro === "0-50000")           matchPrecio = producto.precio <= 50000;
            else if (precioFiltro === "50000-150000")  matchPrecio = producto.precio > 50000 && producto.precio <= 150000;
            else if (precioFiltro === "150000-300000") matchPrecio = producto.precio > 150000 && producto.precio <= 300000;
            else if (precioFiltro === "300000+")       matchPrecio = producto.precio > 300000;

            return matchBusqueda && matchCategoria && matchPrecio;
        })
        .sort((a, b) => {
            if (orden === "price-asc")  return a.precio - b.precio;
            if (orden === "price-desc") return b.precio - a.precio;
            if (orden === "name")       return a.nombre.localeCompare(b.nombre);
            return 0;
        });

    // ── Carrito: delega al contexto ──
    const handleAgregarAlCarrito = (producto) => {
        agregarAlCarrito(producto);   // ← contexto actualiza badge de Navbar automáticamente

        toast.dismiss();
        toast.custom((t) => (
            <div
                className={`flex items-center gap-3 px-4 py-3 rounded-full shadow-2xl transition-all duration-700 ease-out ${
                    t.visible
                        ? 'opacity-100 scale-100 translate-y-0'
                        : 'opacity-0 scale-75 -translate-y-2'
                }`}
                style={{
                    minWidth: '280px',
                    maxWidth: '360px',
                    transformOrigin: 'center',
                    background: 'white',
                    border: '2px solid transparent',
                    backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #2563eb, #9333ea)',
                    backgroundOrigin: 'border-box',
                    backgroundClip: 'padding-box, border-box',
                }}
            >
                <img
                    src={producto.image || 'https://placehold.co/40x40?text=?'}
                    alt={producto.nombre}
                    className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    style={{ boxShadow: '0 0 0 2px #9333ea' }}
                />
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-wide">
                        ¡Agregado al carrito!
                    </p>
                    <p className="text-sm font-bold text-gray-800 truncate">{producto.nombre}</p>
                </div>
                <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1.5 rounded-full flex-shrink-0">
                    <ShoppingCart className="w-3 h-3 text-white" />
                    <span className="text-xs font-bold text-white">${producto.precio?.toLocaleString("es-CO")}</span>
                </div>
            </div>
        ), { duration: 1500 });
    };

    const verDetalles = (producto) => {
        toast.custom((t) => (
            <div className={`flex items-start gap-3 bg-white border border-blue-100 shadow-xl rounded-2xl px-4 py-3 min-w-72 max-w-sm transition-all duration-300 ${t.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                <img
                    src={producto.image || 'https://placehold.co/50x50?text=?'}
                    alt={producto.nombre}
                    className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                    <p className="text-xs text-blue-500 font-semibold uppercase tracking-wide mb-0.5">Detalles del producto</p>
                    <p className="text-sm font-bold text-gray-800 mb-1">{producto.nombre}</p>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{producto.descripcion}</p>
                </div>
            </div>
        ), { duration: 4000 });
    };

    return (
        <div className="p-6">

            {/* ── Filtros ── */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Buscar Producto</label>
                    <input
                        type="text"
                        placeholder="Buscar productos..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
                        <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg">
                            <option value="">Todas las categorías</option>
                            <option value="laptops">Laptops</option>
                            <option value="celulares">Celulares</option>
                            <option value="componentes">Componentes PC</option>
                            <option value="accesorios">Accesorios</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Rango de Precio</label>
                        <select value={precioFiltro} onChange={(e) => setPrecioFiltro(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg">
                            <option value="">Cualquier precio</option>
                            <option value="0-50000">$0 - $50.000</option>
                            <option value="50000-150000">$50.000 - $150.000</option>
                            <option value="150000-300000">$150.000 - $300.000</option>
                            <option value="300000+">&gt; $300.000</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Ordenar por</label>
                        <select value={orden} onChange={(e) => setOrden(e.target.value)} className="w-full p-3 border border-gray-300 rounded-lg">
                            <option value="relevance">Relevancia</option>
                            <option value="price-asc">Precio: Menor a Mayor</option>
                            <option value="price-desc">Precio: Mayor a Menor</option>
                            <option value="name">Nombre: A-Z</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* ── Estados ── */}
            {loading && (
                <div className="flex justify-center items-center py-20">
                    <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                </div>
            )}
            {error && <p className="text-red-500 text-center py-8">{error}</p>}

            {/* ── Grid de productos ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {productosFiltrados.map((producto) => (
                    <div
                        key={producto.productID}
                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
                    >
                        <div className="h-48 overflow-hidden bg-gray-100">
                            <img
                                src={producto.image || 'https://placehold.co/300x200?text=Sin+imagen'}
                                alt={producto.nombre}
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = 'https://placehold.co/300x200?text=Sin+imagen'; }}
                            />
                        </div>

                        <div className="p-4 flex flex-col justify-between h-52">
                            <div>
                                <h3 className="font-bold text-lg mb-1">{producto.nombre}</h3>
                                <p className="text-sm text-gray-600 mb-2 line-clamp-2">{producto.descripcion}</p>
                            </div>

                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xl font-bold">${producto.precio?.toLocaleString("es-CO")}</span>
                                <div className="text-yellow-500 text-sm">⭐⭐⭐⭐⭐</div>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => verDetalles(producto)}
                                    className="bg-green-600 text-white px-3 py-2 rounded-lg flex-1 hover:bg-green-700 text-sm"
                                >
                                    Ver detalles
                                </button>
                                <button
                                    onClick={() => handleAgregarAlCarrito(producto)}
                                    className="bg-gradient-to-r from-blue-700 to-violet-700 flex items-center justify-between text-white px-3 py-2 rounded-lg flex-1 text-sm"
                                >
                                    <ShoppingCart className="inline-flex w-5 mx-2" />
                                    <span className="mx-auto">Comprar</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}