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

                        شركة مقاولات سعودية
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



                    <p>

                        شركة مقاولات متخصصة في تنفيذ المشاريع
                        الإنشائية وإدارة الأعمال الهندسية،
                        نلتزم بأعلى معايير الجودة والسلامة
                        لتحقيق رؤية عملائنا.

                    </p>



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



                    <div className="cards">





                        <div className="card">


                            <h3>

                                المقاولات العامة

                            </h3>


                            <p>

                                تنفيذ المباني والمنشآت
                                وفق المعايير الهندسية الحديثة.

                            </p>


                        </div>







                        <div className="card">


                            <h3>

                                البنية التحتية

                            </h3>


                            <p>

                                مشاريع الطرق والشبكات
                                وأعمال التطوير العمراني.

                            </p>


                        </div>







                        <div className="card">


                            <h3>

                                إدارة المشاريع

                            </h3>


                            <p>

                                تخطيط ومتابعة المشاريع
                                من البداية حتى التسليم.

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

                        10+

                    </strong>


                    <span>

                        سنوات خبرة

                    </span>


                </div>





                <div className="number-box">


                    <strong>

                        50+

                    </strong>


                    <span>

                        مشروع مكتمل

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



                    <div className="project-box">


                        <h3>

                            مشاريع إنشائية متنوعة

                        </h3>


                        <p>

                            تنفيذ مشاريع سكنية وتجارية
                            ومرافق عامة داخل المملكة.

                        </p>


                    </div>



                </div>


            </section>
            <ClientsMarquee />
            <section className="contact-section">

    ...

</section>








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