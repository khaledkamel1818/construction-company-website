function ServiceCard({ service }) {
    const language = localStorage.getItem("language") || "ar";

    return (
        <article className="service-card">
            <div className="service-image">
                <img
                    src={service.image}
                    alt={language === "ar" ? service.titleAr : service.titleEn}
                    loading="lazy"
                />
                <div className="service-overlay">
                    <span className="service-icon-large">{service.icon}</span>
                </div>
            </div>
            <div className="service-content">
                <h3>{language === "ar" ? service.titleAr : service.titleEn}</h3>
                <p>{language === "ar" ? service.descriptionAr : service.descriptionEn}</p>
                <ul className="service-features">
                    {(language === "ar" ? service.featuresAr : service.featuresEn).map((feature, index) => (
                        <li key={index}>
                            <span className="feature-check">✓</span>
                            {feature}
                        </li>
                    ))}
                </ul>
                <a href="/contact" className="service-link">
                    {language === "ar" ? "اطلب الخدمة" : "Request Service"}
                    <span className="link-arrow">←</span>
                </a>
            </div>
        </article>
    );
}

export default ServiceCard;