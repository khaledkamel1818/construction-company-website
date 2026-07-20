import company from "../data/company";
import SectionTitle from "../components/SectionTitle";

function Contact() {
    const language = localStorage.getItem("language") || "ar";
    const direction = language === "ar" ? "rtl" : "ltr";

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get("name");
        const email = formData.get("email");
        const phone = formData.get("phone");
        const message = formData.get("message");
        const whatsappMsg = encodeURIComponent(
            `الاسم: ${name}\nالبريد: ${email}\nالجوال: ${phone}\nالرسالة: ${message}`
        );
        window.open(`https://wa.me/${company.whatsapp.replace(/[^0-9]/g, "")}?text=${whatsappMsg}`, "_blank");
    };

    return (
        <main className="contact-page" dir={direction}>

            <section className="page-header">
                <div className="container">
                    <SectionTitle
                        titleAr="تواصل معنا"
                        titleEn="Contact Us"
                        descriptionAr={language === "ar" ? "يسعدنا استقبال استفساراتكم وطلبات المشاريع." : "We are pleased to receive your inquiries and project requests."}
                        descriptionEn="We are pleased to receive your inquiries and project requests."
                    />
                </div>
            </section>

            <section className="contact-section">
                <div className="container contact-grid">
                    <div className="contact-info">
                        <h2>{language === "ar" ? "بيانات التواصل" : "Contact Information"}</h2>

                        <div className="contact-item">
                            <span className="contact-icon">📞</span>
                            <div>
                                <a href={`tel:${company.phone}`}>{company.phone}</a>
                                <small>{language === "ar" ? "الهاتف الرئيسي" : "Main Phone"}</small>
                            </div>
                        </div>

                        <div className="contact-item">
                            <span className="contact-icon">📞</span>
                            <div>
                                <a href={`tel:${company.phone2}`}>{company.phone2}</a>
                                <small>{language === "ar" ? "هاتف إضافي" : "Secondary Phone"}</small>
                            </div>
                        </div>

                        <div className="contact-item">
                            <span className="contact-icon">✉️</span>
                            <div>
                                <a href={`mailto:${company.email}`}>{company.email}</a>
                                <small>{language === "ar" ? "البريد الإلكتروني" : "Email"}</small>
                            </div>
                        </div>

                        <div className="contact-item">
                            <span className="contact-icon">📍</span>
                            <div>
                                <span>{language === "ar" ? company.addressAr : company.addressEn}</span>
                                <small>{language === "ar" ? "المكتب الرئيسي" : "Head Office"}</small>
                            </div>
                        </div>

                        <div className="contact-item">
                            <span className="contact-icon">📍</span>
                            <div>
                                <span>{language === "ar" ? company.branchAr : company.branchEn}</span>
                                <small>{language === "ar" ? "فرع" : "Branch"}</small>
                            </div>
                        </div>

                        <div className="contact-cta">
                            <a href={`https://wa.me/${company.whatsapp.replace(/[^0-9]/g, "")}`} className="btn-primary" target="_blank" rel="noopener noreferrer">
                                {language === "ar" ? "تواصل عبر واتساب" : "Contact via WhatsApp"}
                            </a>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h3>{language === "ar" ? "أرسل لنا رسالة" : "Send Us a Message"}</h3>
                        <input type="text" name="name" placeholder={language === "ar" ? "الاسم" : "Name"} required />
                        <input type="email" name="email" placeholder={language === "ar" ? "البريد الإلكتروني" : "Email"} required />
                        <input type="tel" name="phone" placeholder={language === "ar" ? "رقم الجوال" : "Phone"} required />
                        <textarea name="message" rows="5" placeholder={language === "ar" ? "تفاصيل الطلب" : "Your Message"} required></textarea>
                        <button type="submit" className="btn-primary">
                            {language === "ar" ? "إرسال عبر واتساب" : "Send via WhatsApp"}
                        </button>
                    </form>
                </div>
            </section>

        </main>
    );
}

export default Contact;