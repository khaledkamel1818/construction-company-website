import services from "../data/services";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";

function Services() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    const contractingServices = services.filter((s) => s.division === "contracting");
    const tradeServices = services.filter((s) => s.division === "trade");

    return (
        <main className="services-page" dir={direction}>

            {/* Page Header */}
            <section className="page-header">
                <div className="container">
                    <SectionTitle
                        titleAr="خدماتنا"
                        titleEn="Our Services"
                        descriptionAr="نقدم حلولاً متكاملة في المقاولات والبنية التحتية والتجارة وتقنية المعلومات عبر قسمين رئيسيين."
                        descriptionEn="We provide integrated solutions in contracting, infrastructure, trade and IT through two main divisions."
                    />
                </div>
            </section>

            {/* Contracting Division */}
            <section className="services-division">
                <div className="container">
                    <div className="division-header">
                        <div className="division-badge contracting-badge">
                            <span className="division-icon">🏗️</span>
                        </div>
                        <div className="division-info">
                            <h2 className="division-title">
                                {language === "ar" ? "فرع المقاولات" : "Contracting Branch"}
                            </h2>
                            <p className="division-desc">
                                {language === "ar"
                                    ? "تنفيذ مشاريع البنية التحتية للاتصالات والشبكات والأعمال الهندسية وفق أعلى معايير الجودة."
                                    : "Executing telecom infrastructure, networking and engineering projects with the highest quality standards."}
                            </p>
                        </div>
                    </div>
                    <div className="services-grid">
                        {contractingServices.map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Trade Division */}
            <section className="services-division">
                <div className="container">
                    <div className="division-header">
                        <div className="division-badge trade-badge">
                            <span className="division-icon">💼</span>
                        </div>
                        <div className="division-info">
                            <h2 className="division-title">
                                {language === "ar" ? "فرع التجارة والمبيعات" : "Trade & Sales Branch"}
                            </h2>
                            <p className="division-desc">
                                {language === "ar"
                                    ? "توريد أجهزة الكمبيوتر والطابعات والمعدات المكتبية وحلول تقنية المعلومات."
                                    : "Supply of computers, printers, office equipment and IT solutions."}
                            </p>
                        </div>
                    </div>
                    <div className="services-grid">
                        {tradeServices.map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                </div>
            </section>

        </main>
    );
}

export default Services;