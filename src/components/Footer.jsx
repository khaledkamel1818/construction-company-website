import { Link } from "react-router-dom";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import company from "../data/company";

function Footer() {
    const currentYear = new Date().getFullYear();

    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const direction = isArabic ? "rtl" : "ltr";
    const companyName = isArabic ? company.nameAr : company.nameEn;
    const phoneHref = (phone) => `tel:${phone.replace(/\s+/g, "")}`;

    return (
        <footer className="main-footer" dir={direction}>
            <div className="footer-content">
                <div className="footer-about">
                    <img src="/images/clients/logo.png" alt={companyName} className="footer-logo" />
                    <h3>{companyName}</h3>
                    <p>
                        {isArabic
                            ? "شركة سعودية تأسست عام 2013، متخصصة في أعمال المقاولات العامة، والبنية التحتية، وشبكات الاتصالات والألياف الضوئية، إضافة إلى حلول التجارة وتقنية المعلومات، وفق أعلى معايير الجودة وبما يتوافق مع مستهدفات رؤية المملكة 2030."
                            : "A Saudi company established in 2013, specializing in general contracting, infrastructure, telecommunications and fiber-optic networks, as well as trading and IT solutions. We deliver to high quality standards in support of Saudi Vision 2030."}
                    </p>
                </div>

                <div className="footer-links">
                    <h3>{isArabic ? "روابط سريعة" : "Quick Links"}</h3>
                    <ul>
                        <li>
                            <Link to="/">{isArabic ? "الرئيسية" : "Home"}</Link>
                        </li>
                        <li>
                            <Link to="/about">{isArabic ? "من نحن" : "About Us"}</Link>
                        </li>
                        <li>
                            <Link to="/services">{isArabic ? "خدماتنا" : "Our Services"}</Link>
                        </li>
                        <li>
                            <Link to="/projects">{isArabic ? "مشاريعنا" : "Projects"}</Link>
                        </li>
                        <li>
                            <Link to="/contact">{isArabic ? "تواصل معنا" : "Contact Us"}</Link>
                        </li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <h3>{isArabic ? "تواصل معنا" : "Contact Us"}</h3>
                    <p className="footer-contact-line">
                        <FiMapPin aria-hidden="true" />
                        <span>{isArabic ? company.addressAr : company.addressEn}</span>
                    </p>
                    <p className="footer-contact-line">
                        <FiPhone aria-hidden="true" />
                        <a
                            className="footer-contact-value phone-number"
                            href={phoneHref(company.phone)}
                            aria-label={`${isArabic ? "اتصل على" : "Call"} ${company.phone}`}
                        >
                            {company.phone}
                        </a>
                    </p>
                    <p className="footer-contact-line">
                        <FiPhone aria-hidden="true" />
                        <a
                            className="footer-contact-value phone-number"
                            href={phoneHref(company.phone2)}
                            aria-label={`${isArabic ? "اتصل على" : "Call"} ${company.phone2}`}
                        >
                            {company.phone2}
                        </a>
                    </p>
                    <p className="footer-contact-line">
                        <FiMail aria-hidden="true" />
                        <a className="footer-contact-value email-address" href={`mailto:${company.email}`}>
                            {company.email}
                        </a>
                    </p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © {currentYear} {companyName}. {isArabic ? "جميع الحقوق محفوظة." : "All rights reserved."}
                </p>
            </div>
        </footer>
    );
}

export default Footer;
