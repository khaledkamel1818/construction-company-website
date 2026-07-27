import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import company from "../data/company";
import navigation from "../data/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

function Navbar() {
    const [mobileMenu, setMobileMenu] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    // إغلاق القائمة عند تغيير اللغة
    useEffect(() => {
        setMobileMenu(false);
        setOpenDropdown(null);
    }, [language]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (mobileMenu && !e.target.closest('.main-header')) {
                setMobileMenu(false);
                setOpenDropdown(null);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setMobileMenu(false);
                setOpenDropdown(null);
            }
        };

        document.addEventListener('click', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('click', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [mobileMenu]);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 24);

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = () => {
        setMobileMenu(false);
        setOpenDropdown(null);
    };

    return (
        <header className={`main-header ${scrolled ? "scrolled" : ""}`} dir={direction}>
            <div className="header-container">
                <Link to="/" className="brand" onClick={handleNavClick}>
                    <img
                        src="/images/clients/logo.png"
                        alt={language === "ar" ? company.nameAr : company.nameEn}
                        className="company-logo"
                    />
                    <div className="company-name">
                        <h2>{language === "ar" ? company.shortNameAr : company.shortNameEn}</h2>
                        <span>{language === "ar" ? company.nameAr : company.nameEn}</span>
                    </div>
                </Link>

                {/* زر القائمة للهواتف */}
                <button 
                    className="mobile-menu-btn"
                    onClick={() => {
                        setMobileMenu(!mobileMenu);
                        if (mobileMenu) setOpenDropdown(null);
                    }}
                    aria-label={language === "ar" ? "القائمة" : "Menu"}
                    aria-expanded={mobileMenu}
                >
                    <span className={`hamburger ${mobileMenu ? 'active' : ''}`}></span>
                </button>

                <nav className={`navigation ${mobileMenu ? 'active' : ''}`}>
                    {navigation.map((item) => (
                        item.dropdown ? (
                            <div key={item.id} className="nav-item has-dropdown">
                                <div className="nav-dropdown-heading">
                                    <NavLink
                                        to={item.path}
                                        className={({ isActive }) => `nav-link dropdown-toggle ${isActive ? "active" : ""}`}
                                        onClick={handleNavClick}
                                    >
                                        {language === "ar" ? item.nameAr : item.nameEn}
                                    </NavLink>
                                    <button
                                        type="button"
                                        className="dropdown-control"
                                        onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                                        aria-label={language === "ar" ? "عرض أقسام الخدمات" : "Show service sectors"}
                                        aria-expanded={openDropdown === item.id}
                                    >
                                        <FiChevronDown className="dropdown-arrow" aria-hidden="true" />
                                    </button>
                                </div>
                                <div className={`dropdown-menu ${openDropdown === item.id ? "open" : ""}`}>
                                    {item.dropdown.map((sub) => (
                                        <NavLink
                                            key={sub.id}
                                            to={sub.path}
                                            className={({ isActive }) => `dropdown-item ${isActive ? "active" : ""}`}
                                            onClick={handleNavClick}
                                        >
                                            {language === "ar" ? sub.nameAr : sub.nameEn}
                                        </NavLink>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <NavLink
                                key={item.id}
                                to={item.path}
                                end={item.path === "/"}
                                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                                onClick={handleNavClick}
                            >
                                {language === "ar" ? item.nameAr : item.nameEn}
                            </NavLink>
                        )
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
