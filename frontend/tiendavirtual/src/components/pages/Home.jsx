import Navbar from "../layout/Navbar.jsx";
import Hero from "../Home/Hero.jsx";
import Categories from "../Home/Categoria.jsx";
import Feactureproducts from "../Home/Feactureproducts.jsx";
import Newsletter from "../Home/Newsletter.jsx";
import Footer from "../layout/Footer.jsx";

export default function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <Categories />
            <Feactureproducts />
            <Newsletter />
            <Footer />
        </>
    );
}