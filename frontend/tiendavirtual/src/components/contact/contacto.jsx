import { useState } from "react";
import { motion } from "framer-motion";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    CheckCircle2,
    Send,
    Facebook,
    Instagram,
    Youtube,
    Linkedin,
    MessageCircle,
    Twitter,
} from "lucide-react";

// ─── Animation Variants ────────────────────────────────────────────────────────
const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
    }),
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.92 },
    show: (i = 0) => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
    }),
};

// ─── Sub-components ─────────────────────────────────────────────────────────────

function InfoCard({ icon: Icon, bgColor, iconColor, title, children, index }) {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={index}
            className="bg-white p-6 rounded-2xl shadow-md"
        >
            <div className="flex items-start space-x-4">
                <div className={`${bgColor} p-3 rounded-xl flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <div>{children}</div>
            </div>
        </motion.div>
    );
}

function SocialCard({ href, borderColor, hoverBg, icon: Icon, iconColor, name, handle, index }) {
    return (
        <motion.a
            href={href}
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={index}
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className={`flex flex-col items-center p-4 rounded-xl border-2 ${borderColor} ${hoverBg} transition-colors duration-200 cursor-pointer`}
        >
            <Icon className={`w-8 h-8 ${iconColor} mb-2`} />
            <span className="font-semibold text-gray-800 text-sm">{name}</span>
            <span className="text-xs text-gray-500">{handle}</span>
        </motion.a>
    );
}

// ─── Main Component ──────────────────────────────────────────────────────────────
export default function Contactenos() {
    const [form, setForm] = useState({
        nombre: "",
        email: "",
        telefono: "",
        tipo: "",
        mensaje: "",
        privacidad: false,
    });
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 4000);
    };

    const reasons = [
        "Atención personalizada y especializada",
        "Soporte técnico post-venta incluido",
        "Garantía extendida en todos nuestros productos",
        "Envío gratis en compras superiores a $500.000",
    ];

    const socialLinks = [
        { icon: Facebook, iconColor: "text-blue-600", borderColor: "border-blue-600", hoverBg: "hover:bg-blue-50", name: "Facebook", handle: "@techstore.co" },
        { icon: Instagram, iconColor: "text-pink-500", borderColor: "border-pink-500", hoverBg: "hover:bg-pink-50", name: "Instagram", handle: "@techstore.co" },
        { icon: Twitter, iconColor: "text-gray-700", borderColor: "border-gray-700", hoverBg: "hover:bg-gray-50", name: "Twitter / X", handle: "@techstore.co" },
        { icon: MessageCircle, iconColor: "text-green-500", borderColor: "border-green-500", hoverBg: "hover:bg-green-50", name: "WhatsApp", handle: "Chat directo" },
        { icon: Youtube, iconColor: "text-red-600", borderColor: "border-red-600", hoverBg: "hover:bg-red-50", name: "YouTube", handle: "TechStore TV" },
        { icon: Linkedin, iconColor: "text-blue-700", borderColor: "border-blue-700", hoverBg: "hover:bg-blue-50", name: "LinkedIn", handle: "TechStore Pro" },
    ];

    return (
        <>
            {/* ── Page Header ── */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="pt-8 pb-2"
            />

            {/* ── Main Content ── */}
            <main className="container mx-auto px-4 py-8 ">
                <div className="max-w-5xl mx-auto">

                    <motion.h2
                        variants={fadeUp}
                        initial="hidden"
                        animate="show"
                        className="text-2xl font-bold mb-6 text-gray-900"
                    >
                        Envíanos un mensaje
                    </motion.h2>

                    <div className="grid md:grid-cols-2 gap-8">

                        {/* ── Contact Form ── */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            animate="show"
                            custom={1}
                            className="bg-white p-8 rounded-2xl shadow-md"
                        >
                            <form className="space-y-4" onSubmit={handleSubmit}>
                                {/* Nombre + Email */}
                                <div className="grid md:grid-cols-2 gap-4">
                                    <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2}>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Nombre completo *
                                        </label>
                                        <input
                                            type="text"
                                            name="nombre"
                                            value={form.nombre}
                                            onChange={handleChange}
                                            placeholder="Tu nombre completo"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                            required
                                        />
                                    </motion.div>
                                    <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2.5}>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Correo electrónico *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            placeholder="tu@email.com"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                            required
                                        />
                                    </motion.div>
                                </div>

                                {/* Teléfono + Tipo */}
                                <div className="grid md:grid-cols-2 gap-4">
                                    <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Teléfono
                                        </label>
                                        <input
                                            type="tel"
                                            name="telefono"
                                            value={form.telefono}
                                            onChange={handleChange}
                                            placeholder="+57 300 123 4567"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                                        />
                                    </motion.div>
                                    <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3.5}>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Tipo de consulta *
                                        </label>
                                        <select
                                            name="tipo"
                                            value={form.tipo}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white"
                                            required
                                        >
                                            <option value="">Selecciona un tema</option>
                                            <option value="ventas">Ventas</option>
                                            <option value="soporte">Soporte técnico</option>
                                            <option value="garantia">Garantía</option>
                                            <option value="envio">Envíos</option>
                                            <option value="otro">Otro</option>
                                        </select>
                                    </motion.div>
                                </div>

                                {/* Mensaje */}
                                <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4}>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Mensaje *
                                    </label>
                                    <textarea
                                        name="mensaje"
                                        value={form.mensaje}
                                        onChange={handleChange}
                                        rows={4}
                                        placeholder="Describe tu consulta o mensaje en detalle..."
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                                        required
                                    />
                                </motion.div>

                                {/* Privacidad */}
                                <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4.5} className="flex items-start gap-2">
                                    <input
                                        type="checkbox"
                                        name="privacidad"
                                        checked={form.privacidad}
                                        onChange={handleChange}
                                        className="mt-0.5 accent-blue-600"
                                        required
                                    />
                                    <label className="text-sm text-gray-600">
                                        He leído y acepto la{" "}
                                        <a href="#" className="text-blue-600 hover:underline">
                                            política de privacidad
                                        </a>{" "}
                                        y el tratamiento de mis datos personales *
                                    </label>
                                </motion.div>

                                {/* Submit */}
                                <motion.div variants={fadeUp} initial="hidden" animate="show" custom={5}>
                                    <motion.button
                                        type="submit"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md"
                                    >
                                        <Send className="w-5 h-5" />
                                        Enviar Mensaje
                                    </motion.button>
                                </motion.div>

                                {/* Success message */}
                                {sent && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="flex items-center gap-2 text-green-600 bg-green-50 border border-green-200 px-4 py-3 rounded-xl text-sm font-medium"
                                    >
                                        <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                        ¡Mensaje enviado correctamente! Te responderemos pronto.
                                    </motion.div>
                                )}
                            </form>
                        </motion.div>

                        {/* ── Right Column ── */}
                        <div className="space-y-5">

                            {/* Dirección */}
                            <InfoCard icon={MapPin} bgColor="bg-blue-100" iconColor="text-blue-600" index={1}>
                                <h4 className="font-semibold text-gray-800">Oficina Principal</h4>
                                <p className="text-gray-600 text-sm mt-1">Carrera 11 # 93-07, Oficina 501</p>
                                <p className="text-gray-600 text-sm">Bogotá D.C., Colombia</p>
                            </InfoCard>

                            {/* Teléfonos */}
                            <InfoCard icon={Phone} bgColor="bg-green-100" iconColor="text-green-600" index={2}>
                                <h4 className="font-semibold text-gray-800">Teléfonos</h4>
                                <p className="text-sm text-gray-600 mt-1">Línea fija: +57 (1) 234-5678</p>
                                <p className="text-sm text-gray-600">Celular: +57 300 123 4567</p>
                                <p className="text-sm text-gray-600">WhatsApp Business: +57 300 123 4567</p>
                            </InfoCard>

                            {/* Correos */}
                            <InfoCard icon={Mail} bgColor="bg-purple-100" iconColor="text-purple-600" index={3}>
                                <h4 className="font-semibold text-gray-800 mb-1">Correos Departamentales</h4>
                                <p className="text-sm text-gray-600">General: info@techstorepro.co</p>
                                <p className="text-sm text-gray-600">Ventas: ventas@techstorepro.co</p>
                                <p className="text-sm text-gray-600">Soporte: soporte@techstorepro.co</p>
                                <p className="text-sm text-gray-600">Gerencia: gerencia@techstorepro.co</p>
                            </InfoCard>

                            {/* Horarios */}
                            <InfoCard icon={Clock} bgColor="bg-orange-100" iconColor="text-orange-600" index={4}>
                                <h4 className="font-semibold text-gray-800 mb-1">Horarios de Atención</h4>
                                <p className="text-sm text-gray-600">Lunes a Viernes: 8:00 AM – 6:00 PM</p>
                                <p className="text-sm text-gray-600">Sábados: 9:00 AM – 3:00 PM</p>
                                <p className="text-sm text-gray-600">Domingos y festivos: Cerrado</p>
                                <p className="text-xs text-gray-400 mt-1">Zona horaria: GMT-5 (Bogotá)</p>
                            </InfoCard>

                            {/* Redes Sociales */}
                            <motion.div
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                custom={5}
                                className="p-6 rounded-2xl shadow-md bg-white"
                            >
                                <h4 className="font-semibold mb-5 text-center text-gray-800 text-lg">
                                    Síguenos en Redes Sociales
                                </h4>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {socialLinks.map((s, i) => (
                                        <SocialCard key={s.name} href="#" index={i} {...s} />
                                    ))}
                                </div>
                            </motion.div>

                            {/* ¿Por qué elegirnos? */}
                            <motion.div
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                custom={6}
                                className="bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200 p-6 rounded-2xl shadow-md"
                            >
                                <h4 className="font-semibold mb-4 text-gray-800">¿Por qué elegirnos?</h4>
                                <ul className="space-y-3">
                                    {reasons.map((reason, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -16 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1, duration: 0.4 }}
                                            className="flex items-center gap-2 text-gray-600 text-sm"
                                        >
                                            <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                            {reason}
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>

                        </div>
                    </div>
                </div>
            </main>

            {/* ── Newsletter ── */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 mt-8"
            >
                <div className="container mx-auto px-4 text-center text-white">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl font-bold mb-4"
                    >
                        Mantente al día con TechStore Pro
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-lg mb-8 opacity-90"
                    >
                        Recibe las últimas ofertas y novedades tecnológicas
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-md mx-auto flex gap-4"
                    >
                        <input
                            type="email"
                            placeholder="Tu email"
                            className="flex-1 px-4 py-3 bg-white rounded-xl text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-300 transition"
                        />
                        <motion.button
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200 shadow"
                        >
                            Suscribirse
                        </motion.button>
                    </motion.div>
                </div>
            </motion.section>
        </>
    );
}