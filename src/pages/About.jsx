import {
    FiAward,
    FiCheckCircle,
    FiCompass,
    FiEye,
    FiLayers,
    FiShield,
    FiTarget,
    FiTrendingUp,
    FiUsers
} from "react-icons/fi";
import company from "../data/company";
import SEO from "../components/SEO";

const valueIcons = [
    FiAward,
    FiShield,
    FiCheckCircle,
    FiTrendingUp,
    FiUsers,
    FiLayers
];

function About() {
    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const direction = isArabic ? "rtl" : "ltr";
    const currentYear = new Date().getFullYear();

    const journey = [
        {
            year: "2013",
            titleAr: "التأسيس",
            titleEn: "Establishment",
            textAr: "تأسست الشركة تحت اسم مؤسسة محمد عبد الكريم الهجيلان، متخصصة في المقاولات العامة وصيانة المرافق الحكومية وأعمال الحفر.",
            textEn: "Founded as Mohammed Abdul Karim Al-Hejailan Foundation, specializing in general contracting, government facility maintenance and excavation works."
        },
        {
            year: "2016",
            titleAr: "التوسع وإعادة بناء العلامة",
            titleEn: "Expansion and Rebranding",
            textAr: "توسعت الشركة وأصبحت عالم الأوائل للتجارة والمقاولات، ودخلت في شراكات استراتيجية مع STC وKEIR وITC.",
            textEn: "The company expanded and rebranded as Alam Al-Awael, entering strategic partnerships with STC, KEIR and ITC."
        },
        {
            year: "2020",
            titleAr: "النمو في قطاع الاتصالات",
            titleEn: "Growth in Telecommunications",
            textAr: "توسعت عقود الشركة مع شركات الاتصالات الكبرى وشاركت في مشاريع الجيل الخامس والألياف البصرية.",
            textEn: "The company expanded its contracts with leading telecom providers and participated in 5G and fiber-optic projects."
        },
        {
            year: String(currentYear),
            titleAr: "اليوم",
            titleEn: "Today",
            textAr: "تعمل الشركة بقسمين رئيسيين، المقاولات والتجارة، وتقدم حلولًا متكاملة في جميع أنحاء المملكة.",
            textEn: "Today, the company operates through two main divisions, Contracting and Trade, delivering integrated solutions across the Kingdom."
        }
    ];

    return (
        <main className="about-page" dir={direction}>
            <SEO
                title={language === "ar" ? "من نحن - شركة سعودية منذ 2013" : "About Us - A Saudi Company Since 2013"}
                description={language === "ar" ? "تعرف على شركة عالم الأوائل للتجارة والمقاولات، تأسست عام 2013 في الرياض، وتعمل في المقاولات العامة والبنية التحتية وشبكات الألياف البصرية بشراكات استراتيجية مع STC وITC وكير الدولية." : "Learn about Alam Al-Awael Trading and Contracting, established in Riyadh in 2013, delivering general contracting, infrastructure and fiber-optic networks in partnership with STC, ITC and Keir International."}
                canonicalUrl="https://www.alam-alaweal.com.sa/about"
            />
            <section className="about-hero">
                <img
                    className="about-hero-image"
                    src="/images/projects/infra-hero-v2.png"
                    alt=""
                    aria-hidden="true"
                />
                <div className="about-hero-overlay" aria-hidden="true" />
                <div className="container about-hero-inner">
                    <div className="about-hero-copy">
                        <span className="about-eyebrow">
                            {isArabic ? "شركة سعودية منذ 2013" : "A Saudi Company Since 2013"}
                        </span>
                        <h1>{isArabic ? company.nameAr : company.nameEn}</h1>
                        <p>
                            {isArabic
                                ? "خبرة ميدانية تجمع بين دقة التنفيذ، جودة التوريد، والالتزام ببناء بنية تحتية موثوقة تخدم المملكة."
                                : "Field expertise combining precise execution, reliable supply and a commitment to building infrastructure that serves the Kingdom."}
                        </p>
                        <div className="about-brand-signature">
                            <img src="/images/clients/logo.png" alt="" aria-hidden="true" />
                            <div>
                                <strong>{isArabic ? company.shortNameAr : company.shortNameEn}</strong>
                                <span>{isArabic ? company.sloganAr : company.sloganEn}</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-hero-facts" aria-label={isArabic ? "حقائق عن الشركة" : "Company facts"}>
                        <div>
                            <strong>{company.statistics.established}</strong>
                            <span>{isArabic ? "عام التأسيس" : "Established"}</span>
                        </div>
                        <div>
                            <strong>{company.statistics.experience}+</strong>
                            <span>{isArabic ? "عام خبرة" : "Years of Experience"}</span>
                        </div>
                        <div>
                            <strong>{company.statistics.divisions}</strong>
                            <span>{isArabic ? "قطاعان رئيسيان" : "Core Divisions"}</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-history">
                <div className="container">
                    <div className="history-grid">
                        <div className="history-content">
                            <span className="about-section-kicker">
                                {isArabic ? "قصتنا" : "Our Story"}
                            </span>
                            <h2>{isArabic ? "مسيرة تنمو بالثقة والإنجاز" : "A Journey Built on Trust and Delivery"}</h2>
                            <p>{isArabic ? company.aboutAr : company.aboutEn}</p>
                            <div className="history-stats">
                                <div className="h-stat">
                                    <strong>{company.statistics.established}</strong>
                                    <span>{isArabic ? "عام التأسيس" : "Founded"}</span>
                                </div>
                                <div className="h-stat">
                                    <strong>{company.statistics.expanded}</strong>
                                    <span>{isArabic ? "عام التوسع" : "Expansion"}</span>
                                </div>
                                <div className="h-stat">
                                    <strong>{company.statistics.partners}+</strong>
                                    <span>{isArabic ? "شركاء نجاح" : "Partners"}</span>
                                </div>
                                <div className="h-stat">
                                    <strong>{company.statistics.divisions}</strong>
                                    <span>{isArabic ? "قطاعات رئيسية" : "Divisions"}</span>
                                </div>
                            </div>
                        </div>
                        <div className="history-image">
                            <img
                                src="/images/projects/infra-telecom-v2.png"
                                alt={isArabic ? "تنفيذ أعمال البنية التحتية للاتصالات" : "Telecommunications infrastructure works"}
                                loading="lazy"
                            />
                            <div className="history-badge">
                                <FiCompass aria-hidden="true" />
                                <span>{isArabic ? "خبرة ميدانية" : "Field Expertise"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-timeline">
                <div className="container">
                    <div className="about-section-heading">
                        <span className="about-section-kicker">{isArabic ? "محطات رئيسية" : "Key Milestones"}</span>
                        <h2>{isArabic ? "مسيرة عالم الأوائل" : "The Alam Al-Awael Journey"}</h2>
                        <p>
                            {isArabic
                                ? "من الانطلاقة في المقاولات العامة إلى تنفيذ حلول متكاملة في البنية التحتية والاتصالات والتجارة."
                                : "From general contracting to integrated infrastructure, telecommunications and trading solutions."}
                        </p>
                    </div>
                    <div className="timeline">
                        {journey.map((item) => (
                            <article className="timeline-item" key={item.year}>
                                <div className="timeline-year">{item.year}</div>
                                <div className="timeline-content">
                                    <h3>{isArabic ? item.titleAr : item.titleEn}</h3>
                                    <p>{isArabic ? item.textAr : item.textEn}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="about-vm">
                <div className="container">
                    <div className="vm-grid">
                        <article className="vm-card vision-card">
                            <div className="vm-icon"><FiEye aria-hidden="true" /></div>
                            <span>{isArabic ? "وجهتنا" : "Our Direction"}</span>
                            <h3>{isArabic ? "رؤيتنا" : "Our Vision"}</h3>
                            <p>{isArabic ? company.visionAr : company.visionEn}</p>
                        </article>
                        <article className="vm-card mission-card">
                            <div className="vm-icon"><FiTarget aria-hidden="true" /></div>
                            <span>{isArabic ? "التزامنا" : "Our Commitment"}</span>
                            <h3>{isArabic ? "رسالتنا" : "Our Mission"}</h3>
                            <p>{isArabic ? company.missionAr : company.missionEn}</p>
                        </article>
                    </div>
                </div>
            </section>

            <section className="about-quality">
                <div className="container">
                    <div className="quality-grid">
                        <div className="quality-icon-box">
                            <FiShield aria-hidden="true" />
                        </div>
                        <div className="quality-content">
                            <span className="about-section-kicker">
                                {isArabic ? "معيار لا نتنازل عنه" : "A Standard We Never Compromise"}
                            </span>
                            <h2>{isArabic ? "سياسة الجودة والسلامة" : "Quality and Safety Policy"}</h2>
                            <p>{isArabic ? company.qualityPolicyAr : company.qualityPolicyEn}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about-values">
                <div className="container">
                    <div className="about-section-heading">
                        <span className="about-section-kicker">{isArabic ? "ما يقود أعمالنا" : "What Guides Our Work"}</span>
                        <h2>{isArabic ? "قيمنا" : "Our Values"}</h2>
                    </div>
                    <div className="values-grid">
                        {company.values.map((value, index) => {
                            const ValueIcon = valueIcons[index];
                            return (
                                <article className="value-card" key={value.en}>
                                    <div className="value-icon"><ValueIcon aria-hidden="true" /></div>
                                    <div className="value-number">{String(index + 1).padStart(2, "0")}</div>
                                    <h3>{isArabic ? value.ar : value.en}</h3>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="about-partners">
                <div className="container">
                    <div className="about-section-heading">
                        <span className="about-section-kicker">{isArabic ? "شراكات موثوقة" : "Trusted Partnerships"}</span>
                        <h2>{isArabic ? "شركاؤنا في النجاح" : "Our Success Partners"}</h2>
                        <p>
                            {isArabic
                                ? "نفخر بالعمل مع جهات وطنية رائدة في قطاعات الاتصالات والبنية التحتية."
                                : "We are proud to work with leading organizations across telecommunications and infrastructure."}
                        </p>
                    </div>
                    <div className="about-partner-logos">
                        {company.clients.map((client) => (
                            <div className="about-partner-logo" key={client.nameEn}>
                                <img
                                    src={client.image}
                                    alt={isArabic ? client.nameAr : client.nameEn}
                                    loading="lazy"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default About;
