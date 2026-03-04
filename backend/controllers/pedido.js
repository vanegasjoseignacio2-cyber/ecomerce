import Pedido from "../models/pedidos.js";
import nodemailer from "nodemailer";

/* ── Transporte de correo (igual que recuperar.js) ── */
const transporte = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/* ── Helper: genera las filas de productos en HTML ── */
const generarFilasProductos = (productos) =>
    productos.map(p => `
        <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 8px; font-size: 14px; color: #333;">
                ${p.imagen ? `<img src="${p.imagen}" alt="${p.nombre}"
                    style="width:48px;height:48px;object-fit:cover;border-radius:8px;vertical-align:middle;margin-right:8px;">` : ''}
                ${p.nombre}
            </td>
            <td style="padding: 10px 8px; text-align: center; font-size: 14px; color: #555;">${p.cantidad}</td>
            <td style="padding: 10px 8px; text-align: right; font-size: 14px; color: #333; font-weight: 600;">
                $${(p.precio * p.cantidad).toLocaleString('es-CO')}
            </td>
        </tr>
    `).join('');

/* ── Helper: construye el HTML del correo de confirmación ── */
const construirCorreoPedido = ({ nombre, pedido }) => `
<div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 20px; background: #f9fafb;">

    <!-- Cabecera -->
    <div style="text-align: center; margin-bottom: 30px;">
        <h2 style="color: #4F46E5; margin: 0; font-size: 26px;">TechStore Pro</h2>
        <p style="color: #6B7280; margin: 4px 0 0; font-size: 14px;">Tu tienda de tecnología de confianza</p>
    </div>

    <!-- Ícono de éxito -->
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
        <tr>
            <td align="center">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                            width: 72px; height: 72px; border-radius: 50%;
                            display: inline-block; line-height: 72px; text-align: center;">
                    <span style="color: white; font-size: 36px; line-height: 72px;">✓</span>
                </div>
            </td>
        </tr>
    </table>

    <h3 style="color: #111827; text-align: center; font-size: 22px; margin: 0 0 8px;">¡Pedido Confirmado!</h3>
    <p style="color: #6B7280; text-align: center; font-size: 14px; margin: 0 0 30px;">
        Hola <strong>${nombre}</strong>, recibimos tu pedido y está siendo procesado.
    </p>

    <!-- Datos del pedido -->
    <div style="background: white; border-radius: 12px; padding: 20px; margin-bottom: 20px;
                box-shadow: 0 1px 4px rgba(0,0,0,0.07);">
        <p style="margin: 0 0 12px; font-size: 13px; color: #9CA3AF; text-transform: uppercase; letter-spacing: 1px;">
            Información del pedido
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
                <td style="padding: 6px 0; color: #6B7280;">Fecha</td>
                <td style="padding: 6px 0; color: #111827; text-align: right;">
                    ${new Date(pedido.fechaPedido).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
                </td>
            </tr>
            <tr>
                <td style="padding: 6px 0; color: #6B7280;">Método de pago</td>
                <td style="padding: 6px 0; color: #111827; text-align: right;">${pedido.metodoPago}</td>
            </tr>
            <tr>
                <td style="padding: 6px 0; color: #6B7280;">Dirección de envío</td>
                <td style="padding: 6px 0; color: #111827; text-align: right;">
                    ${pedido.direccion.calle}, ${pedido.direccion.ciudad} ${pedido.direccion.codigoPostal}
                </td>
            </tr>
        </table>
    </div>

    <!-- Productos -->
    <div style="background: white; border-radius: 12px; padding: 20px; margin-bottom: 20px;
                box-shadow: 0 1px 4px rgba(0,0,0,0.07);">
        <p style="margin: 0 0 12px; font-size: 13px; color: #9CA3AF; text-transform: uppercase; letter-spacing: 1px;">
            Productos
        </p>
        <table style="width: 100%; border-collapse: collapse;">
            <thead>
                <tr style="border-bottom: 2px solid #E5E7EB;">
                    <th style="padding: 8px; text-align: left; font-size: 13px; color: #6B7280;">Producto</th>
                    <th style="padding: 8px; text-align: center; font-size: 13px; color: #6B7280;">Cant.</th>
                    <th style="padding: 8px; text-align: right; font-size: 13px; color: #6B7280;">Subtotal</th>
                </tr>
            </thead>
            <tbody>
                ${generarFilasProductos(pedido.productos)}
            </tbody>
        </table>
    </div>

    <!-- Totales -->
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-radius: 12px; padding: 20px; margin-bottom: 24px; color: white;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; opacity: 0.85;">
            <span>Subtotal</span>
            <span>$${pedido.subtotal.toLocaleString('es-CO')}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 14px; opacity: 0.85;">
            <span>Envío</span>
            <span>${pedido.envio === 0 ? 'Gratis' : '$' + pedido.envio.toLocaleString('es-CO')}</span>
        </div>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,0.3); margin: 0 0 12px;">
        <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: 700;">
            <span>Total</span>
            <span>$${pedido.total.toLocaleString('es-CO')}</span>
        </div>
    </div>

    <!-- CTA -->
    <div style="text-align: center; margin-bottom: 28px;">
        <a href="http://127.0.0.1:5500/src/pages/productos.html"
            style="background: linear-gradient(to right, #4F46E5, #7C3AED);
                   color: white; padding: 13px 32px;
                   text-decoration: none; border-radius: 10px;
                   display: inline-block; font-weight: 600; font-size: 15px;">
            Seguir Comprando
        </a>
    </div>

    <p style="color: #6B7280; font-size: 13px; text-align: center; margin-bottom: 4px;">
        Si tienes alguna pregunta sobre tu pedido, responde a este correo o contáctanos.
    </p>

    <hr style="margin: 24px 0; border: none; border-top: 1px solid #E5E7EB;">

    <p style="color: #9CA3AF; font-size: 12px; text-align: center; margin: 0;">
        © 2025 TechStore Pro — Tu tienda de tecnología de confianza
    </p>
</div>
`;

/* ── Controlador principal ── */
export const crearPedido = async (req, res) => {
    try {
        const {
            productos, subtotal, envio, total, metodoPago, direccion,
            correoUsuario, nombreUsuario
        } = req.body;

        console.log("📦 Datos recibidos:", req.body);

        // Validaciones
        if (!productos || productos.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Debe incluir al menos un producto"
            });
        }

        if (!metodoPago || !direccion) {
            return res.status(400).json({
                success: false,
                message: "Faltan datos obligatorios (metodoPago o dirección)"
            });
        }

        if (!direccion.calle || !direccion.ciudad || !direccion.codigoPostal) {
            return res.status(400).json({
                success: false,
                message: "La dirección está incompleta"
            });
        }

        const metodosValidos = ['Efectivo contra entrega', 'tarjeta', 'nequi'];
        if (!metodosValidos.includes(metodoPago)) {
            return res.status(400).json({
                success: false,
                message: `Método de pago inválido: "${metodoPago}". Opciones válidas: ${metodosValidos.join(', ')}`
            });
        }

        // Guardar pedido
        const nuevoPedido = new Pedido({
            productos,
            subtotal,
            envio: envio || 0,
            total,
            metodoPago,
            direccion,
        });

        await nuevoPedido.save();
        console.log("✅ Pedido guardado:", nuevoPedido._id);

        // Enviar correo de confirmación si hay correo disponible
        console.log("📬 correoUsuario recibido:", correoUsuario || "⚠️ VACÍO — no se enviará correo");

        if (correoUsuario) {
            try {
                const htmlCorreo = construirCorreoPedido({
                    nombre: nombreUsuario || 'Cliente',
                    pedido: nuevoPedido
                });

                const info = await transporte.sendMail({
                    from: 'vanegasjoseignacio2@gmail.com',
                    to: correoUsuario,
                    subject: '🛒 Confirmación de Pedido - TechStore Pro',
                    html: htmlCorreo
                });

                console.log(`📧 Correo enviado a ${correoUsuario} — messageId: ${info.messageId}`);
            } catch (emailError) {
                // El pedido ya fue guardado, no fallar por error de correo
                console.error("❌ Error completo al enviar correo:", emailError);
            }
        }

        res.status(201).json({
            success: true,
            message: "Pedido guardado con éxito",
            pedido: nuevoPedido
        });

    } catch (error) {
        console.error("Error al guardar pedido:", error);
        res.status(500).json({
            success: false,
            message: "Error al guardar pedido",
            error: error.message
        });
    }
};