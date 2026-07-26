import { Link } from "react-router-dom";

const sections = [
    {
        id: "printers", icon: "🖨️",
        titleAr: "الطابعات", titleEn: "Printers",
        products: [
            { name: "HP LaserJet Pro M404dn", image: "https://placehold.co/400x300/0B2A4A/white?text=HP+Printer", badge: "الأكثر مبيعاً", specs: ["سرعة: 38 صفحة/دقيقة", "دقة: 1200×1200 dpi", "اتصال USB وشبكة", "طباعة مزدوجة"], specsEn: ["Speed: 38 ppm", "Resolution: 1200×1200", "USB & Network", "Auto Duplex"] },
            { name: "Canon imageCLASS LBP226dw", image: "https://placehold.co/400x300/1a3d66/white?text=Canon+Printer", badge: "جديد", specs: ["سرعة: 28 صفحة/دقيقة", "وايرلس WiFi", "طباعة من الجوال", "شاشة LCD"], specsEn: ["Speed: 28 ppm", "Wireless WiFi", "Mobile Print", "LCD Display"] },
            { name: "Epson EcoTank L3250", image: "https://placehold.co/400x300/0F6E3E/white?text=Epson+Printer", badge: "اقتصادي", specs: ["نظام خزانات حبر", "طباعة 4,500 صفحة", "سكانر وكوبر", "وايرلس مدمج"], specsEn: ["Ink Tank", "4,500 pages", "Scanner/Copier", "Built-in WiFi"] }
        ]
    },
    {
        id: "copiers", icon: "📠",
        titleAr: "آلات التصوير", titleEn: "Photocopiers",
        products: [
            { name: "Xerox WorkCentre 6515", image: "https://placehold.co/400x300/E08A1E/white?text=Xerox+Copier", badge: "احترافي", specs: ["طباعة ملونة", "سرعة: 30 صفحة/دقيقة", "فيدر تلقائي", "شبكة سلكية/لاسلكية"], specsEn: ["Color Print", "30 ppm", "Auto Feeder", "Wired/Wireless"] },
            { name: "Canon imageRUNNER 2525i", image: "https://placehold.co/400x300/0B2A4A/white?text=Canon+Copier", badge: "مكتبي", specs: ["تصوير وطباعة", "سرعة: 25 صفحة/دقيقة", "سكانر عالي الدقة", "درجين للورق"], specsEn: ["Copy & Print", "25 ppm", "High Res Scan", "Dual Trays"] },
            { name: "Brother MFC-L8900CDW", image: "https://placehold.co/400x300/1a3d66/white?text=Brother+MFC", badge: "متعدد المهام", specs: ["طباعة-تصوير-فاكس", "سرعة: 33 صفحة/دقيقة", "اتصال شبكي", "درج 300 ورقة"], specsEn: ["Print-Copy-Fax", "33 ppm", "Network", "300-sheet"] }
        ]
    },
    {
        id: "inks", icon: "🧴",
        titleAr: "الأحبار والتونرات", titleEn: "Inks & Toners",
        products: [
            { name: "HP 305A Original Toner", image: "https://placehold.co/400x300/E08A1E/white?text=HP+Toner", badge: "أصلي 100%", specs: ["متوافق HP M404/M405", "إنتاجية 3,000 صفحة", "لون أسود", "ضمان الجودة"], specsEn: ["For HP M404/M405", "3,000 pages", "Black", "Guaranteed"] },
            { name: "Canon Cartridge 054H", image: "https://placehold.co/400x300/0F6E3E/white?text=Canon+Cartridge", badge: "عالية السعة", specs: ["متوافق Canon LBP226", "إنتاجية 5,100 صفحة", "لون أسود", "خرطوشة أصلية"], specsEn: ["For Canon LBP226", "5,100 pages", "Black", "Original"] },
            { name: "Epson EcoTank Ink", image: "https://placehold.co/400x300/0B2A4A/white?text=Epson+Ink", badge: "اقتصادي", specs: ["عبوة 70 مل", "إنتاجية 4,500 صفحة", "لون أسود", "متوافق EcoTank"], specsEn: ["70ml Bottle", "4,500 pages", "Black", "For EcoTank"] }
        ]
    }
];

function Commercial() {
    const lang = localStorage.getItem("language") || "ar";
    const dir = lang === "ar" ? "rtl" : "ltr";
    const t = (ar, en) => lang === "ar" ? ar : en;

    return (
        <main className="commercial-page" dir={dir}>
            <section className="comm-header">
                <div className="container">
                    <span className="comm-icon-large">💼</span>
                    <h1 className="comm-heading">{t("القطاع التجاري", "Commercial Sector")}</h1>
                    <p className="comm-subheading">{t("أجهزة ومستلزمات المكاتب - طابعات، آلات تصوير، أحبار أصلية", "Office supplies - Printers, copiers, original inks")}</p>
                </div>
            </section>

            {sections.map((sec) => (
                <section key={sec.id} className="comm-section">
                    <div className="container">
                        <div className="comm-section-head">
                            <span className="comm-section-icon">{sec.icon}</span>
                            <h2 className="comm-section-title">{t(sec.titleAr, sec.titleEn)}</h2>
                        </div>
                        <div className="comm-products">
                            {sec.products.map((p, i) => (
                                <div key={i} className="comm-product">
                                    <div className="comm-product-img">
                                        <img src={p.image} alt={p.name} loading="lazy" />
                                        <span className="comm-badge">{t(p.badge, p.badge === "الأكثر مبيعاً" ? "Best Seller" : p.badge === "جديد" ? "New" : p.badge === "اقتصادي" ? "Economical" : p.badge === "احترافي" ? "Professional" : p.badge === "مكتبي" ? "Office" : p.badge === "متعدد المهام" ? "Multi-Task" : p.badge === "أصلي 100%" ? "100% Original" : p.badge === "عالية السعة" ? "High Yield" : p.badge)}</span>
                                    </div>
                                    <div className="comm-product-info">
                                        <h3 className="comm-product-name">{p.name}</h3>
                                        <ul className="comm-specs">
                                            {(lang === "ar" ? p.specs : p.specsEn).map((s, j) => (
                                                <li key={j}><span className="spec-dot"></span>{s}</li>
                                            ))}
                                        </ul>
                                        <Link to="/contact" className="comm-order-btn">
                                            {t("اطلب الخدمة", "Request Service")}
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            <section className="comm-brands">
                <div className="container">
                    <h2 className="comm-brands-title">{t("الماركات المعتمدة", "Authorized Brands")}</h2>
                    <div className="comm-brands-grid">
                        {["HP", "Canon", "Epson", "Brother", "Xerox", "Samsung"].map((b, i) => (
                            <div key={i} className="comm-brand-item">{b}</div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="comm-banner">
                <div className="container">
                    <h2 className="comm-banner-title">{t("كل ما تحتاجه لمكتبك في مكان واحد", "Everything for your office in one place")}</h2>
                    <Link to="/contact" className="comm-banner-btn">{t("اطلب عرض سعر", "Get a Quote")}</Link>
                </div>
            </section>
        </main>
    );
}

export default Commercial;