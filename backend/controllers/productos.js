import Producto from "../models/productos.js";

// ── CREAR producto ────────────────────────────────────────────────────────
export const crearProductos = async (req, res) => {
    try {
        const { productID, nombre, descripcion, precio, image } = req.body;

        // Validar que lleguen todos los campos
        if (!productID || !nombre || !descripcion || !precio || !image) {
            return res.status(400).json({ message: "Todos los campos son obligatorios" });
        }

        // Verificar que el productID no esté duplicado
        const existe = await Producto.findOne({ productID });
        if (existe) {
            return res.status(400).json({ message: `Ya existe un producto con el ID "${productID}"` });
        }

        const nuevoProducto = new Producto({
            productID,
            nombre,
            descripcion,
            precio,
            image,
        });

        await nuevoProducto.save();
        res.status(201).json({ message: "Producto guardado con éxito", producto: nuevoProducto });

    } catch (error) {
        res.status(500).json({ message: "Error al guardar el producto", error: error.message });
    }
};

// ── OBTENER todos los productos ───────────────────────────────────────────
export const obtenerProductos = async (req, res) => {
    try {
        const lista = await Producto.find().sort({ createdAt: -1 }); // más recientes primero
        res.status(200).json(lista);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener los productos", error: error.message });
    }
};

// ── ACTUALIZAR producto ───────────────────────────────────────────────────
export const actualizarProducto = async (req, res) => {
    try {
        const { userID } = req.params; // ID de MongoDB (_id)
        const { productID, nombre, descripcion, precio, image } = req.body;

        // Verificar que el producto exista
        const producto = await Producto.findById(userID);
        if (!producto) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        // Si cambia el productID, verificar que no esté duplicado en otro documento
        if (productID && productID !== producto.productID) {
            const duplicado = await Producto.findOne({ productID });
            if (duplicado) {
                return res.status(400).json({ message: `Ya existe un producto con el ID "${productID}"` });
            }
        }

        // Actualizar solo los campos que lleguen
        const actualizado = await Producto.findByIdAndUpdate(
            userID,
            {
                ...(productID   && { productID }),
                ...(nombre      && { nombre }),
                ...(descripcion && { descripcion }),
                ...(precio      && { precio }),
                ...(image       && { image }),
            },
            { new: true } // retorna el documento actualizado
        );

        res.status(200).json({ message: "Producto actualizado con éxito", producto: actualizado });

    } catch (error) {
        // Error de formato de ID inválido
        if (error.name === "CastError") {
            return res.status(400).json({ message: "ID de producto inválido" });
        }
        res.status(500).json({ message: "Error al actualizar el producto", error: error.message });
    }
};

// ── ELIMINAR producto ─────────────────────────────────────────────────────
export const eliminarProducto = async (req, res) => {
    try {
        const { userID } = req.params; // ID de MongoDB (_id)

        const producto = await Producto.findByIdAndDelete(userID);
        if (!producto) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }

        res.status(200).json({ message: "Producto eliminado con éxito" });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({ message: "ID de producto inválido" });
        }
        res.status(500).json({ message: "Error al eliminar el producto", error: error.message });
    }
};