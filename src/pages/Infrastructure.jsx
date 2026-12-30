import { useState } from "react";
import { Link } from "react-router-dom";
import ClientsMarquee from "../components/ClientsMarquee";
import SEO from "../components/SEO";

const services = [
    {
        id: 1,
        image: "/images/projects/infra-telecom-v2.png",
        titleAr: "البنية التحتية للاتصالات والألياف البصرية",
        titleEn: "Telecom & Fiber Infrastructure",
        features: [
            { ar: "شبكات اتصالات متكاملة", en: "Integrated telecom networks" },
            { ar: "تمديد وربط شبكات الألياف البصرية", en: "Fiber-optic network installation and connection" },
            { ar: "توصيل الألياف للمنازل FTTH", en: "Fiber to the home (FTTH)" },
            { ar: "البنية الرقمية وتقنيات الجيل الخامس", en: "Digital infrastructure and 5G technologies" }
        ]
    },
    {
        id: 2,
        image: "/images/projects/infra-residential-v2.png",
        titleAr: "البنية التحتية للمشاريع السكنية",
        titleEn: "Residential Project Infrastructure",
        features: [
            { ar: "مجمعات سكنية متكاملة", en: "Integrated residential complexes" },
            { ar: "شبكات خدمات أرضية", en: "Ground service networks" },
            { ar: "استدامة وجودة تنفيذ", en: "Sustainable, quality execution" }
        ]
    },
    {
        id: 3,
        image: "/images/projects/infra-hero-v2.png",
        titleAr: "أعمال الحفر والخدمات الأرضية",
        titleEn: "Excavation & Ground Services",
        features: [
            { ar: "حفر للكهرباء والمياه", en: "Excavation for electricity and water" },
            { ar: "شبكات صرف صحي وسيول", en: "Sewage and stormwater networks" },
            { ar: "تمديدات الخدمات العامة", en: "Public-service extensions" }
        ]
    }
];

function Infrastructure() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";
    const [activeServiceId, setActiveServiceId] = useState(services[0].id);
    const activeService = services.find((service) => service.id === activeServiceId) || services[0];

    return (
        <main className="infrastructure-page" dir={direction}>
            <SEO
                title={language === "ar" ? "البنية التحتية والاتصالات - شبكات الألياف البصرية" : "Infrastructure and Telecom - Fiber-Optic Networks"}
                description={language === "ar" ? "تنفيذ شبكات الألياف البصرية FTTH وشبكات الاتصالات والجيل الخامس وأعمال الحفر وتمديد الكهرباء والمياه والصرف الصحي للمشاريع السكنية في المملكة العربية السعودية." : "FTTH fiber-optic, telecom and 5G networks, excavation, and electricity, water and sewage works for residential projects in Saudi Arabia."}
                canonicalUrl="https://www.alam-alaweal.com.sa/services/infrastructure"
            />
            <section className="infra-prime-hero">
                <div className="container infra-prime-hero-grid">
                    <div className="infra-prime-title">
                        <span className="infra-title-mark" aria-hidden="true"></span>
                        <h1>
                            <span>{language === "ar" ? "بنية تحتية" : "Infrastructure"}</span>
                            <span>{language === "ar" ? "للشبكات والخدمات" : "for networks and utilities"}</span>
                            <span className="infra-title-muted">
                                {language === "ar" ? "تنفيذ ميداني" : "Field execution"}
                            </span>
                            <span className="infra-title-muted">
                                {language === "ar" ? "بجودة موثوقة" : "with reliable quality"}
                            </span>
                        </h1>
                    </div>

                    <div className="infra-prime-copy">
                        <span className="infra-hero-eyebrow">
                            {language === "ar" ? "قطاع البنية التحتية" : "Infrastructure sector"}
                        </span>
                        <p>
                            {language === "ar"
                                ? "تتخصص شركة عالم الأوائل في تنفيذ شبكات الاتصالات والألياف البصرية وأعمال الحفر وتمديد الخدمات للمشاريع السكنية، وتشمل نطاقات العمل الكهرباء والمياه والصرف الصحي والسيول، من التجهيز حتى الفحص والتسليم."
                                : "Alam Al-Awael delivers telecom and fiber-optic networks, excavation works and utility extensions for residential projects, including electricity, water, sewage and stormwater scopes from preparation through testing and handover."
                            }
                        </p>
                        <div className="infra-hero-actions">
                            <Link to="/contact" className="infra-hero-primary">
                                {language === "ar" ? "ناقش مشروعك معنا" : "Discuss your project"}
                            </Link>
                            <Link to="/projects" className="infra-hero-secondary">
                                {language === "ar" ? "استعرض المشاريع" : "View projects"}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="infra-feature-image" aria-label={language === "ar" ? "أعمال البنية التحتية" : "Infrastructure work"}>
                <div className="container">
                    <div className="infra-feature-frame">
                        <img src="/images/projects/infra-hero-v2.png" alt={language === "ar" ? "تنفيذ أعمال البنية التحتية" : "Infrastructure work in progress"} />
                        <div className="infra-stats-strip">
                            <div><strong>2013</strong><span>{language === "ar" ? "عام التأسيس" : "Established"}</span></div>
                            <div><strong>FTTH</strong><span>{language === "ar" ? "شبكات ألياف بصرية" : "Fiber networks"}</span></div>
                            <div><strong>{language === "ar" ? "اتصالات" : "Telecom"}</strong><span>{language === "ar" ? "بنية تحتية رقمية" : "Digital infrastructure"}</span></div>
                            <div><strong>{language === "ar" ? "ميداني" : "On site"}</strong><span>{language === "ar" ? "تنفيذ داخل المملكة" : "Delivery across KSA"}</span></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="infra-expertise">
                <div className="container">
                    <div className="infra-expertise-heading">
                        <span>{language === "ar" ? "مجالات التنفيذ" : "Capabilities"}</span>
                        <h2>{language === "ar" ? "خبراتنا في البنية التحتية" : "Infrastructure expertise"}</h2>
                    </div>

                    <div className="infra-tabs" role="tablist" aria-label={language === "ar" ? "خدمات البنية التحتية" : "Infrastructure services"}>
                        {services.map((service) => {
                            const isActive = service.id === activeServiceId;

                            return (
                                <button
                                    key={service.id}
                                    type="button"
                                    className={isActive ? "infra-tab active" : "infra-tab"}
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveServiceId(service.id)}
                                >
                                    {language === "ar" ? service.titleAr : service.titleEn}
                                </button>
                            );
                        })}
                    </div>

                    <div className="infra-tab-panel" role="tabpanel">
                        <div className="infra-tab-copy">
                            <h3>{language === "ar" ? activeService.titleAr : activeService.titleEn}</h3>
                            <ul>
                                {activeService.features.map((feature) => (
                                    <li key={feature.en}>
                                        <span aria-hidden="true"></span>
                                        {language === "ar" ? feature.ar : feature.en}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/contact" className="infra-tab-link">
                                {language === "ar" ? "تواصل مع فريقنا" : "Contact our team"}
                                <span aria-hidden="true">←</span>
                            </Link>
                        </div>
                        <img src={activeService.image} alt={language === "ar" ? activeService.titleAr : activeService.titleEn} loading="lazy" />
                    </div>
                </div>
            </section>

            <section className="infra-delivery">
                <div className="container">
                    <div className="infra-delivery-heading">
                        <span>{language === "ar" ? "منهجية العمل" : "Our approach"}</span>
                        <h2>{language === "ar" ? "من التخطيط إلى التسليم" : "From planning to delivery"}</h2>
                        <p>
                            {language === "ar"
                                ? "مسار عمل واضح يضمن جودة التنفيذ وسلامة الموقع والالتزام بالبرنامج الزمني."
                                : "A clear delivery process focused on quality, site safety and schedule commitment."
                            }
                        </p>
                    </div>

                    <div className="infra-delivery-grid">
                        <article>
                            <span className="infra-step-number">01</span>
                            <h3>{language === "ar" ? "الدراسة والتخطيط" : "Study and planning"}</h3>
                            <p>{language === "ar" ? "معاينة الموقع وتحليل الاحتياجات ووضع خطة تنفيذ دقيقة." : "Site assessment, requirements analysis and a precise execution plan."}</p>
                        </article>
                        <article>
                            <span className="infra-step-number">02</span>
                            <h3>{language === "ar" ? "التنفيذ الميداني" : "Field execution"}</h3>
                            <p>{language === "ar" ? "تنسيق الفرق والمعدات وتنفيذ الأعمال وفق معايير السلامة." : "Coordinating teams and equipment while meeting safety standards."}</p>
                        </article>
                        <article>
                            <span className="infra-step-number">03</span>
                            <h3>{language === "ar" ? "الفحص والتسليم" : "Testing and handover"}</h3>
                            <p>{language === "ar" ? "فحص الأعمال وتوثيقها وتسليم المشروع بجودة موثوقة." : "Testing, documentation and a reliable project handover."}</p>
                        </article>
                    </div>
                </div>
            </section>

            <ClientsMarquee />

            <section className="infra-banner">
                <div className="container">
                    <h2>{language === "ar" ? "شريكك الموثوق في البنية التحتية" : "Your trusted infrastructure partner"}</h2>
                    <Link to="/contact" className="infra-banner-btn">
                        {language === "ar" ? "تواصل معنا" : "Contact us"}
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default Infrastructure;
