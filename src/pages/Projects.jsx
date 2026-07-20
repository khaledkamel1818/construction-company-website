import projects from "../data/projects";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";

function Projects() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    return (
        <main className="projects-page" dir={direction}>

            <section className="page-header">
                <div className="container">
                    <SectionTitle
                        titleAr="مشاريعنا"
                        titleEn="Our Projects"
                        descriptionAr={language === "ar" ? "مجموعة من المشاريع التي نفذتها الشركة في مختلف القطاعات." : "A collection of projects delivered by our company across different sectors."}
                        descriptionEn="A collection of projects delivered by our company across different sectors."
                    />
                </div>
            </section>

            <section className="projects-list">
                <div className="container projects-grid">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </section>

        </main>
    );
}

export default Projects;