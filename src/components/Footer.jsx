/******************************************************************************
 *
 * اسم الملف:
 * Footer.jsx
 *
 * =============================================================================
 * وظيفة الملف:
 * =============================================================================
 *
 * مكوّن الفوتر الرئيسي للموقع.
 *
 * يحتوي على:
 * - معلومات عن الشركة
 * - الروابط السريعة
 * - معلومات الاتصال
 * - حقوق النشر
 *
 *****************************************************************************/


import { Link } from "react-router-dom";
import company from "../data/company";


/******************************************************************************
 *
 * مكوّن الفوتر
 * =============================================================================
 *
 * يقوم بـ:
 * 1. عرض معلومات الشركة
 * 2. عرض الروابط السريعة
 * 3. عرض معلومات الاتصال
 * 4. عرض حقوق النشر
 *
 *****************************************************************************/

function Footer() {
    // الحصول على السنة الحالية
    const currentYear = new Date().getFullYear();
    
    // استرجاع اللغة المحفوظة أو استخدام العربية كافتراضية
    const language = localStorage.getItem("language") || "ar";

    return (
        <footer className="main-footer">
            <div className="footer-content">
                {/* معلومات عن الشركة */}
                <div className="footer-about">
                    <img
                        src="/images/clients/logo.png"
                        alt={language === "ar" ? company.nameAr : company.nameEn}
                        className="footer-logo"
                    />
                    <h3>
                        {language === "ar" ? "شركة عالم الأوائل للتجارة والمقاولات" : "Alam Al-Awael Trading and Contracting Co."}
                    </h3>
                    <p>
                        {language === "ar"
                            ? "شركة سعودية تأسست عام 2013، متخصصة في أعمال المقاولات العامة، والبنية التحتية، وشبكات الاتصالات والألياف الضوئية، إضافة إلى حلول التجارة وتقنية المعلومات، وفق أعلى معايير الجودة وبما يتوافق مع مستهدفات رؤية المملكة 2030."
                            : "A Saudi company established in 2013, specialized in general contracting, infrastructure, telecommunications and fiber optic networks, in addition to trade and IT solutions, according to the highest quality standards and in line with Saudi Vision 2030."}
                    </p>
                </div>

                {/* الروابط السريعة */}
                <div className="footer-links">
                    <h3>
                        {language === "ar" ? "روابط سريعة" : "Quick Links"}
                    </h3>
                    <ul>
                        <li><Link to="/">{language === "ar" ? "الرئيسية" : "Home"}</Link></li>
                        <li><Link to="/about">{language === "ar" ? "من نحن" : "About Us"}</Link></li>
                        <li><Link to="/services">{language === "ar" ? "خدماتنا" : "Our Services"}</Link></li>
                        <li><Link to="/projects">{language === "ar" ? "مشاريعنا" : "Projects"}</Link></li>
                        <li><Link to="/contact">{language === "ar" ? "تواصل معنا" : "Contact Us"}</Link></li>
                    </ul>
                </div>

                {/* معلومات الاتصال */}
                <div className="footer-contact">
                    <h3>
                        {language === "ar" ? "تواصل معنا" : "Contact Us"}
                    </h3>
                    <p>
                        📍 {language === "ar" ? company.addressAr : company.addressEn}
                    </p>
                    <p>
                        📞
                        <span className="phone-number">
                            {company.phone}
                        </span>
                    </p>
                    <p>
                        📞
                        <span className="phone-number">
                            {company.phone2}
                        </span>
                    </p>
                    <p>
                        ✉️
                        <span className="email-address">
                            {company.email}
                        </span>
                    </p>
                </div>
            </div>

            {/* حقوق النشر */}
            <div className="footer-bottom">
                <p>
                    © {currentYear} {company.nameAr}. {language === "ar" ? "جميع الحقوق محفوظة." : "All rights reserved."}
                </p>
            </div>
        </footer>
    );
}


/******************************************************************************
 *
 * تصدير المكوّن
 *
 *****************************************************************************/

export default Footer;