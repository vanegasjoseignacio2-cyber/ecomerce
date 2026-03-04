import express from "express";
import { verificarToken,soloAdmin } from "../middlewares/auth.middleware.js";
import { crearProductos, obtenerProductos, actualizarProducto, eliminarProducto} from "../controllers/productos.js";

const router = express.Router();

// Ruta para crear un nuevo producto
router.post("/" , verificarToken,soloAdmin, crearProductos);

// Ruta para obtener todos los productos
router.get("/", obtenerProductos);


//actualizar
router.put("/:userID", verificarToken,soloAdmin,actualizarProducto);

//eliminar
router.delete("/:userID", verificarToken,soloAdmin, eliminarProducto);

export default router;

