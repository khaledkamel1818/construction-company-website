function ProjectCard({ project }) {
    const language = localStorage.getItem("language") || "ar";
    const title = language === "ar" ? project.titleAr : project.titleEn;
    const category = language === "ar" ? project.categoryAr : project.categoryEn;
    const description = language === "ar" ? project.descriptionAr : project.descriptionEn;
    const location = language === "ar" ? project.locationAr : project.locationEn;

    return (
        <article className="project-card">
            <div className="project-image">
                <img src={project.image} alt={title} loading="lazy" />
                <div className="project-image-overlay">
                    <span className="project-category">{category}</span>
                    <span className="project-year">{project.year}</span>
                </div>
            </div>

            <div className="project-content">
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="project-footer">
                    <div className="project-location">
                        <span className="project-location-marker" aria-hidden="true"></span>
                        <span>{location}</span>
                    </div>
                    <span className="project-status">
                        {language === "ar" ? "مشروع منفذ" : "Delivered"}
                    </span>
                </div>
            </div>
        </article>
    );
}

export default ProjectCard;
