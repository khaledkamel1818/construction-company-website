import { useState } from "react";

function LanguageSwitcher() {
    const savedLanguage = localStorage.getItem("language") || "ar";
    const [language, setLanguage] = useState(savedLanguage);

    const changeLanguage = () => {
        const newLanguage = language === "ar" ? "en" : "ar";
        localStorage.setItem("language", newLanguage);
        document.documentElement.dir = newLanguage === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = newLanguage;
        window.location.reload();
    };

    return (
        <button className="language-switcher" onClick={changeLanguage}>
            <span className="lang-icon">{language === "ar" ? "EN" : "AR"}</span>
            <span className="lang-text">{language === "ar" ? "English" : "العربية"}</span>
        </button>
    );
}

export default LanguageSwitcher;