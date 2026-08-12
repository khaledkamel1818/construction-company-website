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
import CommercialCategory from "./pages/CommercialCategory";
import Rental from "./pages/Rental";
import NotFound from "./pages/NotFound";
import SiteInteractions from "./components/SiteInteractions";

function App() {
    return (
        <BrowserRouter>
            <SiteInteractions />
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/infrastructure" element={<Infrastructure />} />
                <Route path="/services/commercial" element={<Commercial />} />
                <Route path="/services/commercial/printers" element={<CommercialCategory category="printers" />} />
                <Route path="/services/commercial/inks" element={<CommercialCategory category="inks" />} />
                <Route path="/services/commercial/copiers" element={<CommercialCategory category="copiers" />} />
                <Route path="/services/commercial/maintenance" element={<CommercialCategory category="maintenance" />} />
                <Route path="/services/rental" element={<Rental />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/partners" element={<Partners />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
