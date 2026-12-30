import { useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { FiCheck, FiSearch, FiTool } from "react-icons/fi";
import {
    commercialCategories,
    copiers,
    inkFamilies,
    maintenanceServices,
    printers,
} from "../data/commercialCatalog";
import SEO from "../components/SEO";

const categoryLinks = ["printers", "inks", "copiers", "maintenance"];

function CommercialCategory({ category }) {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";
    const t = (ar, en) => language === "ar" ? ar : en;
    const content = commercialCategories[category];
    const [brand, setBrand] = useState("all");
    const [query, setQuery] = useState("");

    const products = category === "printers"
        ? printers
        : category === "copiers"
            ? copiers
            : category === "inks"
                ? inkFamilies
                : [];

    const filteredProducts = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();

        return products.filter((product) => {
            const matchesBrand = brand === "all" || product.brand === brand;
            const searchable = [
                product.name,
                product.brand,
                ...(product.codes || []),
                ...(product.specsAr || []),
                ...(product.specsEn || []),
            ].join(" ").toLowerCase();

            return matchesBrand && (!normalizedQuery || searchable.includes(normalizedQuery));
        });
    }, [brand, products, query]);

    if (!content) {
        return <Navigate to="/services/commercial" replace />;
    }

    const isMaintenance = category === "maintenance";
    const isInks = category === "inks";

    return (
        <main className="catalog-page" dir={direction}>
            <SEO
                title={t(content.titleAr, content.titleEn)}
                description={t(content.descriptionAr, content.descriptionEn)}
                canonicalUrl={`https://www.alam-alaweal.com.sa/services/commercial/${category}`}
            />
            <section className="catalog-hero">
                <img src={content.image} alt={t(content.titleAr, content.titleEn)} />
                <div className="catalog-hero-overlay"></div>
                <div className="container catalog-hero-content">
                    <Link to="/services/commercial" className="catalog-back-link">
                        {t("العودة إلى القطاع التجاري", "Back to Trade & Sales")}
                    </Link>
                    <span>{t(content.eyebrowAr, content.eyebrowEn)}</span>
                    <h1>{t(content.titleAr, content.titleEn)}</h1>
                    <p>{t(content.descriptionAr, content.descriptionEn)}</p>
                </div>
            </section>

            <nav className="catalog-nav" aria-label={t("فئات القطاع التجاري", "Trade categories")}>
                <div className="container">
                    {categoryLinks.map((slug) => (
                        <Link
                            key={slug}
                            to={`/services/commercial/${slug}`}
                            className={slug === category ? "active" : ""}
                        >
                            {t(commercialCategories[slug].titleAr, commercialCategories[slug].titleEn)}
                        </Link>
                    ))}
                </div>
            </nav>

            {isMaintenance ? (
                <MaintenanceContent t={t} />
            ) : (
                <section className="catalog-content">
                    <div className="container">
                        <div className="catalog-heading">
                            <div>
                                <span>{t(isInks ? "دليل الأصناف" : "المنتجات المتاحة", isInks ? "Product reference" : "Available products")}</span>
                                <h2>{t(
                                    isInks ? "ابحث برقم الحبر أو العلامة" : "اختر الجهاز المناسب لبيئة عملك",
                                    isInks ? "Find supplies by code or brand" : "Choose the right device for your workplace"
                                )}</h2>
                            </div>
                            <p>{t(
                                "التوفر والمواصفات النهائية تؤكد عند طلب عرض السعر.",
                                "Availability and final specifications are confirmed with your quotation."
                            )}</p>
                        </div>

                        <div className="catalog-tools">
                            <label className="catalog-search">
                                <FiSearch aria-hidden="true" />
                                <input
                                    type="search"
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder={t("ابحث بالاسم أو رقم المنتج", "Search by name or product code")}
                                    aria-label={t("بحث في المنتجات", "Search products")}
                                />
                            </label>
                            <div className="catalog-filters" aria-label={t("تصفية حسب العلامة", "Filter by brand")}>
                                <button type="button" className={brand === "all" ? "active" : ""} onClick={() => setBrand("all")}>
                                    {t("الكل", "All")}
                                </button>
                                {content.brands.map((brandName) => (
                                    <button
                                        type="button"
                                        key={brandName}
                                        className={brand === brandName ? "active" : ""}
                                        onClick={() => setBrand(brandName)}
                                    >
                                        {brandName}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={`catalog-grid ${isInks ? "catalog-ink-grid" : ""}`}>
                            {filteredProducts.map((product) => (
                                <article className="catalog-card" key={product.name}>
                                    <div className="catalog-card-image">
                                        <img
                                            src={product.image || content.image}
                                            alt={product.name}
                                            loading="lazy"
                                            onError={(event) => {
                                                event.currentTarget.onerror = null;
                                                event.currentTarget.src = content.image;
                                            }}
                                        />
                                    </div>
                                    <div className="catalog-card-body">
                                        <div className="catalog-card-top">
                                            <span>{product.brand}</span>
                                            <h3>{product.name}</h3>
                                        </div>
                                        {isInks ? (
                                            <>
                                                <p className="catalog-code-label">{t("أرقام المنتجات المتاحة", "Available product codes")}</p>
                                                <div className="catalog-codes">
                                                    {product.codes.map((code) => <span key={code}>{code}</span>)}
                                                </div>
                                            </>
                                        ) : (
                                            <ul>
                                                {(language === "ar" ? product.specsAr : product.specsEn).map((spec) => (
                                                    <li key={spec}><FiCheck aria-hidden="true" />{spec}</li>
                                                ))}
                                            </ul>
                                        )}
                                        <Link
                                            to="/contact"
                                            state={{ product: product.name }}
                                            className="catalog-card-link"
                                        >
                                            {t("طلب عرض سعر", "Request a quote")}
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="catalog-empty">
                                <strong>{t("لم نجد منتجًا مطابقًا", "No matching product found")}</strong>
                                <span>{t("جرّب رقمًا أو اسمًا آخر، أو تواصل معنا للتحقق من التوفر.", "Try another code or name, or contact us to check availability.")}</span>
                            </div>
                        )}
                    </div>
                </section>
            )}

            <section className="catalog-cta">
                <div className="container">
                    <div>
                        <span>{t("تحتاج مساعدة في الاختيار؟", "Need help choosing?")}</span>
                        <h2>{t("نحدد لك الحل الأنسب حسب حجم العمل والميزانية", "We match the right solution to your workload and budget")}</h2>
                    </div>
                    <Link to="/contact">{t("تواصل معنا", "Contact us")}</Link>
                </div>
            </section>
        </main>
    );
}

function MaintenanceContent({ t }) {
    const requestFields = [
        t("الاسم", "Name"),
        t("رقم الجوال", "Mobile number"),
        t("نوع الجهاز وموديله", "Device type and model"),
        t("وصف المشكلة", "Issue description"),
    ];

    return (
        <>
            <section className="maintenance-services">
                <div className="container">
                    <div className="catalog-heading">
                        <div>
                            <span>{t("الخدمات المقدمة", "Services")}</span>
                            <h2>{t("دعم فني يحافظ على جاهزية أجهزتك", "Technical support that keeps devices ready")}</h2>
                        </div>
                        <p>{t("نخدم الطابعات الليزر وآلات التصوير ونرتب الزيارة وفق بيانات الجهاز والعطل.", "We service laser printers and copiers, scheduling support based on device and fault details.")}</p>
                    </div>

                    <div className="maintenance-grid">
                        {maintenanceServices.map((service) => (
                            <article key={service.titleEn}>
                                <FiTool aria-hidden="true" />
                                <h3>{t(service.titleAr, service.titleEn)}</h3>
                                <p>{t(service.descriptionAr, service.descriptionEn)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="maintenance-request">
                <div className="container maintenance-request-grid">
                    <div>
                        <span>{t("طلب صيانة", "Service request")}</span>
                        <h2>{t("جهّز بيانات الجهاز لتسريع الاستجابة", "Prepare device details for a faster response")}</h2>
                        <p>{t("أرسل البيانات التالية عبر نموذج التواصل، وسيتولى الفريق مراجعة الطلب والتواصل معك.", "Send the following details through the contact form and the team will review your request and contact you.")}</p>
                    </div>
                    <ol>
                        {requestFields.map((field, index) => (
                            <li key={field}><span>{String(index + 1).padStart(2, "0")}</span>{field}</li>
                        ))}
                    </ol>
                    <Link to="/contact" state={{ service: "maintenance" }}>
                        {t("إرسال طلب صيانة", "Send service request")}
                    </Link>
                </div>
            </section>
        </>
    );
}

export default CommercialCategory;
