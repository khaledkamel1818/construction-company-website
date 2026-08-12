import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const styles = {
    wrapper: {
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "48px 24px",
    },
    code: {
        display: "block",
        fontSize: "84px",
        fontWeight: 800,
        lineHeight: 1,
        color: "#122a3e",
        opacity: 0.18,
    },
    title: {
        fontSize: "28px",
        fontWeight: 800,
        color: "#122a3e",
        margin: "16px 0 12px",
    },
    text: {
        fontSize: "16px",
        color: "#5b6b7a",
        margin: "0 0 28px",
        maxWidth: "480px",
    },
};

function NotFound() {
    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const direction = isArabic ? "rtl" : "ltr";

    return (
        <main className="notfound-page" dir={direction} style={styles.wrapper}>
            <SEO
                title={isArabic ? "الصفحة غير موجودة (404)" : "Page Not Found (404)"}
                description={
                    isArabic
                        ? "الصفحة التي تبحث عنها غير موجودة أو تم نقلها."
                        : "The page you are looking for does not exist or has been moved."
                }
                canonicalUrl="https://www.alam-alaweal.com.sa/404"
                noindex
            />
            <div className="container">
                <span style={styles.code} aria-hidden="true">404</span>
                <h1 style={styles.title}>
                    {isArabic ? "الصفحة غير موجودة" : "Page Not Found"}
                </h1>
                <p style={{ ...styles.text, marginLeft: "auto", marginRight: "auto" }}>
                    {isArabic
                        ? "عذرًا، الصفحة التي تبحث عنها غير موجودة أو تم نقلها إلى عنوان آخر."
                        : "Sorry, the page you are looking for does not exist or has been moved."}
                </p>
                <Link to="/" className="btn-primary">
                    {isArabic ? "العودة إلى الرئيسية" : "Back to Home"}
                </Link>
            </div>
        </main>
    );
}

export default NotFound;
