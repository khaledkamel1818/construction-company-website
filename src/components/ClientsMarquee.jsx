import "../assets/styles/clients-marquee.css";
import company from "../data/company";


function ClientsMarquee() {
    const language = localStorage.getItem("language") || "ar";
    const clients = company.clients;

    return (
        <section className="clients-section">
            <div className="section-container">
                <h2>
                    {language === "ar" ? "شركاء النجاح" : "Success Partners"}
                </h2>

                <div className="clients-marquee">
                    <div className="clients-track">
                        {[...clients, ...clients].map((client, index) => (
                            <div className="client-logo" key={index}>
                                <img
                                    src={client.image}
                                    alt={language === "ar" ? client.nameAr : client.nameEn}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}


export default ClientsMarquee;