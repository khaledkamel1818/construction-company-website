import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";

const revealSelectors = [
    ".card",
    ".project-box",
    ".number-box",
    ".service-card",
    ".project-card",
    ".partner-card",
    ".vm-card",
    ".trade-catalog-card",
    ".trade-service-card",
    ".catalog-card",
    ".rental-card",
    ".maintenance-grid article",
    ".trade-process-steps > div",
    ".rental-terms li",
    ".trade-section-heading",
    ".catalog-heading",
].join(",");

function SiteInteractions() {
    const location = useLocation();
    const frameRequested = useRef(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const language = localStorage.getItem("language") || "ar";

    useEffect(() => {
        const updateScrollState = () => {
            const scrollTop = window.scrollY;
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;

            setScrollProgress(scrollableHeight > 0 ? Math.min(scrollTop / scrollableHeight, 1) : 0);
            setShowBackToTop(scrollTop > 650);
            frameRequested.current = false;
        };

        const handleScroll = () => {
            if (!frameRequested.current) {
                frameRequested.current = true;
                window.requestAnimationFrame(updateScrollState);
            }
        };

        updateScrollState();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    useEffect(() => {
        if (location.hash) {
            window.requestAnimationFrame(() => {
                document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth" });
            });
        } else {
            window.scrollTo({ top: 0, behavior: "auto" });
        }

        let observer;
        const animationFrame = window.requestAnimationFrame(() => {
            const targets = [...new Set(document.querySelectorAll(revealSelectors))];
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            targets.forEach((target, index) => {
                target.classList.add("site-reveal");
                target.style.setProperty("--reveal-order", String(index % 4));
            });

            if (reduceMotion || !("IntersectionObserver" in window)) {
                targets.forEach((target) => target.classList.add("is-visible"));
                return;
            }

            observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.08,
                rootMargin: "0px 0px -38px",
            });

            targets.forEach((target) => {
                if (target.getBoundingClientRect().top < window.innerHeight * 0.94) {
                    target.classList.add("is-visible");
                } else {
                    observer.observe(target);
                }
            });
        });

        return () => {
            window.cancelAnimationFrame(animationFrame);
            observer?.disconnect();
        };
    }, [location.pathname, location.search, location.hash]);

    return (
        <>
            <div
                className="site-scroll-progress"
                style={{ transform: `scaleX(${scrollProgress})` }}
                aria-hidden="true"
            />
            <button
                type="button"
                className={`back-to-top ${showBackToTop ? "visible" : ""}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label={language === "ar" ? "العودة إلى أعلى الصفحة" : "Back to top"}
                title={language === "ar" ? "العودة للأعلى" : "Back to top"}
            >
                <FiArrowUp aria-hidden="true" />
            </button>
        </>
    );
}

export default SiteInteractions;
