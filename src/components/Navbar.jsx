import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import company from "../data/company";
import navigation from "../data/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

function Navbar() {
    const [mobileMenu, setMobileMenu] = useState(false);
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    // إغلاق القائمة عند تغيير اللغة
    useEffect(() => {
        setMobileMenu(false);
    }, [language]);

    // إغلاق القائمة عند النقر خارجها
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (mobileMenu && !e.target.closest('.main-header')) {
                setMobileMenu(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [mobileMenu]);

    return (
        <header className="main-header" dir={direction}>
            <div className="header-container">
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

                {/* زر القائمة للهواتف */}
                <button 
                    className="mobile-menu-btn"
                    onClick={() => setMobileMenu(!mobileMenu)}
                    aria-label={language === "ar" ? "القائمة" : "Menu"}
                >
                    <span className={`hamburger ${mobileMenu ? 'active' : ''}`}></span>
                </button>

                <nav className={`navigation ${mobileMenu ? 'active' : ''}`}>
                    {navigation.map((item) => (
                        <Link 
                            key={item.id} 
                            to={item.path}
                            onClick={() => setMobileMenu(false)}
                        >
                            {language === "ar" ? item.nameAr : item.nameEn}
                        </Link>
                    ))}
                </nav>

                <div className="header-actions">
                    <a href={`tel:${company.phone}`} className="contact-button">
                        {language === "ar" ? "اتصل بنا" : "Call Us"}
                    </a>
                    <LanguageSwitcher />
                </div>
            </div>
        </header>
    );
}

export default Navbar;