import { useState } from "react";
import equipment from "../data/equipment";
import company from "../data/company";
import SEO from "../components/SEO";

function Rental() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";
    const t = (ar, en) => language === "ar" ? ar : en;
    const phoneLink = company.phone.replace(/\s/g, "");
    const [activeCategory, setActiveCategory] = useState("all");

    const categories = [
        { id: "all", nameAr: "الكل", nameEn: "All" },
        ...equipment
            .filter((item, index, self) => self.findIndex((i) => i.category === item.category) === index)
            .map((item) => ({
                id: item.category,
                nameAr: item.categoryAr,
                nameEn: item.categoryEn
            }))
    ];

    const filteredEquipment =
        activeCategory === "all"
            ? equipment
            : equipment.filter((item) => item.category === activeCategory);

    return (
        <main className="rental-page" dir={direction}>
            <SEO
                title={language === "ar" ? "قطاع تأجير المعدات في الرياض" : "Equipment Rental in Riyadh"}
                description={language === "ar" ? "معدات وآليات متاحة للإيجار الشهري داخل منطقة الرياض: حفارات، لودرات، جرافات، ضواغط هواء، ورافعات لمواقع المشاريع والإنشاءات." : "Equipment and machinery for monthly rental in the Riyadh region: excavators, loaders, bulldozers, air compressors and cranes for project and construction sites."}
                canonicalUrl="https://www.alam-alaweal.com.sa/services/rental"
            />
            <section className="rental-hero">
                <div className="rental-hero-media" aria-hidden="true">
                    <img src="/images/rental/dyna-cargo.jpeg" alt="" />
                    <img src="/images/rental/backhoe-loader.jpeg" alt="" />
                    <img src="/images/rental/road-roller.jpeg" alt="" />
                </div>
                <div className="rental-hero-overlay"></div>
                <div className="container rental-hero-content">
                    <span className="rental-hero-eyebrow">
                        {t("عالم الأوائل للخدمات اللوجستية", "Alam Al-Awael Logistics")}
                    </span>
                    <h1>{t("قطاع التأجير", "Rental Sector")}</h1>
                    <p>{t(
                        "معدات متاحة للإيجار الشهري داخل منطقة الرياض، الأسعار حسب الاتفاق.",
                        "Equipment available for monthly rental within Riyadh, prices according to agreement."
                    )}</p>
                    <a href="#rental-equipment" className="rental-hero-action">
                        {t("استعرض المعدات", "View equipment")}
                    </a>

                    <div className="rental-hero-facts">
                        <div><strong>{equipment.length}</strong><span>{t("معدة متاحة", "Available units")}</span></div>
                        <div><strong>{categories.length - 1}</strong><span>{t("فئات معدات", "Equipment categories")}</span></div>
                        <div><strong>{t("شهري", "Monthly")}</strong><span>{t("نظام الإيجار", "Rental term")}</span></div>
                    </div>
                </div>
            </section>

            <section className="rental-filter-section" id="rental-equipment">
                <div className="container">
                    <div className="rental-categories">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className={`rental-cat-btn ${activeCategory === cat.id ? "active" : ""}`}
                                onClick={() => setActiveCategory(cat.id)}
                            >
                                {language === "ar" ? cat.nameAr : cat.nameEn}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <section className="rental-grid-section">
                <div className="container">
                    <div className="rental-grid">
                        {filteredEquipment.map((item) => (
                            <div key={item.id} className="rental-card">
                                <div className="rental-card-image">
                                    <img src={item.image} alt={language === "ar" ? item.nameAr : item.nameEn} loading="lazy" />
                                    <div className="rental-card-overlay"></div>
                                    <span className="rental-brand-badge">{item.model}</span>
                                </div>
                                <div className="rental-card-body">
                                    <h3 className="rental-card-title">
                                        {language === "ar" ? item.nameAr : item.nameEn}
                                    </h3>
                                    <ul className="rental-specs">
                                        {(language === "ar" ? item.specsAr : item.specsEn).map(
                                            (spec, idx) => (
                                                <li key={idx}>
                                                    <span className="spec-bullet"></span>
                                                    {spec}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                    <div className="rental-price">
                                        <span>{t("الأسعار", "Prices")}</span>
                                        <strong>{t("حسب الاتفاق", "According to agreement")}</strong>
                                    </div>
                                    <div className="rental-card-footer">
                                        <span className="rental-category-tag">
                                            {language === "ar" ? item.categoryAr : item.categoryEn}
                                        </span>
                                        <a
                                            href={`tel:${phoneLink}`}
                                            className="rental-rent-btn"
                                        >
                                            {language === "ar" ? "اطلب الإيجار" : "Request Rental"}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="rental-terms">
                <div className="container rental-terms-grid">
                    <div className="rental-terms-heading">
                        <span>{t("عرض الإيجار الشهري", "Monthly rental offer")}</span>
                        <h2>{t("ملاحظات", "Notes")}</h2>
                    </div>
                    <ul>
                        <li>{t("الأسعار حسب الاتفاق.", "Prices according to agreement.")}</li>
                        <li>{t("الأسعار داخل منطقة الرياض فقط.", "Prices apply within the Riyadh region only.")}</li>
                        <li>{t("الأسعار لا تشمل ضريبة القيمة المضافة.", "Prices exclude value-added tax.")}</li>
                        <li>{t("الأسعار تشمل السكن والديزل والإعاشة.", "Prices include accommodation, diesel and meals.")}</li>
                        <li>{t("الأسعار لا تشمل شهادة TUV.", "Prices exclude TUV certification.")}</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}

export default Rental;
