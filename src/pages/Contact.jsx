import {
    FiBriefcase,
    FiCheckCircle,
    FiMail,
    FiMapPin,
    FiMessageCircle,
    FiPhone,
    FiSend
} from "react-icons/fi";
import company from "../data/company";
import SEO from "../components/SEO";

function Contact() {
    const language = localStorage.getItem("language") || "ar";
    const isArabic = language === "ar";
    const direction = isArabic ? "rtl" : "ltr";
    const whatsappNumber = company.whatsapp.replace(/[^0-9]/g, "");
    const phoneHref = (phone) => `tel:${phone.replace(/\s+/g, "")}`;

    const handleSubmit = (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const requestType = form.elements.requestType.options[form.elements.requestType.selectedIndex].text;

        const fields = isArabic
            ? [
                `الاسم: ${formData.get("name")}`,
                `المنشأة: ${formData.get("organization") || "غير محدد"}`,
                `البريد: ${formData.get("email")}`,
                `الجوال: ${formData.get("phone")}`,
                `نوع الطلب: ${requestType}`,
                `تفاصيل الطلب: ${formData.get("message")}`
            ]
            : [
                `Name: ${formData.get("name")}`,
                `Organization: ${formData.get("organization") || "Not specified"}`,
                `Email: ${formData.get("email")}`,
                `Phone: ${formData.get("phone")}`,
                `Request type: ${requestType}`,
                `Request details: ${formData.get("message")}`
            ];

        const whatsappMessage = encodeURIComponent(fields.join("\n"));
        window.open(
            `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    return (
        <main className="contact-page" dir={direction}>
            <SEO
                title={language === "ar" ? "اتصل بنا - الرياض، السعودية" : "Contact Us - Riyadh, Saudi Arabia"}
                description={language === "ar" ? "تواصل مع شركة عالم الأوائل للتجارة والمقاولات: هاتف وواتساب 0559672075، بريد info@alam-alaweal.com.sa، مقرنا في الرياض بالمملكة العربية السعودية. لطلبات المشاريع والتوريد وتأجير المعدات." : "Contact Alam Al-Awael Trading and Contracting: phone and WhatsApp 0559672075, email info@alam-alaweal.com.sa, based in Riyadh, Saudi Arabia. For project, supply and equipment rental requests."}
                canonicalUrl="https://www.alam-alaweal.com.sa/contact"
            />
            <section className="contact-hero">
                <img
                    className="contact-hero-image"
                    src="/images/projects/hero-telecom.png"
                    alt=""
                    aria-hidden="true"
                />
                <div className="contact-hero-overlay" aria-hidden="true" />
                <div className="container contact-hero-inner">
                    <div className="contact-hero-copy">
                        <span className="contact-hero-eyebrow">
                            {isArabic ? "نحن قريبون من احتياجك" : "Close to Your Business Needs"}
                        </span>
                        <h1>
                            {isArabic
                                ? "تواصل معنا لنبدأ الخطوة التالية"
                                : "Contact Us to Start the Next Step"}
                        </h1>
                        <p>
                            {isArabic
                                ? "نستقبل استفسارات المشاريع وطلبات التوريد والتأجير، ونوجّه طلبك إلى القسم المناسب."
                                : "We welcome project inquiries, supply requests and equipment rental needs, and direct each request to the right team."}
                        </p>
                    </div>

                    <div className="contact-hero-channels">
                        <a href={phoneHref(company.phone)}>
                            <FiPhone aria-hidden="true" />
                            <span>
                                <small>{isArabic ? "اتصل بنا" : "Call Us"}</small>
                                <strong className="contact-ltr">{company.phone}</strong>
                            </span>
                        </a>
                        <a href={`mailto:${company.email}`}>
                            <FiMail aria-hidden="true" />
                            <span>
                                <small>{isArabic ? "البريد الإلكتروني" : "Email"}</small>
                                <strong className="contact-ltr">{company.email}</strong>
                            </span>
                        </a>
                        <div>
                            <FiMapPin aria-hidden="true" />
                            <span>
                                <small>{isArabic ? "المقر الرئيسي" : "Head Office"}</small>
                                <strong>{isArabic ? company.addressAr : company.addressEn}</strong>
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="contact-workspace-section">
                <div className="container">
                    <div className="contact-section-heading">
                        <div>
                            <span>{isArabic ? "أرسل طلبك" : "Send Your Request"}</span>
                            <h2>{isArabic ? "أخبرنا كيف يمكننا مساعدتك" : "Tell Us How We Can Help"}</h2>
                        </div>
                        <p>
                            {isArabic
                                ? "شاركنا المعلومات الأساسية عن احتياجك، ليصل طلبك واضحًا إلى فريق العمل."
                                : "Share the key details of your requirement so your request reaches our team clearly."}
                        </p>
                    </div>

                    <div className="contact-workspace">
                        <form className="contact-request-form" onSubmit={handleSubmit}>
                            <div className="contact-form-intro">
                                <span>{isArabic ? "نموذج التواصل" : "Contact Form"}</span>
                                <h3>{isArabic ? "تفاصيل الطلب" : "Request Details"}</h3>
                            </div>

                            <div className="contact-fields-grid">
                                <label>
                                    <span>{isArabic ? "الاسم الكامل" : "Full Name"} *</span>
                                    <input
                                        type="text"
                                        name="name"
                                        autoComplete="name"
                                        placeholder={isArabic ? "اكتب اسمك" : "Enter your name"}
                                        required
                                    />
                                </label>

                                <label>
                                    <span>{isArabic ? "اسم المنشأة" : "Organization"}</span>
                                    <input
                                        type="text"
                                        name="organization"
                                        autoComplete="organization"
                                        placeholder={isArabic ? "اختياري" : "Optional"}
                                    />
                                </label>

                                <label>
                                    <span>{isArabic ? "البريد الإلكتروني" : "Email Address"} *</span>
                                    <input
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        placeholder="name@example.com"
                                        required
                                    />
                                </label>

                                <label>
                                    <span>{isArabic ? "رقم الجوال" : "Phone Number"} *</span>
                                    <input
                                        className="contact-ltr"
                                        type="tel"
                                        name="phone"
                                        autoComplete="tel"
                                        placeholder="+966"
                                        required
                                    />
                                </label>

                                <label className="contact-field-wide">
                                    <span>{isArabic ? "نوع الطلب" : "Request Type"} *</span>
                                    <select name="requestType" defaultValue="" required>
                                        <option value="" disabled>
                                            {isArabic ? "اختر نوع الطلب" : "Select request type"}
                                        </option>
                                        <option value="contracting">
                                            {isArabic ? "المقاولات والبنية التحتية" : "Contracting and Infrastructure"}
                                        </option>
                                        <option value="commercial">
                                            {isArabic ? "التجارة والمبيعات" : "Trade and Sales"}
                                        </option>
                                        <option value="rental">
                                            {isArabic ? "تأجير المعدات" : "Equipment Rental"}
                                        </option>
                                        <option value="general">
                                            {isArabic ? "استفسار عام" : "General Inquiry"}
                                        </option>
                                    </select>
                                </label>

                                <label className="contact-field-wide">
                                    <span>{isArabic ? "تفاصيل الطلب" : "Request Details"} *</span>
                                    <textarea
                                        name="message"
                                        rows="6"
                                        placeholder={isArabic ? "اكتب نطاق العمل أو المنتجات المطلوبة" : "Describe the scope or products required"}
                                        required
                                    />
                                </label>
                            </div>

                            <button type="submit" className="contact-submit">
                                <FiSend aria-hidden="true" />
                                {isArabic ? "إرسال الطلب عبر واتساب" : "Send Request via WhatsApp"}
                            </button>
                        </form>

                        <aside className="contact-direct-panel">
                            <span className="contact-panel-kicker">
                                {isArabic ? "تواصل مباشر" : "Direct Contact"}
                            </span>
                            <h2>{isArabic ? "قنوات التواصل" : "Contact Channels"}</h2>
                            <p>
                                {isArabic
                                    ? "اختر القناة الأنسب للتواصل مع فريق عالم الأوائل."
                                    : "Choose the most convenient way to reach the Alam Al-Awael team."}
                            </p>

                            <div className="contact-methods">
                                <a href={phoneHref(company.phone)}>
                                    <FiPhone aria-hidden="true" />
                                    <span>
                                        <small>{isArabic ? "الهاتف الرئيسي" : "Main Phone"}</small>
                                        <strong className="contact-ltr">{company.phone}</strong>
                                    </span>
                                </a>
                                <a href={phoneHref(company.phone2)}>
                                    <FiPhone aria-hidden="true" />
                                    <span>
                                        <small>{isArabic ? "هاتف إضافي" : "Secondary Phone"}</small>
                                        <strong className="contact-ltr">{company.phone2}</strong>
                                    </span>
                                </a>
                                <a href={`mailto:${company.email}`}>
                                    <FiMail aria-hidden="true" />
                                    <span>
                                        <small>{isArabic ? "البريد الإلكتروني" : "Email"}</small>
                                        <strong className="contact-ltr">{company.email}</strong>
                                    </span>
                                </a>
                            </div>

                            <a
                                href={`https://wa.me/${whatsappNumber}`}
                                className="contact-whatsapp"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FiMessageCircle aria-hidden="true" />
                                {isArabic ? "بدء محادثة واتساب" : "Start a WhatsApp Conversation"}
                            </a>

                            <div className="contact-panel-note">
                                <FiCheckCircle aria-hidden="true" />
                                <span>
                                    {isArabic
                                        ? "طلبات المقاولات والتوريد والتأجير مرحب بها."
                                        : "Contracting, supply and rental requests are welcome."}
                                </span>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="contact-locations-section">
                <div className="container contact-locations-layout">
                    <div className="contact-locations-heading">
                        <span>{isArabic ? "مواقعنا" : "Our Locations"}</span>
                        <h2>{isArabic ? "مقرات تخدم أعمالنا" : "Locations Supporting Our Operations"}</h2>
                    </div>
                    <div className="contact-location-list">
                        <article>
                            <FiMapPin aria-hidden="true" />
                            <div>
                                <span>{isArabic ? "المكتب الرئيسي" : "Head Office"}</span>
                                <h3>{isArabic ? company.addressAr : company.addressEn}</h3>
                            </div>
                        </article>
                        <article>
                            <FiBriefcase aria-hidden="true" />
                            <div>
                                <span>{isArabic ? "الفرع" : "Branch"}</span>
                                <h3>{isArabic ? company.branchAr : company.branchEn}</h3>
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Contact;
