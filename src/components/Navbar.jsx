import { useState, useEffect, useRef } from "react";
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
    const headerRef = useRef(null);
    const dropdownTimeout = useRef(null);
    const isHoverDevice = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // إغلاق القائمة عند تغيير اللغة
    useEffect(() => {
        setMobileMenu(false);
        setOpenDropdown(null);
    }, [language]);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!headerRef.current) return;

            // إغلاق القائمة المنسدلة إذا نقر المستخدم خارج الهيدر
            if (!headerRef.current.contains(e.target)) {
                setOpenDropdown(null);
                setMobileMenu(false);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setMobileMenu(false);
                setOpenDropdown(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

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

    const handleDropdownToggle = (id) => {
        setOpenDropdown(openDropdown === id ? null : id);
    };

    const handleDropdownEnter = (id) => {
        if (!isHoverDevice) return;
        if (dropdownTimeout.current) {
            clearTimeout(dropdownTimeout.current);
            dropdownTimeout.current = null;
        }
        setOpenDropdown(id);
    };

    const handleDropdownLeave = () => {
        if (!isHoverDevice) return;
        dropdownTimeout.current = setTimeout(() => {
            setOpenDropdown(null);
        }, 150);
    };

    // تنظيف التايمر عند إلغاء التركيب
    useEffect(() => {
        return () => {
            if (dropdownTimeout.current) {
                clearTimeout(dropdownTimeout.current);
            }
        };
    }, []);

    return (
        <header
            ref={headerRef}
            className={`main-header ${scrolled ? "scrolled" : ""}`}
            dir={direction}
        >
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
                            <div
                                key={item.id}
                                className={`nav-item has-dropdown ${openDropdown === item.id ? "dropdown-open" : ""}`}
                                onMouseEnter={() => handleDropdownEnter(item.id)}
                                onMouseLeave={handleDropdownLeave}
                            >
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
                                        onClick={() => handleDropdownToggle(item.id)}
                                        aria-label={language === "ar" ? "عرض أقسام الخدمات" : "Show service sectors"}
                                        aria-expanded={openDropdown === item.id}
                                    >
                                        <FiChevronDown className="dropdown-arrow" aria-hidden="true" />
                                    </button>
                                </div>
                                <div
                                    className={`dropdown-menu ${openDropdown === item.id ? "open" : ""}`}
                                    onMouseEnter={() => {
                                        if (dropdownTimeout.current) {
                                            clearTimeout(dropdownTimeout.current);
                                            dropdownTimeout.current = null;
                                        }
                                    }}
                                >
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