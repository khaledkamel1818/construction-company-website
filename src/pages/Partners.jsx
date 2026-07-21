/******************************************************************************
 *
 * اسم الملف:
 * Partners.jsx
 *
 * =============================================================================
 * وظيفة الملف:
 * =============================================================================
 *
 * صفحة عرض شركاء العمل.
 *
 *****************************************************************************/

import company from "../data/company";
import SectionTitle from "../components/SectionTitle";

function Partners() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    return (
        <main className="partners-page" dir={direction}>

            {/* Page Header */}
            <section className="page-header">
                <div className="container">
                    <SectionTitle
                        titleAr="شركاؤنا"
                        titleEn="Our Partners"
                        descriptionAr="نفخر بالعمل مع كبرى الشركات الوطنية في قطاعي الاتصالات والبنية التحتية."
                        descriptionEn="We are proud to work with leading national companies in telecom and infrastructure."
                    />
                </div>
            </section>

            {/* Partners Section */}
            <section className="partners-section">
                <div className="container">
                    <div className="partners-grid">
                        {(language === "ar" ? company.partnersAr : company.partnersEn).map((partner, index) => (
                            <div className="partner-card" key={index}>
                                <div className="partner-logo">
                                    <span className="partner-icon">🤝</span>
                                </div>
                                <h3>{partner}</h3>
                                <p>
                                    {language === "ar"
                                        ? "شريك استراتيجي في تقديم حلول متميزة"
                                        : "Strategic partner in delivering exceptional solutions"}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </main>
    );
}

export default Partners;