import { useEffect, useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../../context/CartContext';

function FeaturedProducts() {
    const { agregarAlCarrito } = useCart();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarProductos = async () => {
            try {
                const response = await fetch("https://ecomercej.onrender.com/api/productos");
                if (!response.ok) throw new Error("Error al cargar productos");
                const data = await response.json();
                // Toma solo los primeros 3 para la sección destacada
                setProducts(data.slice(0, 3));
            } catch (err) {
                setError("Error al cargar productos destacados");
            } finally {
                setLoading(false);
            }
        };
        cargarProductos();
    }, []);

    const handleAddToCart = (product) => {
        agregarAlCarrito(product);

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
                    src={product.image || 'https://placehold.co/40x40?text=?'}
                    alt={product.nombre}
                    className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    style={{ boxShadow: '0 0 0 2px #9333ea' }}
                />
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent uppercase tracking-wide">
                        ¡Agregado al carrito!
                    </p>
                    <p className="text-sm font-bold text-gray-800 truncate">{product.nombre}</p>
                </div>
                <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1.5 rounded-full flex-shrink-0">
                    <ShoppingCart className="w-3 h-3 text-white" />
                    <span className="text-xs font-bold text-white">${product.precio?.toLocaleString("es-CO")}</span>
                </div>
            </div>
        ), { duration: 1500 });
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(price);
    };

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Productos Destacados</h2>
                    <p className="text-gray-600 text-lg">Los productos más populares de nuestra tienda</p>
                </div>

                {/* Estado de carga */}
                {loading && (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    </div>
                )}

                {/* Estado de error */}
                {error && <p className="text-red-500 text-center py-8">{error}</p>}

                {/* Grid de productos */}
                {!loading && !error && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product) => (
                            <div
                                key={product.productID}
                                className="border rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1"
                            >
                                {/* Imagen */}
                                <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-64 flex items-center justify-center overflow-hidden">
                                    <img
                                        src={product.image || 'https://placehold.co/600x400?text=Sin+imagen'}
                                        alt={product.nombre}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Sin+imagen'; }}
                                    />
                                </div>

                                {/* Info */}
                                <div className="p-6">
                                    <h3 className="font-bold text-xl mb-2 text-gray-800">{product.nombre}</h3>
                                    <p className="text-gray-600 mb-4 line-clamp-2">{product.descripcion}</p>

                                    {/* Rating */}
                                    <div className="flex items-center mb-4">
                                        <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
                                    </div>

                                    {/* Precio y botón */}
                                    <div className="flex justify-between items-center">
                                        <span className="text-3xl font-bold text-blue-600">
                                            {formatPrice(product.precio)}
                                        </span>
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-2 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center gap-2"
                                        >
                                            <ShoppingCart className="w-4 h-4" />
                                            Comprar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Botón ver más */}
                <div className="text-center mt-12">
                    <a
                        href="/productos"
                        className="inline-block bg-gray-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-700 transition duration-300 transform hover:scale-105"
                    >
                        Ver Todos los Productos
                    </a>
                </div>
            </div>
        </section>
    );
}

export default FeaturedProducts;