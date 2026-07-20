import { Link } from "react-router-dom";
import ClientsMarquee from "../components/ClientsMarquee";

function Home() {
    const language = localStorage.getItem("language") || "ar";

    return (
        <div className="home-page">

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>
                        {language === "ar" ? "شركة مقاولات سعودية" : "A Saudi Contracting Company"}
                        <br />
                        {language === "ar" ? "نبني بثقة وننجز بجودة" : "Building with Trust, Delivering with Quality"}
                    </h1>
                    <p>
                        {language === "ar"
                            ? "نقدم حلول المقاولات المتكاملة للمشاريع السكنية والتجارية والبنية التحتية داخل المملكة العربية السعودية."
                            : "We provide integrated contracting solutions for residential, commercial and infrastructure projects across Saudi Arabia."}
                    </p>
                    <div className="hero-actions">
                        <Link to="/projects" className="btn-primary">
                            {language === "ar" ? "استعرض مشاريعنا" : "Our Projects"}
                        </Link>
                        <Link to="/contact" className="btn-secondary">
                            {language === "ar" ? "تواصل معنا" : "Contact Us"}
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section">
                <div className="section-container">
                    <h2>{language === "ar" ? "من نحن" : "About Us"}</h2>
                    <div className="about-content">
                        <p>
                            {language === "ar"
                                ? "شركة عالم الأوائل للتجارة والمقاولات هي شركة سعودية تأسست عام 2013 في مدينة الرياض، متخصصة في تنفيذ مشاريع البنية التحتية والاتصالات والأعمال الهندسية داخل المملكة العربية السعودية."
                                : "Alam Al-Awael Trading and Contracting Co. is a Saudi company established in 2013 in Riyadh, specialized in infrastructure projects, telecommunications and engineering works across Saudi Arabia."}
                        </p>
                        <p>
                            {language === "ar"
                                ? "نمكلك خبرة متخصصة في تنفيذ أعمال شبكات الاتصالات، مشاريع البنية التحتية السكنية، أعمال الحفر للخدمات العامة، ومشاريع توصيل شبكات الألياف البصرية."
                                : "We have specialized expertise in telecom networks, residential infrastructure, public utility excavation, and fiber optic network projects."}
                        </p>
                        <p>
                            {language === "ar"
                                ? "نعمل وفق منهجية تعتمد على الجودة والسلامة والالتزام بالمواصفات الفنية، مع التركيز على بناء شراكات طويلة الأمد وتقديم حلول موثوقة تدعم تطلعات المملكة ورؤية 2030."
                                : "We work with a methodology based on quality, safety and technical specifications, focusing on building long-term partnerships and reliable solutions supporting Saudi Vision 2030."}
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="services-section">
                <div className="section-container">
                    <h2>{language === "ar" ? "خدماتنا" : "Our Services"}</h2>
                    <p className="services-intro">
                        {language === "ar"
                            ? "نقدم حلولاً متكاملة في مجال البنية التحتية والاتصالات والمشاريع الهندسية داخل المملكة العربية السعودية."
                            : "We provide integrated solutions in infrastructure, telecommunications and engineering projects across Saudi Arabia."}
                    </p>
                    <div className="cards">
                        <div className="card">
                            <div className="service-icon">📡</div>
                            <h3>{language === "ar" ? "أعمال البنية التحتية للاتصالات" : "Telecom Infrastructure"}</h3>
                            <p>{language === "ar" ? "تنفيذ مشاريع شبكات الاتصالات والبنية التحتية للقطاعين الحكومي والخاص وفق أعلى معايير الجودة." : "Telecom network and infrastructure projects for government and private sectors."}</p>
                        </div>
                        <div className="card">
                            <div className="service-icon">🏗️</div>
                            <h3>{language === "ar" ? "البنية التحتية للمشاريع السكنية" : "Residential Infrastructure"}</h3>
                            <p>{language === "ar" ? "تنفيذ أعمال البنية التحتية للمجمعات والمشاريع السكنية بما يضمن جودة التنفيذ واستدامة المشاريع." : "Infrastructure works for residential complexes ensuring quality and sustainability."}</p>
                        </div>
                        <div className="card">
                            <div className="service-icon">⚡</div>
                            <h3>{language === "ar" ? "أعمال الحفر والخدمات الأرضية" : "Excavation & Ground Services"}</h3>
                            <p>{language === "ar" ? "تنفيذ أعمال الحفر وتمديد شبكات الكهرباء والمياه والصرف الصحي وتصريف السيول." : "Excavation works and extension of electricity, water, sewage and drainage networks."}</p>
                        </div>
                        <div className="card">
                            <div className="service-icon">🌐</div>
                            <h3>{language === "ar" ? "شبكات الألياف البصرية" : "Fiber Optic Networks"}</h3>
                            <p>{language === "ar" ? "تنفيذ مشاريع توصيل شبكات الألياف البصرية للمشاريع السكنية وخدمات الاتصال الحديثة." : "Fiber optic network connection projects for residential and modern communication services."}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Numbers Section */}
            <section className="numbers-section">
                <div className="number-box">
                    <strong>2013</strong>
                    <span>{language === "ar" ? "تأسيس الشركة" : "Established"}</span>
                </div>
                <div className="number-box">
                    <strong>10+</strong>
                    <span>{language === "ar" ? "سنوات خبرة" : "Years Experience"}</span>
                </div>
                <div className="number-box">
                    <strong>2</strong>
                    <span>{language === "ar" ? "قطاعات أعمال رئيسية" : "Core Business Sectors"}</span>
                </div>
                <div className="number-box">
                    <strong>100%</strong>
                    <span>{language === "ar" ? "جودة والتزام" : "Quality & Commitment"}</span>
                </div>
            </section>

            {/* Projects Section */}
            <section className="projects-section">
                <div className="section-container">
                    <h2>{language === "ar" ? "مشاريعنا" : "Our Projects"}</h2>
                    <p className="projects-intro">
                        {language === "ar"
                            ? "نفخر بتنفيذ مجموعة من المشاريع في مجالات الاتصالات والبنية التحتية والخدمات الهندسية داخل المملكة العربية السعودية."
                            : "We are proud to deliver projects in telecommunications, infrastructure and engineering services across Saudi Arabia."}
                    </p>
                    <div className="projects-grid">
                        <div className="project-card">
                            <div className="project-image">
                                <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=250&fit=crop" alt={language === "ar" ? "مشاريع الاتصالات" : "Telecom Projects"} />
                            </div>
                            <h3>{language === "ar" ? "مشاريع البنية التحتية للاتصالات" : "Telecom Infrastructure Projects"}</h3>
                            <p>{language === "ar" ? "تنفيذ وتمديد شبكات الاتصالات والبنية التحتية الرقمية." : "Implementation and extension of telecom and digital infrastructure networks."}</p>
                        </div>
                        <div className="project-card">
                            <div className="project-image">
                                <img src="https://images.unsplash.com/photo-1563770660941-20978e870e26?w=400&h=250&fit=crop" alt={language === "ar" ? "شبكات الألياف البصرية" : "Fiber Optic Networks"} />
                            </div>
                            <h3>{language === "ar" ? "شبكات الألياف البصرية" : "Fiber Optic Networks"}</h3>
                            <p>{language === "ar" ? "تنفيذ مشاريع توصيل الألياف البصرية للمجمعات والمشاريع السكنية." : "Fiber optic connection projects for residential complexes and developments."}</p>
                        </div>
                        <div className="project-card">
                            <div className="project-image">
                                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=250&fit=crop" alt={language === "ar" ? "البنية التحتية" : "Infrastructure"} />
                            </div>
                            <h3>{language === "ar" ? "أعمال البنية التحتية" : "Infrastructure Works"}</h3>
                            <p>{language === "ar" ? "أعمال الحفر وتمديد شبكات الكهرباء والمياه والصرف وتصريف السيول." : "Excavation and extension of electricity, water, sewage and drainage networks."}</p>
                        </div>
                    </div>
                </div>
            </section>

            <ClientsMarquee />

            {/* Contact CTA */}
            <section className="contact-section">
                <div className="section-container">
                    <h2>{language === "ar" ? "هل لديك مشروع جديد؟" : "Have a New Project?"}</h2>
                    <p>{language === "ar" ? "تواصل معنا للحصول على استشارة وحل هندسي مناسب." : "Contact us for a consultation and the right engineering solution."}</p>
                    <Link to="/contact" className="btn-primary">
                        {language === "ar" ? "اطلب عرض سعر" : "Request a Quote"}
                    </Link>
                </div>
            </section>

        </div>
    );
}

export default Home;