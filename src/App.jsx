import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Partners from "./pages/Partners";
import Contact from "./pages/Contact";
import Infrastructure from "./pages/Infrastructure";
import Commercial from "./pages/Commercial";
import Rental from "./pages/Rental";

function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/infrastructure" element={<Infrastructure />} />
                <Route path="/services/commercial" element={<Commercial />} />
                <Route path="/services/rental" element={<Rental />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/partners" element={<Partners />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

export default App;