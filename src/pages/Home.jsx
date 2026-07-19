/******************************************************************************
 *
 * اسم الملف:
 * Home.jsx
 *
 * =============================================================================
 * وظيفة الملف:
 * =============================================================================
 *
 * الصفحة الرئيسية لموقع شركة المقاولات.
 *
 * تحتوي على:
 *
 * 1- Header
 * 2- Hero Section
 * 3- نبذة عن الشركة
 * 4- الخدمات
 * 5- الإحصائيات
 * 6- المشاريع
 * 7- التواصل
 * 8- Footer
 *
 *****************************************************************************/


/*
    استيراد مكونات الموقع
*/

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import ClientsMarquee from "../components/ClientsMarquee";




function Home(){
    
    return (


        <div className="home-page">



            {/*
                ============================
                الهيدر الرئيسي
                ============================
            */}

            <Navbar />







            {/*
                ============================
                القسم الرئيسي Hero
                ============================

                أول قسم يظهر للزائر

                يمكن إضافة صورة خلفية لاحقاً
            */}

            <section className="hero">


                <div className="hero-overlay"></div>



                <div className="hero-content">


                    <h1>

                       22 شركة مقاولات سعودية
                        <br />

                        نبني بثقة وننجز بجودة

                    </h1>



                    <p>

                        نقدم حلول المقاولات المتكاملة
                        للمشاريع السكنية والتجارية
                        والبنية التحتية داخل المملكة العربية السعودية.

                    </p>




                    <div className="hero-actions">


                        <a
                            href="/projects"
                            className="btn-primary"
                        >

                            استعرض مشاريعنا

                        </a>




                        <a
                            href="/contact"
                            className="btn-secondary"
                        >

                            تواصل معنا

                        </a>


                    </div>


                </div>



            </section>









{/*
    ============================
    نبذة عن الشركة
    ============================
*/}


<section className="about-section">


    <div className="section-container">


        <h2>
            من نحن
        </h2>



        <div className="about-content">



            <p>


                شركة عالم الأوائل للتجارة والمقاولات
                هي شركة سعودية تأسست عام 2013 في مدينة الرياض،
                متخصصة في تنفيذ مشاريع البنية التحتية
                والاتصالات والأعمال الهندسية داخل المملكة العربية السعودية.


            </p>



            <p>


                نمتلك خبرة متخصصة في تنفيذ أعمال شبكات الاتصالات،
                مشاريع البنية التحتية السكنية، أعمال الحفر للخدمات
                العامة، ومشاريع توصيل شبكات الألياف البصرية.


            </p>



            <p>


                نعمل وفق منهجية تعتمد على الجودة والسلامة
                والالتزام بالمواصفات الفنية، مع التركيز على بناء
                شراكات طويلة الأمد وتقديم حلول موثوقة تدعم
                تطلعات المملكة ورؤية 2030.


            </p>



        </div>



    </div>


</section>









        {/*
    ============================
    الخدمات
    ============================
*/}


<section className="services-section">


    <div className="section-container">


        <h2>
            خدماتنا
        </h2>


        <p className="services-intro">

            نقدم حلولاً متكاملة في مجال البنية التحتية
            والاتصالات والمشاريع الهندسية داخل المملكة العربية السعودية.

        </p>



        <div className="cards">



            <div className="card">


                <div className="service-icon">
                    📡
                </div>


                <h3>
                    أعمال البنية التحتية للاتصالات
                </h3>


                <p>

                    تنفيذ مشاريع شبكات الاتصالات والبنية التحتية
                    للقطاعين الحكومي والخاص وفق أعلى معايير الجودة.

                </p>


            </div>





            <div className="card">


                <div className="service-icon">
                    🏗️
                </div>


                <h3>
                    البنية التحتية للمشاريع السكنية
                </h3>


                <p>

                    تنفيذ أعمال البنية التحتية للمجمعات والمشاريع
                    السكنية بما يضمن جودة التنفيذ واستدامة المشاريع.

                </p>


            </div>





            <div className="card">


                <div className="service-icon">
                    ⚡
                </div>


                <h3>
                    أعمال الحفر والخدمات الأرضية
                </h3>


                <p>

                    تنفيذ أعمال الحفر وتمديد شبكات الكهرباء
                    والمياه والصرف الصحي وتصريف السيول.

                </p>


            </div>





            <div className="card">


                <div className="service-icon">
                    🌐
                </div>


                <h3>
                    شبكات الألياف البصرية
                </h3>


                <p>

                    تنفيذ مشاريع توصيل شبكات الألياف البصرية
                    للمشاريع السكنية وخدمات الاتصال الحديثة.

                </p>


            </div>




        </div>


    </div>


</section>








            {/* 
    ============================
    أرقام الشركة
    ============================
*/}


<section className="numbers-section">


    <div className="number-box">


        <strong>

            2013

        </strong>


        <span>

            تأسيس الشركة

        </span>


    </div>





    <div className="number-box">


        <strong>

            10+

        </strong>


        <span>

            سنوات خبرة

        </span>


    </div>





    <div className="number-box">


        <strong>

            2

        </strong>


        <span>

            قطاعات أعمال رئيسية

        </span>


    </div>





    <div className="number-box">


        <strong>

            100%

        </strong>


        <span>

            جودة والتزام

        </span>


    </div>



</section>








            {/*
    ============================
    المشاريع
    ============================
*/}


<section className="projects-section">


    <div className="section-container">


        <h2>
            مشاريعنا
        </h2>



        <p className="projects-intro">

            نفخر بتنفيذ مجموعة من المشاريع في مجالات
            الاتصالات والبنية التحتية والخدمات الهندسية
            داخل المملكة العربية السعودية.

        </p>




        <div className="projects-grid">



            <div className="project-card">


                <div className="project-image">

                    <img
                        src="/images/projects/telecom.jpg"
                        alt="مشاريع الاتصالات"
                    />

                </div>


                <h3>
                    مشاريع البنية التحتية للاتصالات
                </h3>


                <p>

                    تنفيذ وتمديد شبكات الاتصالات
                    والبنية التحتية الرقمية.

                </p>


            </div>





            <div className="project-card">


                <div className="project-image">

                    <img
                        src="/images/projects/fiber.jpg"
                        alt="شبكات الألياف البصرية"
                    />

                </div>


                <h3>
                    شبكات الألياف البصرية
                </h3>


                <p>

                    تنفيذ مشاريع توصيل الألياف البصرية
                    للمجمعات والمشاريع السكنية.

                </p>


            </div>





            <div className="project-card">


                <div className="project-image">

                    <img
                        src="/images/projects/infrastructure.jpg"
                        alt="البنية التحتية"
                    />

                </div>


                <h3>
                    أعمال البنية التحتية
                </h3>


                <p>

                    أعمال الحفر وتمديد شبكات الكهرباء
                    والمياه والصرف وتصريف السيول.

                </p>


            </div>




        </div>



    </div>


</section>

<ClientsMarquee />

<section className="contact-section"></section>




{/* ============================
    التواصل
============================ */}

<section className="contact-section"></section>






            {/*
                ============================
                التواصل
                ============================
            */}


            <section className="contact-section">


                <h2>

                    هل لديك مشروع جديد؟

                </h2>


                <p>

                    تواصل معنا للحصول على استشارة
                    وحل هندسي مناسب.

                </p>



                <a
                    href="/contact"
                    className="btn-primary"
                >

                    اطلب عرض سعر

                </a>



            </section>







            {/*
                ============================
                الفوتر
                ============================
            */}


            <Footer />



        </div>


    );


}





export default Home;