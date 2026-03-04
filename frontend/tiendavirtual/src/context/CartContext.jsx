import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [carrito, setCarrito] = useState(() => {
        try {
            const stored = localStorage.getItem("carrito");
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    // Persistir en localStorage
    useEffect(() => {
        localStorage.setItem("carrito", JSON.stringify(carrito));
    }, [carrito]);

    // Agregar producto — identifica por productID, cuenta con cantidad
    const agregarAlCarrito = (prod) => {
        setCarrito((prev) => {
            const existe = prev.find((p) => p.productID === prod.productID);
            return existe
                ? prev.map((p) =>
                    p.productID === prod.productID
                        ? { ...p, cantidad: p.cantidad + 1 }
                        : p
                )
                : [...prev, { ...prod, cantidad: 1, imagen: prod.image || prod.imagen || "" }];
        });
    };

    // Eliminar por productID
    const eliminarDelCarrito = (productID) => {
        setCarrito((prev) => prev.filter((p) => p.productID !== productID));
    };

    // Alias que usa carrito.jsx
    const eliminarProducto = eliminarDelCarrito;

    // Cambia cantidad en delta (+1 / -1) — si llega a 0 elimina el producto
    const cambiarCantidad = (productID, delta) => {
        setCarrito((prev) =>
            prev
                .map((p) =>
                    p.productID === productID
                        ? { ...p, cantidad: p.cantidad + delta }
                        : p
                )
                .filter((p) => p.cantidad > 0)  // FIX: era >= 0, ahora > 0 para eliminar en 0
        );
    };

    // Cantidad absoluta (para inputs de número)
    const actualizarCantidad = (productID, cantidad) => {
        if (cantidad < 1) {
            eliminarDelCarrito(productID);
            return;
        }
        setCarrito((prev) =>
            prev.map((p) => (p.productID === productID ? { ...p, cantidad } : p))
        );
    };

    const vaciarCarrito = () => setCarrito([]);

    // Totales que necesita carrito.jsx
    const subtotal = carrito.reduce(
        (acc, p) => acc + parseFloat(p.precio) * p.cantidad,
        0
    );
    const envio = subtotal > 100000 ? 0 : subtotal === 0 ? 0 : 15000;
    const totales = { subtotal, envio, total: subtotal + envio };

    // Compatibilidad Navbar
    const totalItems = carrito.reduce((acc, p) => acc + p.cantidad, 0);
    const totalPrecio = subtotal;

    return (
        <CartContext.Provider
            value={{
                carrito,
                agregarAlCarrito,
                eliminarDelCarrito,
                eliminarProducto,
                actualizarCantidad,
                cambiarCantidad,
                vaciarCarrito,
                totales,
                totalItems,
                totalPrecio,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart debe usarse dentro de un CartProvider");
    }
    return context;
};

export const useCarrito = useCart;