import { Link } from "react-router-dom";
import {
    FiArrowLeft,
    FiArrowRight,
    FiCheckCircle,
    FiClipboard,
    FiPackage,
    FiShoppingBag,
    FiTool,
    FiTruck
} from "react-icons/fi";
import { commercialCategories } from "../data/commercialCatalog";
import SEO from "../components/SEO";

function Services() {
    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const direction = isArabic ? "rtl" : "ltr";
    const ArrowIcon = isArabic ? FiArrowLeft : FiArrowRight;

    const sectors = [
        {
            number: "01",
            icon: FiTool,
            titleAr: "المقاولات والبنية التحتية",
            titleEn: "Contracting and Infrastructure",
            descriptionAr: "تنفيذ شبكات الاتصالات والألياف البصرية وأعمال الحفر والخدمات الأرضية للمشاريع.",
            descriptionEn: "Telecommunications, fiber-optic, excavation and underground utility works for major projects.",
            image: "/images/projects/hero-telecom.png",
            to: "/services/infrastructure"
        },
        {
            number: "02",
            icon: FiShoppingBag,
            titleAr: "التجارة والمبيعات",
            titleEn: "Trade and Sales",
            descriptionAr: "توريد الطابعات وآلات التصوير والأحبار وتجهيزات المكاتب مع الصيانة والدعم الفني.",
            descriptionEn: "Printers, copiers, supplies and office equipment with maintenance and technical support.",
            image: commercialCategories.printers.image,
            to: "/services/commercial"
        },
        {
            number: "03",
            icon: FiTruck,
            titleAr: "تأجير المعدات",
            titleEn: "Equipment Rental",
            descriptionAr: "معدات وآليات مختارة لأعمال المواقع والنقل والرفع وفق الخيارات المتاحة للتأجير.",
            descriptionEn: "Selected equipment for site works, transport and lifting, available for rental.",
            image: "/images/rental/mobile-crane.jpeg",
            to: "/services/rental"
        }
    ];

    const processSteps = [
        {
            number: "01",
            icon: FiClipboard,
            titleAr: "فهم الاحتياج",
            titleEn: "Understand the Need",
            textAr: "مراجعة نطاق العمل والمواصفات والكميات المطلوبة.",
            textEn: "Reviewing the scope, specifications and required quantities."
        },
        {
            number: "02",
            icon: FiTool,
            titleAr: "التنفيذ أو التوريد",
            titleEn: "Execute or Supply",
            textAr: "تنسيق الموارد وتنفيذ الأعمال وفق المتطلبات المعتمدة.",
            textEn: "Coordinating resources and delivering to approved requirements."
        },
        {
            number: "03",
            icon: FiPackage,
            titleAr: "التسليم والدعم",
            titleEn: "Delivery and Support",
            textAr: "تسليم منظم ومتابعة تضمن استمرارية جودة الخدمة.",
            textEn: "Structured handover and follow-up that sustain service quality."
        }
    ];

    return (
        <main className="services-page" dir={direction}>
            <SEO
                title={language === "ar" ? "خدماتنا - مقاولات وتجارة وتأجير معدات" : "Our Services - Contracting, Trade and Equipment Rental"}
                description={language === "ar" ? "خدمات شركة عالم الأوائل للتجارة والمقاولات: قطاع البنية التحتية والاتصالات، قطاع التجارة والمبيعات (طابعات وأحبار وآلات تصوير)، وقطاع تأجير المعدات في منطقة الرياض." : "Alam Al-Awael services: infrastructure and telecom, trade and sales (printers, inks and copiers), and equipment rental in the Riyadh region."}
                canonicalUrl="https://www.alam-alaweal.com.sa/services"
            />
            <section className="services-hero">
                <img
                    className="services-hero-image"
                    src="/images/projects/hero.png"
                    alt=""
                    aria-hidden="true"
                />
                <div className="services-hero-overlay" aria-hidden="true" />
                <div className="container services-hero-inner">
                    <div className="services-hero-copy">
                        <span className="services-eyebrow">
                            {isArabic ? "خدمات متكاملة للمنشآت والمشاريع" : "Integrated Services for Organizations and Projects"}
                        </span>
                        <h1>
                            {isArabic
                                ? "خبرة تنفيذ وتوريد تدعم نجاح أعمالك"
                                : "Execution and Supply Expertise That Supports Your Success"}
                        </h1>
                        <p>
                            {isArabic
                                ? "نجمع بين المقاولات والبنية التحتية، حلول التجارة والمبيعات، وتأجير المعدات ضمن منظومة واحدة تركز على الجودة والالتزام."
                                : "We bring together contracting and infrastructure, trade and sales solutions, and equipment rental in one quality-focused service system."}
                        </p>
                        <div className="services-hero-actions">
                            <a href="#service-sectors" className="services-primary-action">
                                {isArabic ? "استعرض القطاعات" : "Explore Sectors"}
                                <ArrowIcon aria-hidden="true" />
                            </a>
                            <Link to="/contact" className="services-secondary-action">
                                {isArabic ? "ناقش احتياجك" : "Discuss Your Needs"}
                            </Link>
                        </div>
                    </div>

                    <div className="services-hero-points">
                        <span><FiCheckCircle aria-hidden="true" />{isArabic ? "جودة في التنفيذ" : "Quality Execution"}</span>
                        <span><FiCheckCircle aria-hidden="true" />{isArabic ? "حلول متعددة القطاعات" : "Multi-sector Solutions"}</span>
                        <span><FiCheckCircle aria-hidden="true" />{isArabic ? "دعم ومتابعة" : "Support and Follow-up"}</span>
                    </div>
                </div>
            </section>

            <section className="service-sectors" id="service-sectors">
                <div className="container">
                    <div className="services-section-heading">
                        <div>
                            <span>{isArabic ? "مجالات عملنا" : "Our Business Areas"}</span>
                            <h2>{isArabic ? "ثلاثة قطاعات، شريك واحد" : "Three Sectors, One Trusted Partner"}</h2>
                        </div>
                        <p>
                            {isArabic
                                ? "اختر القطاع المناسب للوصول إلى تفاصيل الخدمات والمنتجات والمعدات المتاحة."
                                : "Choose the relevant sector to explore available services, products and equipment."}
                        </p>
                    </div>

                    <div className="service-sector-grid">
                        {sectors.map((sector) => {
                            const SectorIcon = sector.icon;
                            return (
                                <Link className="service-sector-card" to={sector.to} key={sector.number}>
                                    <img src={sector.image} alt={isArabic ? sector.titleAr : sector.titleEn} loading="lazy" />
                                    <div className="service-sector-shade" aria-hidden="true" />
                                    <span className="service-sector-number">{sector.number}</span>
                                    <div className="service-sector-content">
                                        <div className="service-sector-icon"><SectorIcon aria-hidden="true" /></div>
                                        <h3>{isArabic ? sector.titleAr : sector.titleEn}</h3>
                                        <p>{isArabic ? sector.descriptionAr : sector.descriptionEn}</p>
                                        <strong>
                                            {isArabic ? "عرض القطاع" : "View Sector"}
                                            <ArrowIcon aria-hidden="true" />
                                        </strong>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="services-process">
                <div className="container services-process-layout">
                    <div className="services-process-copy">
                        <span>{isArabic ? "طريقة العمل" : "How We Work"}</span>
                        <h2>{isArabic ? "مسار واضح من الطلب إلى التسليم" : "A Clear Path from Request to Delivery"}</h2>
                        <p>
                            {isArabic
                                ? "نبدأ بفهم الاحتياج، ثم ننسق التنفيذ أو التوريد، ونختتم بتسليم منظم ومتابعة مستمرة."
                                : "We begin by understanding the requirement, coordinate delivery or execution, and finish with structured handover and follow-up."}
                        </p>
                    </div>
                    <div className="services-process-steps">
                        {processSteps.map((step) => {
                            const StepIcon = step.icon;
                            return (
                                <article className="services-process-step" key={step.number}>
                                    <span>{step.number}</span>
                                    <div className="services-process-icon"><StepIcon aria-hidden="true" /></div>
                                    <div>
                                        <h3>{isArabic ? step.titleAr : step.titleEn}</h3>
                                        <p>{isArabic ? step.textAr : step.textEn}</p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="services-cta">
                <div className="container services-cta-inner">
                    <div>
                        <span>{isArabic ? "لديك مشروع أو طلب توريد؟" : "Have a Project or Supply Request?"}</span>
                        <h2>{isArabic ? "دعنا نحدد الحل المناسب لاحتياجك" : "Let Us Define the Right Solution for Your Needs"}</h2>
                    </div>
                    <Link to="/contact" className="services-cta-link">
                        {isArabic ? "تواصل معنا" : "Contact Us"}
                        <ArrowIcon aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default Services;
