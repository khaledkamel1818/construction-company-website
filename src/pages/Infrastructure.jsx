import { Link } from "react-router-dom";

const services = [
    {
        id: 1,
        icon: "📡",
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
        titleAr: "أعمال البنية التحتية للاتصالات",
        titleEn: "Telecom Infrastructure Works",
        features: [
            { ar: "شبكات اتصالات متكاملة", en: "Integrated Telecom Networks" },
            { ar: "بنية تحتية رقمية", en: "Digital Infrastructure" },
            { ar: "شراكة مع STC و ITC", en: "Partnership with STC & ITC" }
        ]
    },
    {
        id: 2,
        icon: "🏗️",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb9b68e8e?w=600&q=80",
        titleAr: "البنية التحتية للمشاريع السكنية",
        titleEn: "Residential Project Infrastructure",
        features: [
            { ar: "مجمعات سكنية متكاملة", en: "Integrated Residential Complexes" },
            { ar: "شبكات خدمات أرضية", en: "Ground Service Networks" },
            { ar: "استدامة وجودة تنفيذ", en: "Sustainability & Quality Execution" }
        ]
    },
    {
        id: 3,
        icon: "⚡",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&q=80",
        titleAr: "أعمال الحفر والخدمات الأرضية",
        titleEn: "Excavation & Ground Services",
        features: [
            { ar: "حفر للكهرباء والمياه", en: "Excavation for Electricity & Water" },
            { ar: "شبكات صرف صحي وسيول", en: "Sewage & Stormwater Networks" },
            { ar: "تمديدات الخدمات العامة", en: "Public Service Extensions" }
        ]
    },
    {
        id: 4,
        icon: "🌐",
        image: "https://images.unsplash.com/photo-1614064548016-0b5c13b4e7d7?w=600&q=80",
        titleAr: "شبكات الألياف البصرية",
        titleEn: "Fiber Optic Networks",
        features: [
            { ar: "توصيل الألياف للمنازل", en: "Fiber to the Home (FTTH)" },
            { ar: "شبكات اتصال حديثة", en: "Modern Communication Networks" },
            { ar: "تقنيات الجيل الخامس", en: "5G Technologies" }
        ]
    }
];

function Infrastructure() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    return (
        <main className="infrastructure-page" dir={direction}>
            
            {/* Header Section */}
            <section className="infra-header">
                <div className="container">
                    <span className="infra-icon-large">🏗️</span>
                    <h1 className="infra-heading">
                        {language === "ar" ? "قطاع البنية التحتية" : "Infrastructure Sector"}
                    </h1>
                    <p className="infra-subheading">
                        {language === "ar"
                            ? "حلول متكاملة في البنية التحتية للاتصالات والمشاريع السكنية والأعمال الهندسية"
                            : "Integrated solutions in telecom infrastructure, residential projects and engineering works"
                        }
                    </p>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="infra-bar">
                <div className="container">
                    <div className="infra-bar-grid">
                        <div className="infra-bar-item">
                            <span className="bar-number">+50</span>
                            <span className="bar-label">{language === "ar" ? "مشروع" : "Projects"}</span>
                        </div>
                        <div className="infra-bar-item">
                            <span className="bar-number">+15</span>
                            <span className="bar-label">{language === "ar" ? "عام" : "Years"}</span>
                        </div>
                        <div className="infra-bar-item">
                            <span className="bar-number">100%</span>
                            <span className="bar-label">{language === "ar" ? "جودة" : "Quality"}</span>
                        </div>
                        <div className="infra-bar-item">
                            <span className="bar-number">+200</span>
                            <span className="bar-label">{language === "ar" ? "كم كابلات" : "KM Cables"}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="infra-grid-section">
                <div className="container">
                    <div className="infra-grid">
                        {services.map((service) => (
                            <div key={service.id} className="infra-grid-card">
                                <div className="infra-grid-image">
                                    <img src={service.image} alt={language === "ar" ? service.titleAr : service.titleEn} loading="lazy" />
                                    <div className="infra-grid-icon">
                                        <span>{service.icon}</span>
                                    </div>
                                </div>
                                <div className="infra-grid-body">
                                    <h3 className="infra-grid-title">
                                        {language === "ar" ? service.titleAr : service.titleEn}
                                    </h3>
                                    <ul className="infra-grid-features">
                                        {service.features.map((feat, i) => (
                                            <li key={i}>
                                                <span className="feat-dot"></span>
                                                {language === "ar" ? feat.ar : feat.en}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link to="/contact" className="infra-grid-btn">
                                        {language === "ar" ? "طلب الخدمة" : "Request"}
                                        <span className="btn-arrow">←</span>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Banner */}
            <section className="infra-banner">
                <div className="container">
                    <h2 className="infra-banner-title">
                        {language === "ar"
                            ? "شريكك الموثوق في البنية التحتية"
                            : "Your Trusted Infrastructure Partner"
                        }
                    </h2>
                    <Link to="/contact" className="infra-banner-btn">
                        {language === "ar" ? "تواصل معنا" : "Contact Us"}
                    </Link>
                </div>
            </section>

        </main>
    );
}

export default Infrastructure;