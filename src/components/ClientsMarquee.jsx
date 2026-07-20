import "../assets/styles/clients-marquee.css";


function ClientsMarquee() {
    const language = localStorage.getItem("language") || "ar";

    const clients = [
        "/images/clients/Picture4.png",
        "/images/clients/Picture5.png",
        "/images/clients/Picture6.png",
        "/images/clients/Picture7.png",
        "/images/clients/Picture8.png",
        "/images/clients/Picture9.png",
        "/images/clients/Picture10.png",
        "/images/clients/Picture11.png",
        "/images/clients/Picture12.png",
    ];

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
                                    src={client}
                                    alt={language === "ar" ? "عميل" : "Client"}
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