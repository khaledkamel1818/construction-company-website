/******************************************************************************
 *
 * اسم الملف:
 * company.js
 *
 * =============================================================================
 * وظيفة الملف:
 * =============================================================================
 *
 * المصدر الرئيسي لبيانات شركة عالم الأوائل للتجارة والمقاولات.
 *
 * جميع المكونات تستورد بياناتها من هنا لتجنب التكرار.
 *
 *****************************************************************************/

const company = {

    /**************************************************************************
     * بيانات الهوية الأساسية
     **************************************************************************/

    nameAr: "شركة عالم الأوائل للتجارة والمقاولات",

    nameEn: "Alam Al-Awael Trading and Contracting Co.",

    shortNameAr: "عالم الأوائل",

    shortNameEn: "Alam Al-Awael",

    sloganAr: "نبني البنية التحتية ونربط المجتمعات",

    sloganEn: "Building Infrastructure. Connecting Communities.",

    founded: 2013,

    foundedDescriptionAr: "تأسست عام 2013 في الرياض",

    foundedDescriptionEn: "Founded in 2013 in Riyadh",


    /**************************************************************************
     * وصف الشركة
     **************************************************************************/

    aboutAr:
        "تأسست شركة عالم الأوائل للتجارة والمقاولات في عام 2013، وكانت تعمل في البداية تحت اسم مؤسسة محمد عبد الكريم الهجيلان، وركزت على المقاولات العامة وصيانة المرافق الحكومية، بالإضافة إلى أعمال حفر الاتصالات والكهرباء والمياه والصرف الصحي. في عام 2016، وسّعت الشركة نطاق أعمالها وغيرت علامتها التجارية إلى عالم الأوائل، ودخلت في شراكات استراتيجية مع كبرى الشركات الوطنية — بما في ذلك شركة الاتصالات السعودية (STC)، وشركة KEIR الدولية، والشركة السعودية المتكاملة للاتصالات (ITC)، ودويت، وغيرها — لتنفيذ مشاريع شبكات الألياف البصرية والبنية التحتية في جميع أنحاء المملكة. وتعمل الشركة اليوم عبر قسمين رئيسيين — المقاولات، والتجارة والمبيعات — لتجمع بين التنفيذ الميداني المباشر وتوريد المعدات وتقنية المعلومات.",

    aboutEn:
        "Alam Al-Awael Trading and Contracting Company was established in 2013, originally operating under the name Mohammed Abdul Karim Al-Hejailan Foundation, focused on general contracting and maintenance for government facilities, along with communications, electricity, water, and sanitation excavation works. In 2016, the company expanded its scope and rebranded as Alam Al-Awael, entering strategic partnerships with major national players — including Saudi Telecom Company (STC), KEIR International, Saudi Integrated Telecommunications Company (ITC), Dawiyat, and others — to deliver fiber-optic network and infrastructure projects nationwide. Today, the company operates across two core divisions — Contracting and Trade & Sales — combining hands-on field execution with reliable equipment and IT supply.",


    /**************************************************************************
     * الرؤية
     **************************************************************************/

    visionAr:
        "بناء عمليات متطورة ومستقبلية متوائمة مع رؤية المملكة 2030، من خلال تطبيق الاتصالات الصديقة للبيئة والتقنية وحلول الطاقة البديلة، واعتماد الممارسات الذكية التي تضع شركتنا بين الرواد في تقديم الخدمات التجارية والفنية في المملكة.",

    visionEn:
        "To build advanced, future-ready operations aligned with Saudi Arabia's Vision 2030 — applying eco-friendly communications, technology, and alternative energy solutions, and adopting smart practices that place our company among the Kingdom's leading providers of business and technical services.",


    /**************************************************************************
     * الرسالة
     **************************************************************************/

    missionAr:
        "نشر ثقافة الجودة الحقيقية في قطاعات المقاولات العامة والاتصالات والتجارة في المملكة العربية السعودية، والمنافسة على الجدارة بين الشركات الكبيرة والناشئة، وتقديم أفضل خدمة بأفضل تكلفة مناسبة وأعلى جودة.",

    missionEn:
        "To spread a genuine culture of quality across the general contracting, telecommunications, and trade sectors in Saudi Arabia — competing on merit among both large and emerging companies, and delivering the best service at the most appropriate cost and highest quality.",


    /**************************************************************************
     * سياسة الجودة والسلامة
     **************************************************************************/

    qualityPolicyAr:
        "الجودة والسلامة هما أولويتان لا تتنازل عنهما شركة عالم الأوائل أبداً. لكل مشروع، تقوم الشركة بمراجعة المتطلبات والمواصفات بالتفصيل، والتنفيذ حسب المخططات المعتمدة، والتنسيق الوثيق مع الاستشاريين، وقياس رضا العملاء، وتقديم تقارير دورية عن التقدم طوال دورة حياة المشروع.",

    qualityPolicyEn:
        "Quality and safety are core priorities that Alam Al-Awael never compromises on. For every project, the company reviews requirements and specifications in detail, executes according to approved plans, coordinates closely with consultants, measures client satisfaction, and delivers periodic progress reports throughout the project lifecycle.",


    /**************************************************************************
     * بيانات التواصل
     **************************************************************************/

    phone: "+966 55 967 2075",

    phone2: "+966 55 839 6796",

    whatsapp: "+966 55 967 2075",

    email: "info@alam-alaweal.com.sa",

    addressAr: "الرياض - المملكة العربية السعودية",

    addressEn: "Riyadh, Kingdom of Saudi Arabia",

    branchAr: "بريدة / القصيم",

    branchEn: "Buraydah / Al Qassim",


    /**************************************************************************
     * السجل التجاري
     **************************************************************************/

    cr: "متوفر عند الطلب",

    vat: "مسجل في هيئة الزكاة والضريبة والجمارك",


    /**************************************************************************
     * مواقع التواصل الاجتماعي
     **************************************************************************/

    social: {
        linkedin: "#",
        twitter: "#",
        snapchat: "#",
        instagram: "#",
        youtube: "#"
    },

    statistics: {
        established: 2013,
        expanded: 2016,
        divisions: 2,
        partners: 8,
        experience: 13
    },

    /**************************************************************************
     * قيم الشركة
     **************************************************************************/

    values: [
        {
            ar: "الجودة",
            en: "Quality"
        },
        {
            ar: "السلامة",
            en: "Safety"
        },
        {
            ar: "الشفافية",
            en: "Transparency"
        },
        {
            ar: "الابتكار",
            en: "Innovation"
        },
        {
            ar: "الالتزام",
            en: "Commitment"
        },
        {
            ar: "الاستدامة",
            en: "Sustainability"
        }
    ],

    /**************************************************************************
     * الشركاء
     **************************************************************************/

    partnersAr: [
        "شركة الاتصالات السعودية (STC)",
        "شركة KEIR الدولية",
        "الشركة السعودية المتكاملة للاتصالات (ITC)",
        "دويت للاتصالات وتقنية المعلومات",
        "المكتب الشرقي للتجارة والمقاولات والصيانة",
        "المدخل الأساسي للاتصالات وتقنية المعلومات",
        "INTELTIC",
        "شركة عبد الله أحمد العزاني للمقاولات"
    ],

    partnersEn: [
        "Saudi Telecom Company (STC)",
        "KEIR International",
        "Saudi Integrated Telecommunications Company (ITC)",
        "Dawiyat for Telecom & IT",
        "Eastern Office for Trade, Contracting & Maintenance",
        "Basic Entry for Telecom & IT",
        "INTELTIC",
        "Abdullah Ahmed Al-Azani Contracting Co."
    ]

};

export default company;