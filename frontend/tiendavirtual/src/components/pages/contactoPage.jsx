import Navbar from "../layout/Navbar.jsx";
import Contactenos from "../contact/contacto.jsx";
import Footer from "../layout/Footer.jsx";

export default function Contactopage() {
    return (
        <>
        <div className="bg-gray-50">
            <Navbar />
            <Contactenos/>
            <Footer/>
            </div>
        </>
    );
}