import { useState } from "react";
import { Link } from "react-router-dom";
import company from "../data/company";
import navigation from "../data/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

function Navbar() {
    const [mobileMenu, setMobileMenu] = useState(false);
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    return (
        <header className="main-header" dir={direction}>

            <div className="header-container"></div>

            <a href="/" className="brand">
                <img
                    src="/images/clients/logo.png"
                    alt={language === "ar" ? company.nameAr : company.nameEn}
                    className="company-logo"
                />
                <div className="company-name">
                    <h2>{language === "ar" ? company.shortNameAr : company.shortNameEn}</h2>
                    <span>{language === "ar" ? company.nameAr : company.nameEn}</span>
                </div>
            </a>

            <nav className="navigation">
                {navigation.map((item) => (
                    <Link key={item.id} to={item.path}>
                        {language === "ar" ? item.nameAr : item.nameEn}
                    </Link>
                ))}
            </nav>

            <a href={`tel:${company.phone}`} className="contact-button">
                {language === "ar" ? "اتصل بنا" : "Call Us"}
            </a>

            <LanguageSwitcher />

        </header>
    );
}

export default Navbar;