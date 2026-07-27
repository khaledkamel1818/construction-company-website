import { FiCheckCircle, FiMapPin } from "react-icons/fi";

function ProjectCard({ project, featured = false }) {
    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const title = isArabic ? project.titleAr : project.titleEn;
    const category = isArabic ? project.categoryAr : project.categoryEn;
    const description = isArabic ? project.descriptionAr : project.descriptionEn;
    const location = isArabic ? project.locationAr : project.locationEn;

    return (
        <article className={`project-card${featured ? " project-card-featured" : ""}`}>
            <div className="project-image">
                <img
                    src={project.image}
                    alt={title}
                    loading={featured ? "eager" : "lazy"}
                />
                <div className="project-image-overlay">
                    <span className="project-category">{category}</span>
                    <span className="project-year">{project.year}</span>
                </div>
            </div>

            <div className="project-content">
                {featured && (
                    <span className="project-featured-label">
                        {isArabic ? "مشروع بارز" : "Featured Project"}
                    </span>
                )}
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="project-footer">
                    <div className="project-location">
                        <FiMapPin aria-hidden="true" />
                        <span>{location}</span>
                    </div>
                    <span className="project-status">
                        <FiCheckCircle aria-hidden="true" />
                        {isArabic ? "مشروع منفذ" : "Delivered"}
                    </span>
                </div>
            </div>
        </article>
    );
}

export default ProjectCard;
