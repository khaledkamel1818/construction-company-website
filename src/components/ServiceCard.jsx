import { Link } from "react-router-dom";
import {
    FiArrowLeft,
    FiArrowRight,
    FiBriefcase,
    FiCheck,
    FiHome,
    FiMonitor,
    FiPrinter,
    FiRadio,
    FiSettings,
    FiTool,
    FiWifi
} from "react-icons/fi";

const serviceIcons = {
    1: FiRadio,
    2: FiHome,
    3: FiTool,
    4: FiWifi,
    5: FiMonitor,
    6: FiPrinter,
    7: FiBriefcase,
    8: FiSettings
};

function ServiceCard({ service }) {
    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const ServiceIcon = serviceIcons[service.id] || FiCheck;
    const ArrowIcon = isArabic ? FiArrowLeft : FiArrowRight;
    const destination = service.division === "contracting"
        ? "/services/infrastructure"
        : "/services/commercial";

    return (
        <article className="service-card">
            <div className="service-image">
                <img
                    src={service.image}
                    alt={isArabic ? service.titleAr : service.titleEn}
                    loading="lazy"
                />
                <div className="service-overlay">
                    <span className="service-icon-large"><ServiceIcon aria-hidden="true" /></span>
                </div>
            </div>
            <div className="service-content">
                <h3>{isArabic ? service.titleAr : service.titleEn}</h3>
                <p>{isArabic ? service.descriptionAr : service.descriptionEn}</p>
                <ul className="service-features">
                    {(isArabic ? service.featuresAr : service.featuresEn).map((feature) => (
                        <li key={feature}>
                            <span className="feature-check"><FiCheck aria-hidden="true" /></span>
                            {feature}
                        </li>
                    ))}
                </ul>
                <Link to={destination} className="service-link">
                    {isArabic ? "عرض التفاصيل" : "View Details"}
                    <ArrowIcon className="link-arrow" aria-hidden="true" />
                </Link>
            </div>
        </article>
    );
}

export default ServiceCard;
