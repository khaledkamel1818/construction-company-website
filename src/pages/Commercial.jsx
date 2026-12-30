import { Link } from "react-router-dom";
import ClientsMarquee from "../components/ClientsMarquee";
import services from "../data/services";
import { commercialCategories } from "../data/commercialCatalog";
import SEO from "../components/SEO";

const tradeServices = services.filter((service) => service.division === "trade");
const catalogCategories = ["printers", "inks", "copiers", "maintenance"];

function Commercial() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";
    const t = (ar, en) => language === "ar" ? ar : en;
    const heroImage = tradeServices[2]?.image || tradeServices[0]?.image;

    return (
        <main className="commercial-page" dir={direction}>
            <SEO
                title={language === "ar" ? "قطاع التجارة والمبيعات - طابعات وأحبار وآلات تصوير" : "Trade and Sales - Printers, Inks and Copiers"}
                description={language === "ar" ? "توريد الطابعات وآلات التصوير والأحبار ومستلزمات المكاتب مع خدمات الصيانة والدعم الفني للمنشآت الحكومية والخاصة في المملكة العربية السعودية." : "Supply of printers, copiers, inks and office supplies, with maintenance and technical support for government and private organizations in Saudi Arabia."}
                canonicalUrl="https://www.alam-alaweal.com.sa/services/commercial"
            />
            <section className="trade-hero">
                <div className="container trade-hero-grid">
                    <div className="trade-hero-copy">
                        <span className="trade-eyebrow">{t("قطاع التجارة والمبيعات", "Trade & Sales Sector")}</span>
                        <h1>{t("حلول توريد وتجهيز تدعم أعمالك", "Supply solutions that support your business")}</h1>
                        <p>
                            {t(
                                "نوفر أجهزة الحاسب والطابعات ومستلزمات المكاتب، إلى جانب خدمات الصيانة والدعم الفني، لتلبية احتياجات المنشآت الحكومية والخاصة من مصدر واحد.",
                                "We supply computers, printers and office equipment alongside maintenance and technical support for government and private organizations."
                            )}
                        </p>
                        <div className="trade-hero-actions">
                            <Link to="/contact" className="trade-primary-btn">{t("اطلب عرض سعر", "Request a quote")}</Link>
                            <a href="#commercial-catalog" className="trade-secondary-btn">{t("استعرض المنتجات", "Explore products")}</a>
                        </div>
                    </div>

                    <div className="trade-hero-visual">
                        <img src={heroImage} alt={t("تجهيز المكاتب والمنشآت", "Office and facility supplies")} />
                        <div className="trade-visual-label">
                            <strong>{t("توريد متكامل", "Integrated supply")}</strong>
                            <span>{t("أجهزة، مستلزمات، تجهيز ودعم", "Devices, supplies, setup and support")}</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="trade-pillars" aria-label={t("مزايا القطاع التجاري", "Commercial sector advantages")}>
                <div className="container trade-pillars-grid">
                    <div><strong>{t("أجهزة مختارة", "Selected devices")}</strong><span>{t("حلول مناسبة لاحتياج المنشأة", "Solutions matched to business needs")}</span></div>
                    <div><strong>{t("توريد وتجهيز", "Supply and setup")}</strong><span>{t("من الطلب حتى التسليم", "From order through delivery")}</span></div>
                    <div><strong>{t("مستلزمات أصلية", "Original supplies")}</strong><span>{t("أحبار وقطع غيار موثوقة", "Reliable inks and spare parts")}</span></div>
                    <div><strong>{t("دعم فني", "Technical support")}</strong><span>{t("صيانة للأجهزة والشبكات", "Device and network maintenance")}</span></div>
                </div>
            </section>

            <section className="trade-catalog" id="commercial-catalog">
                <div className="container">
                    <div className="trade-section-heading">
                        <div>
                            <span>{t("كتالوج القطاع التجاري", "Trade catalog")}</span>
                            <h2>{t("المنتجات والخدمات", "Products and services")}</h2>
                        </div>
                        <p>{t("استعرض المنتجات حسب الفئة، وابحث بالموديل أو رقم الحبر قبل طلب عرض السعر.", "Browse by category and search by model or supply code before requesting a quotation.")}</p>
                    </div>

                    <div className="trade-catalog-grid">
                        {catalogCategories.map((slug, index) => {
                            const category = commercialCategories[slug];

                            return (
                                <Link to={`/services/commercial/${slug}`} key={slug} className="trade-catalog-card">
                                    <img src={category.image} alt={t(category.titleAr, category.titleEn)} loading="lazy" />
                                    <span className="trade-catalog-number">{String(index + 1).padStart(2, "0")}</span>
                                    <div>
                                        <span>{t(category.eyebrowAr, category.eyebrowEn)}</span>
                                        <h3>{t(category.titleAr, category.titleEn)}</h3>
                                        <p>{t(category.descriptionAr, category.descriptionEn)}</p>
                                        <strong>{t("عرض التفاصيل", "View details")} <span aria-hidden="true">←</span></strong>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="trade-process">
                <div className="container trade-process-grid">
                    <div className="trade-process-copy">
                        <span>{t("آلية التوريد", "Supply process")}</span>
                        <h2>{t("من تحديد الاحتياج إلى الدعم الفني", "From requirements to technical support")}</h2>
                        <p>{t("نتعامل مع طلبات التوريد كحل متكامل، يبدأ بفهم المواصفات وينتهي بتسليم جاهز للاستخدام.", "We treat procurement as a complete solution, from understanding specifications to ready-to-use delivery.")}</p>
                    </div>

                    <div className="trade-process-steps">
                        <div><span>01</span><div><h3>{t("تحديد المواصفات", "Define specifications")}</h3><p>{t("مراجعة الاحتياج والكميات وبيئة الاستخدام.", "Reviewing requirements, quantities and the operating environment.")}</p></div></div>
                        <div><span>02</span><div><h3>{t("التوريد والتجهيز", "Supply and setup")}</h3><p>{t("تجهيز الأجهزة والمستلزمات وفق الطلب المعتمد.", "Preparing devices and supplies to the approved request.")}</p></div></div>
                        <div><span>03</span><div><h3>{t("التسليم والدعم", "Delivery and support")}</h3><p>{t("تسليم منظم مع خدمات الصيانة والدعم الفني.", "Structured delivery with maintenance and technical support.")}</p></div></div>
                    </div>
                </div>
            </section>

            <ClientsMarquee />

            <section className="trade-cta">
                <div className="container">
                    <div>
                        <span>{t("جاهزون لتلبية احتياج منشأتك", "Ready to support your organization")}</span>
                        <h2>{t("اطلب عرض سعر للمنتجات والتجهيزات", "Request a quote for products and equipment")}</h2>
                    </div>
                    <Link to="/contact" className="trade-cta-btn">{t("تواصل معنا", "Contact us")}</Link>
                </div>
            </section>
        </main>
    );
}

export default Commercial;
