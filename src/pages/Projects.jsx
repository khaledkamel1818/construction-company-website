import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    FiArrowLeft,
    FiArrowRight,
    FiCheckCircle,
    FiLayers,
    FiRadio,
    FiShield,
    FiTool
} from "react-icons/fi";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";

function Projects() {
    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const direction = isArabic ? "rtl" : "ltr";
    const ArrowIcon = isArabic ? FiArrowLeft : FiArrowRight;
    const [activeCategory, setActiveCategory] = useState("all");

    const categories = useMemo(() => {
        const unique = new Map();
        projects.forEach((project) => {
            if (!unique.has(project.categoryEn)) {
                unique.set(project.categoryEn, {
                    key: project.categoryEn,
                    ar: project.categoryAr,
                    en: project.categoryEn
                });
            }
        });
        return [
            { key: "all", ar: "جميع المشاريع", en: "All Projects" },
            ...unique.values()
        ];
    }, []);

    const filteredProjects = activeCategory === "all"
        ? projects
        : projects.filter((project) => project.categoryEn === activeCategory);

    const years = projects.map((project) => Number(project.year));
    const yearRange = `${Math.min(...years)} - ${Math.max(...years)}`;

    return (
        <main className="projects-page" dir={direction}>
            <SEO
                title={language === "ar" ? "مشاريعنا - اتصالات وبنية تحتية" : "Our Projects - Telecom and Infrastructure"}
                description={language === "ar" ? "مشاريع شركة عالم الأوائل للتجارة والمقاولات المنفذة في قطاعات الاتصالات والبنية التحتية وأعمال الحفر وتمديد الشبكات داخل المملكة العربية السعودية." : "Alam Al-Awael projects in telecom, infrastructure, excavation and network installation across Saudi Arabia."}
                canonicalUrl="https://www.alam-alaweal.com.sa/projects"
            />
            <section className="projects-hero">
                <img
                    className="projects-hero-image"
                    src="/images/projects/hero-earthworks.png"
                    alt=""
                    aria-hidden="true"
                />
                <div className="projects-hero-overlay" aria-hidden="true" />
                <div className="container projects-hero-inner">
                    <div className="projects-hero-copy">
                        <span className="projects-hero-eyebrow">
                            {isArabic ? "خبرة تتحول إلى إنجاز" : "Experience Transformed into Delivery"}
                        </span>
                        <h1>
                            {isArabic
                                ? "مشاريع تعكس خبرتنا في الميدان"
                                : "Projects That Reflect Our Field Expertise"}
                        </h1>
                        <p>
                            {isArabic
                                ? "أعمال في الاتصالات والبنية التحتية والمشاريع السكنية والصيانة، ننفذها بجودة واضحة والتزام بمتطلبات كل موقع."
                                : "Work across telecommunications, infrastructure, residential projects and maintenance, delivered with quality and close attention to every site."}
                        </p>
                        <div className="projects-hero-actions">
                            <a href="#projects-gallery" className="projects-primary-action">
                                {isArabic ? "استعرض المشاريع" : "Explore Projects"}
                                <ArrowIcon aria-hidden="true" />
                            </a>
                            <Link to="/contact" className="projects-secondary-action">
                                {isArabic ? "ناقش مشروعك" : "Discuss Your Project"}
                            </Link>
                        </div>
                    </div>

                    <div className="projects-hero-facts">
                        <div>
                            <strong>{projects.length}</strong>
                            <span>{isArabic ? "مشاريع في المعرض" : "Projects Showcased"}</span>
                        </div>
                        <div>
                            <strong>{categories.length - 1}</strong>
                            <span>{isArabic ? "مجالات تنفيذ" : "Delivery Areas"}</span>
                        </div>
                        <div>
                            <strong>{yearRange}</strong>
                            <span>{isArabic ? "سنوات المشاريع" : "Project Years"}</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="projects-showcase" id="projects-gallery">
                <div className="container">
                    <div className="projects-showcase-heading">
                        <div>
                            <span className="projects-kicker">
                                {isArabic ? "سجل الأعمال" : "Project Portfolio"}
                            </span>
                            <h2>{isArabic ? "مشاريع مختارة من أعمالنا" : "Selected Projects from Our Work"}</h2>
                        </div>
                        <p>
                            {isArabic
                                ? "تصفّح المشاريع حسب مجال التنفيذ، واطّلع على نطاق العمل والموقع وسنة الإنجاز."
                                : "Browse projects by delivery area and review their scope, location and completion year."}
                        </p>
                    </div>

                    <div
                        className="projects-filter"
                        role="group"
                        aria-label={isArabic ? "تصفية المشاريع حسب المجال" : "Filter projects by category"}
                    >
                        {categories.map((category) => (
                            <button
                                type="button"
                                key={category.key}
                                className={activeCategory === category.key ? "active" : ""}
                                aria-pressed={activeCategory === category.key}
                                onClick={() => setActiveCategory(category.key)}
                            >
                                {isArabic ? category.ar : category.en}
                            </button>
                        ))}
                    </div>

                    <div className="projects-results-meta" aria-live="polite">
                        <span>
                            {isArabic
                                ? `${filteredProjects.length} مشاريع معروضة`
                                : `${filteredProjects.length} projects shown`}
                        </span>
                    </div>

                    {filteredProjects.length > 0 && (
                        <>
                            <ProjectCard project={filteredProjects[0]} featured />
                            {filteredProjects.length > 1 && (
                                <div className="projects-grid projects-showcase-grid">
                                    {filteredProjects.slice(1).map((project) => (
                                        <ProjectCard key={project.id} project={project} />
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

            <section className="projects-expertise">
                <div className="container">
                    <div className="projects-expertise-heading">
                        <span>{isArabic ? "نطاق التنفيذ" : "Delivery Scope"}</span>
                        <h2>{isArabic ? "خبرات مترابطة تخدم المشروع" : "Connected Expertise Serving Every Project"}</h2>
                    </div>
                    <div className="projects-expertise-grid">
                        <div>
                            <FiRadio aria-hidden="true" />
                            <h3>{isArabic ? "الاتصالات والألياف" : "Telecommunications and Fiber"}</h3>
                            <p>{isArabic ? "شبكات اتصالات وبنية رقمية وأعمال ألياف بصرية." : "Telecom networks, digital infrastructure and fiber-optic works."}</p>
                        </div>
                        <div>
                            <FiLayers aria-hidden="true" />
                            <h3>{isArabic ? "البنية التحتية" : "Infrastructure"}</h3>
                            <p>{isArabic ? "أعمال الحفر والخدمات الأرضية وشبكات المرافق." : "Excavation, underground services and utility networks."}</p>
                        </div>
                        <div>
                            <FiTool aria-hidden="true" />
                            <h3>{isArabic ? "الصيانة والدعم" : "Maintenance and Support"}</h3>
                            <p>{isArabic ? "صيانة مرافق وأعمال كهربائية وميكانيكية وعامة." : "Facility, electrical, mechanical and general maintenance."}</p>
                        </div>
                    </div>
                    <div className="projects-quality-line">
                        <FiShield aria-hidden="true" />
                        <span>
                            {isArabic
                                ? "الجودة والسلامة والالتزام أساس التنفيذ في كل مشروع."
                                : "Quality, safety and commitment guide the delivery of every project."}
                        </span>
                        <FiCheckCircle aria-hidden="true" />
                    </div>
                </div>
            </section>

            <section className="projects-cta">
                <div className="container projects-cta-inner">
                    <div>
                        <span>{isArabic ? "نحوّل المتطلبات إلى خطة تنفيذ" : "Turning Requirements into a Delivery Plan"}</span>
                        <h2>{isArabic ? "لديك مشروع يحتاج شريكًا موثوقًا؟" : "Have a Project That Needs a Trusted Partner?"}</h2>
                    </div>
                    <Link to="/contact" className="projects-cta-link">
                        {isArabic ? "تواصل معنا" : "Contact Us"}
                        <ArrowIcon aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default Projects;
