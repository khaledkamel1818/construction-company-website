import { useState } from "react";
import equipment from "../data/equipment";
import SectionTitle from "../components/SectionTitle";

function Rental() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";
    const [activeCategory, setActiveCategory] = useState("all");

    // Get unique categories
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

    // Filter equipment by category
    const filteredEquipment =
        activeCategory === "all"
            ? equipment
            : equipment.filter((item) => item.category === activeCategory);

    return (
        <main className="rental-page" dir={direction}>
            {/* Page Header */}
            <section className="rental-header">
                <div className="container">
                    <SectionTitle
                        titleAr="قطاع التاجير"
                        titleEn="Rental Sector"
                        descriptionAr="نقدم أسطولاً متكاملاً من المعدات الثقيلة للإيجار بأسعار تنافسية مع خدمة صيانة متميزة، لتلبية احتياجات مشاريعكم في مختلف المجالات."
                        descriptionEn="We offer a comprehensive fleet of heavy equipment for rent at competitive prices with excellent maintenance service to meet your project needs."
                    />
                </div>
            </section>

            {/* Stats Bar */}
            <section className="rental-bar">
                <div className="container">
                    <div className="rental-bar-grid">
                        <div className="rental-bar-item">
                            <span className="bar-number">{equipment.length}</span>
                            <span className="bar-label">
                                {language === "ar" ? "معدة للإيجار" : "Equipment for Rent"}
                            </span>
                        </div>
                        <div className="rental-bar-item">
                            <span className="bar-number">{
                                equipment.filter((e) => e.brand === "CAT").length
                            }</span>
                            <span className="bar-label">
                                {language === "ar" ? "معدات كاتربيلر" : "CAT Equipment"}
                            </span>
                        </div>
                        <div className="rental-bar-item">
                            <span className="bar-number">{categories.length - 1}</span>
                            <span className="bar-label">
                                {language === "ar" ? "فئات متنوعة" : "Different Categories"}
                            </span>
                        </div>
                        <div className="rental-bar-item">
                            <span className="bar-number">24/7</span>
                            <span className="bar-label">
                                {language === "ar" ? "خدمة ودعم" : "Support & Service"}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="rental-filter-section">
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

            {/* Equipment Grid */}
            <section className="rental-grid-section">
                <div className="container">
                    <div className="rental-grid">
                        {filteredEquipment.map((item) => (
                            <div key={item.id} className="rental-card">
                                <div className="rental-card-image">
                                    <img src={item.image} alt={language === "ar" ? item.nameAr : item.nameEn} loading="lazy" />
                                    <div className="rental-card-overlay"></div>
                                    <div className="rental-card-icon">{item.icon}</div>
                                    <span className="rental-brand-badge">{item.brand} {item.model}</span>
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
                                    <div className="rental-card-footer">
                                        <span className="rental-category-tag">
                                            {language === "ar" ? item.categoryAr : item.categoryEn}
                                        </span>
                                        <a
                                            href={`tel:+966500000000`}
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

            {/* Call to Action Banner */}
            <section className="rental-banner">
                <div className="container">
                    <h2 className="rental-banner-title">
                        {language === "ar"
                            ? "هل تبحث عن معدة معينة؟"
                            : "Looking for a specific equipment?"}
                    </h2>
                    <p className="rental-banner-desc">
                        {language === "ar"
                            ? "تواصل معنا وسنوفر لك أفضل الحلول المناسبة لمشروعك"
                            : "Contact us and we will provide the best solutions for your project"}
                    </p>
                    <div className="rental-banner-actions">
                        <a href="/contact" className="rental-banner-btn">
                            {language === "ar" ? "اتصل بنا" : "Contact Us"}
                        </a>
                        <a href="tel:+966500000000" className="rental-banner-btn rental-banner-btn-secondary">
                            {language === "ar" ? "اتصل الآن" : "Call Now"}
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Rental;