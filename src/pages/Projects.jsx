import projects from "../data/projects";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";

function Projects() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    return (
        <main className="projects-page" dir={direction}>

            <section className="projects-hero">
                <div className="container">
                    <SectionTitle
                        titleAr="مشاريعنا"
                        titleEn="Our Projects"
                        descriptionAr={language === "ar" ? "مجموعة من المشاريع التي نفذتها الشركة في مختلف القطاعات." : "A collection of projects delivered by our company across different sectors."}
                        descriptionEn="A collection of projects delivered by our company across different sectors."
                    />
                    <div className="projects-hero-stat">
                        <strong>{projects.length}+</strong>
                        <span>{language === "ar" ? "مشاريع منفذة" : "Delivered projects"}</span>
                    </div>
                </div>
            </section>

            <section className="projects-showcase">
                <div className="container">
                    <div className="projects-showcase-heading">
                        <div>
                            <span className="projects-kicker">
                                {language === "ar" ? "أعمال مختارة" : "Selected work"}
                            </span>
                            <h2>{language === "ar" ? "مشاريع نفخر بإنجازها" : "Projects we are proud to deliver"}</h2>
                        </div>
                        <p>
                            {language === "ar"
                                ? "ننفذ مشاريع تجمع بين جودة التنفيذ ودقة الالتزام باحتياجات الموقع."
                                : "We deliver projects with quality execution and close attention to on-site needs."
                            }
                        </p>
                    </div>

                    <div className="projects-grid projects-showcase-grid">
                        {projects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>
            </section>

        </main>
    );
}

export default Projects;
