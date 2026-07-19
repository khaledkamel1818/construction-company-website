/******************************************************************************
 *
 * اسم الملف:
 * Navbar.jsx
 *
 *****************************************************************************/

import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (

        <header className="main-header">

            {/* الشعار واسم الشركة */}

            <div className="brand">

                <img
                    src="/images/clients/logo.png"
                    alt="شعار شركة عالم الأوائل"
                    className="company-logo"
                />

                <div className="company-name">

                    <h2>
                        شركة عالم الأوائل
                    </h2>

                    <span>
                        Alam Al-Awael Trading & Contracting Co.
                    </span>

                </div>

            </div>


            {/* زر القائمة للجوال */}

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="القائمة"
            >

                ☰

            </button>


            {/* القائمة */}

            <nav className={menuOpen ? "navigation active" : "navigation"}>

                <a href="/">
                    الرئيسية
                </a>

                <a href="/about">
                    من نحن
                </a>

                <a href="/services">
                    خدماتنا
                </a>

                <a href="/projects">
                    مشاريعنا
                </a>

                <a href="/contact">
                    تواصل معنا
                </a>

            </nav>


            {/* زر الاتصال */}

            <a
                href="tel:+966559672075"
                className="contact-button"
            >

                اتصل بنا

            </a>


            {/* تغيير اللغة */}

            <LanguageSwitcher />

        </header>

    );

}

export default Navbar;