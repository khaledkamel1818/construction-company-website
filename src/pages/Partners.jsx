import { Link } from "react-router-dom";
import {
    FiArrowLeft,
    FiArrowRight,
    FiCheckCircle,
    FiLayers,
    FiMessageCircle,
    FiShield,
    FiUsers
} from "react-icons/fi";
import company from "../data/company";
import SEO from "../components/SEO";

function Partners() {
    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const direction = isArabic ? "rtl" : "ltr";
    const ArrowIcon = isArabic ? FiArrowLeft : FiArrowRight;
    const partnerNames = isArabic ? company.partnersAr : company.partnersEn;

    const principles = [
        {
            icon: FiMessageCircle,
            titleAr: "تواصل واضح",
            titleEn: "Clear Communication",
            textAr: "تنسيق مستمر يوضح المسؤوليات والمتطلبات في كل مرحلة.",
            textEn: "Continuous coordination that keeps responsibilities and requirements clear."
        },
        {
            icon: FiShield,
            titleAr: "جودة مشتركة",
            titleEn: "Shared Quality",
            textAr: "التزام بمعايير التنفيذ والسلامة المتفق عليها للمشروع.",
            textEn: "Commitment to the agreed delivery and safety standards for every project."
        },
        {
            icon: FiLayers,
            titleAr: "تكامل الخبرات",
            titleEn: "Integrated Expertise",
            textAr: "تعاون يجمع القدرات الفنية والميدانية لخدمة نطاق العمل.",
            textEn: "Collaboration that brings technical and field capabilities together."
        }
    ];

    return (
        <main className="partners-page" dir={direction}>
            <SEO
                title={language === "ar" ? "شركاؤنا الاستراتيجيون" : "Our Strategic Partners"}
                description={language === "ar" ? "شركاء شركة عالم الأوائل للتجارة والمقاولات: شركة الاتصالات السعودية STC، كير الدولية، شركة الاتصالات المتكاملة ITC، وضوئيات، وغيرها من كبرى الشركات الوطنية." : "Partners of Alam Al-Awael Trading and Contracting: Saudi Telecom Company (STC), Keir International, Integrated Telecom Company (ITC), Dawiyat and other major national companies."}
                canonicalUrl="https://www.alam-alaweal.com.sa/partners"
            />
            <section className="partners-hero">
                <img
                    className="partners-hero-image"
                    src="/images/projects/infra-telecom-v2.png"
                    alt=""
                    aria-hidden="true"
                />
                <div className="partners-hero-overlay" aria-hidden="true" />
                <div className="container partners-hero-inner">
                    <div className="partners-hero-copy">
                        <span className="partners-eyebrow">
                            {isArabic ? "علاقات تبني أثرًا مستدامًا" : "Relationships That Build Lasting Impact"}
                        </span>
                        <h1>
                            {isArabic
                                ? "شراكات موثوقة تدعم نجاح المشاريع"
                                : "Trusted Partnerships Supporting Project Success"}
                        </h1>
                        <p>
                            {isArabic
                                ? "نفخر بالعمل مع جهات وشركات رائدة، ضمن علاقات مهنية تجمع جودة التنفيذ وتكامل الخبرات والالتزام بالنتائج."
                                : "We are proud to work with leading organizations through professional relationships built on delivery quality, integrated expertise and commitment to results."}
                        </p>
                        <div className="partners-hero-actions">
                            <a href="#success-partners" className="partners-primary-action">
                                {isArabic ? "استعرض الشركاء" : "Explore Partners"}
                                <ArrowIcon aria-hidden="true" />
                            </a>
                            <Link to="/contact" className="partners-secondary-action">
                                {isArabic ? "تواصل معنا" : "Contact Us"}
                            </Link>
                        </div>
                    </div>

                    <div className="partners-hero-facts">
                        <div>
                            <strong>{partnerNames.length}</strong>
                            <span>{isArabic ? "شراكات أعمال" : "Business Partnerships"}</span>
                        </div>
                        <div>
                            <strong>{company.clients.length}</strong>
                            <span>{isArabic ? "جهات في شبكة النجاح" : "Organizations in Our Network"}</span>
                        </div>
                        <div>
                            <strong>{company.founded}</strong>
                            <span>{isArabic ? "بداية مسيرتنا" : "Our Journey Began"}</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="partners-logos-section" id="success-partners">
                <div className="container">
                    <div className="partners-section-heading">
                        <div>
                            <span>{isArabic ? "شركاء النجاح" : "Success Partners"}</span>
                            <h2>{isArabic ? "جهات نعتز بالعمل معها" : "Organizations We Are Proud to Work With"}</h2>
                        </div>
                        <p>
                            {isArabic
                                ? "شبكة من الجهات الوطنية والإقليمية التي شاركتنا مسيرة العمل والإنجاز في قطاعات متعددة."
                                : "A network of national and regional organizations that have shared our journey of delivery across multiple sectors."}
                        </p>
                    </div>

                    <div className="partners-logo-grid">
                        {company.clients.map((client, index) => (
                            <figure className="partners-logo-item" key={client.nameEn}>
                                <span className="partners-logo-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <img
                                    src={client.image}
                                    alt={isArabic ? client.nameAr : client.nameEn}
                                    loading={index < 4 ? "eager" : "lazy"}
                                />
                                <figcaption>{isArabic ? client.nameAr : client.nameEn}</figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>

            <section className="partners-principles">
                <div className="container">
                    <div className="partners-principles-heading">
                        <span>{isArabic ? "أسس التعاون" : "Foundations of Collaboration"}</span>
                        <h2>{isArabic ? "ما نحرص عليه في كل شراكة" : "What We Prioritize in Every Partnership"}</h2>
                    </div>
                    <div className="partners-principles-grid">
                        {principles.map((principle) => {
                            const PrincipleIcon = principle.icon;
                            return (
                                <article key={principle.titleEn}>
                                    <div className="partners-principle-icon">
                                        <PrincipleIcon aria-hidden="true" />
                                    </div>
                                    <h3>{isArabic ? principle.titleAr : principle.titleEn}</h3>
                                    <p>{isArabic ? principle.textAr : principle.textEn}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="partners-directory">
                <div className="container partners-directory-layout">
                    <div className="partners-directory-copy">
                        <span>{isArabic ? "دليل الشراكات" : "Partnership Directory"}</span>
                        <h2>{isArabic ? "شركات ساهمت معنا في مسيرة الإنجاز" : "Companies Sharing Our Delivery Journey"}</h2>
                        <p>
                            {isArabic
                                ? "نعرض أسماء شركاء الأعمال كما هي معتمدة ضمن بيانات الشركة."
                                : "Business partner names are presented as listed in the company records."}
                        </p>
                        <div className="partners-directory-mark">
                            <FiUsers aria-hidden="true" />
                            <strong>{partnerNames.length}</strong>
                            <span>{isArabic ? "شركاء أعمال" : "Business Partners"}</span>
                        </div>
                    </div>

                    <div className="partners-name-list">
                        {partnerNames.map((partner, index) => (
                            <article key={partner}>
                                <span>{String(index + 1).padStart(2, "0")}</span>
                                <h3>{partner}</h3>
                                <FiCheckCircle aria-hidden="true" />
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="partners-cta">
                <div className="container partners-cta-inner">
                    <div>
                        <span>{isArabic ? "نرحب بفرص التعاون" : "Open to New Collaboration"}</span>
                        <h2>{isArabic ? "لنصنع شراكة تحقق قيمة مشتركة" : "Let Us Build a Partnership That Creates Shared Value"}</h2>
                    </div>
                    <Link to="/contact" className="partners-cta-link">
                        {isArabic ? "ابدأ التواصل" : "Start a Conversation"}
                        <ArrowIcon aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default Partners;
