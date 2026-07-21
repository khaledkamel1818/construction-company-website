import company from "../data/company";
import SectionTitle from "../components/SectionTitle";

function About() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    return (
        <main className="about-page" dir={direction}>

            {/* Page Header */}
            <section className="page-header">
                <div className="container">
                    <SectionTitle
                        titleAr="من نحن"
                        titleEn="About Us"
                        descriptionAr="تعرف على شركة عالم الأوائل — تاريخنا، رؤيتنا، وشراكاتنا التي تجعلنا شريكك الموثوق."
                        descriptionEn="Learn about Alam Al-Awael — our history, vision, and partnerships that make us your trusted partner."
                    />
                </div>
            </section>

            {/* History Section */}
            <section className="about-history">
                <div className="container">
                    <div className="history-grid">
                        <div className="history-image">
                            <img
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=500&fit=crop"
                                alt="Company Building"
                                loading="lazy"
                            />
                            <div className="history-badge">
                                <span className="badge-year">{company.statistics.established}</span>
                                <span className="badge-label">{language === "ar" ? "تأسست" : "Established"}</span>
                            </div>
                        </div>
                        <div className="history-content">
                            <h2>{language === "ar" ? "تاريخ الشركة" : "Our History"}</h2>
                            <p>{language === "ar" ? company.aboutAr : company.aboutEn}</p>
                            <div className="history-stats">
                                <div className="h-stat">
                                    <strong>{company.statistics.established}</strong>
                                    <span>{language === "ar" ? "عام التأسيس" : "Founded"}</span>
                                </div>
                                <div className="h-stat">
                                    <strong>{company.statistics.expanded}</strong>
                                    <span>{language === "ar" ? "عام التوسع" : "Expansion"}</span>
                                </div>
                                <div className="h-stat">
                                    <strong>{company.statistics.experience}+</strong>
                                    <span>{language === "ar" ? "عام خبرة" : "Years Exp."}</span>
                                </div>
                                <div className="h-stat">
                                    <strong>{company.statistics.divisions}</strong>
                                    <span>{language === "ar" ? "أقسام رئيسية" : "Divisions"}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="about-timeline">
                <div className="container">
                    <h2>{language === "ar" ? "مسيرة النجاح" : "Our Journey"}</h2>
                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-year">2013</div>
                            <div className="timeline-content">
                                <h3>{language === "ar" ? "التأسيس" : "Establishment"}</h3>
                                <p>{language === "ar"
                                    ? "تأسست الشركة تحت اسم مؤسسة محمد عبد الكريم الهجيلان، متخصصة في المقاولات العامة وصيانة المرافق الحكومية وأعمال الحفر."
                                    : "Founded as Mohammed Abdul Karim Al-Hejailan Foundation, specialized in general contracting and government facility maintenance."}</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">2016</div>
                            <div className="timeline-content">
                                <h3>{language === "ar" ? "التوسع وإعادة العلامة التجارية" : "Expansion & Rebranding"}</h3>
                                <p>{language === "ar"
                                    ? "توسعت الشركة وأصبحت عالم الأوائل للتجارة والمقاولات، ودخلت في شراكات استراتيجية مع STC و KEIR و ITC."
                                    : "The company expanded and rebranded as Alam Al-Awael, entering strategic partnerships with STC, KEIR and ITC."}</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">2020</div>
                            <div className="timeline-content">
                                <h3>{language === "ar" ? "النمو في قطاع الاتصالات" : "Growth in Telecom"}</h3>
                                <p>{language === "ar"
                                    ? "توسعت عقود الشركة مع شركات الاتصالات الكبرى وشاركت في مشاريع الجيل الخامس والألياف البصرية."
                                    : "Expanded contracts with major telecom companies, participating in 5G and fiber optic projects."}</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">{new Date().getFullYear()}</div>
                            <div className="timeline-content">
                                <h3>{language === "ar" ? "اليوم" : "Today"}</h3>
                                <p>{language === "ar"
                                    ? "تعمل الشركة بقسمين رئيسيين — المقاولات والتجارة — وتقدم حلولاً متكاملة في جميع أنحاء المملكة."
                                    : "The company operates with two main divisions — Contracting and Trade — providing integrated solutions across the Kingdom."}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="about-vm">
                <div className="container">
                    <div className="vm-grid">
                        <div className="vm-card vision-card">
                            <div className="vm-icon">👁️</div>
                            <h3>{language === "ar" ? "رؤيتنا" : "Our Vision"}</h3>
                            <p>{language === "ar" ? company.visionAr : company.visionEn}</p>
                        </div>
                        <div className="vm-card mission-card">
                            <div className="vm-icon">🎯</div>
                            <h3>{language === "ar" ? "رسالتنا" : "Our Mission"}</h3>
                            <p>{language === "ar" ? company.missionAr : company.missionEn}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quality Section */}
            <section className="about-quality">
                <div className="container">
                    <div className="quality-grid">
                        <div className="quality-icon-box">
                            <span className="quality-icon">🛡️</span>
                        </div>
                        <div className="quality-content">
                            <h2>{language === "ar" ? "سياسة الجودة والسلامة" : "Quality & Safety Policy"}</h2>
                            <p>{language === "ar" ? company.qualityPolicyAr : company.qualityPolicyEn}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="about-values">
                <div className="container">
                    <h2>{language === "ar" ? "قيمنا" : "Our Values"}</h2>
                    <div className="values-grid">
                        {company.values.map((value, index) => (
                            <div className="value-card" key={index}>
                                <div className="value-number">{String(index + 1).padStart(2, '0')}</div>
                                <h3>{language === "ar" ? value.ar : value.en}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners Preview */}
            <section className="about-partners">
                <div className="container">
                    <h2>{language === "ar" ? "شركاؤنا" : "Our Partners"}</h2>
                    <p className="partners-intro">
                        {language === "ar"
                            ? "نفخر بالعمل مع كبرى الشركات الوطنية في قطاعي الاتصالات والبنية التحتية."
                            : "We are proud to work with leading national companies in telecom and infrastructure."}
                    </p>
                    <div className="partners-list">
                        {(language === "ar" ? company.partnersAr : company.partnersEn).map((partner, index) => (
                            <div className="partner-tag" key={index}>
                                {partner}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </main>
    );
}

export default About;