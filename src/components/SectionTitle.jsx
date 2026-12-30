function SectionTitle({
    titleAr,

    titleEn,

    descriptionAr,

    descriptionEn,
}) {
    const language = localStorage.getItem("language") || "ar";

    return (
        <div className="section-title-wrapper">
            <h2 className="section-title">{language === "ar" ? titleAr : titleEn}</h2>

            {descriptionAr && descriptionEn && (
                <p className="section-description">{language === "ar" ? descriptionAr : descriptionEn}</p>
            )}
        </div>
    );
}

export default SectionTitle;
