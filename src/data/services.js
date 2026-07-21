const services = [

    // ====================================================================
    // فرع المقاولات
    // ====================================================================

    {
        id: 1,
        division: "contracting",
        divisionAr: "فرع المقاولات",
        divisionEn: "Contracting Branch",

        titleAr: "أعمال البنية التحتية للاتصالات",
        titleEn: "Telecommunications Infrastructure",

        descriptionAr:
            "تنفيذ مشاريع شبكات الاتصالات والبنية التحتية للقطاعين الحكومي والخاص، بالشراكة مع كبرى شركات الاتصالات في المملكة.",
        descriptionEn:
            "Execution of telecommunications network and infrastructure projects for government and private sectors.",

        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop",
        icon: "📡",
        featuresAr: ["شبكات اتصالات متكاملة", "بنية تحتية رقمية", "شراكة مع STC و ITC"],
        featuresEn: ["Integrated telecom networks", "Digital infrastructure", "Partnership with STC & ITC"]
    },

    {
        id: 2,
        division: "contracting",
        divisionAr: "فرع المقاولات",
        divisionEn: "Contracting Branch",

        titleAr: "البنية التحتية للمشاريع السكنية",
        titleEn: "Residential Infrastructure",

        descriptionAr:
            "تنفيذ أعمال البنية التحتية للمجمعات والمشاريع السكنية بما يضمن جودة التنفيذ واستدامة المشاريع.",
        descriptionEn:
            "Implementation of infrastructure works for residential complexes and projects.",

        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
        icon: "🏗️",
        featuresAr: ["مجمعات سكنية متكاملة", "شبكات خدمات أرضية", "استدامة وجودة تنفيذ"],
        featuresEn: ["Integrated residential complexes", "Ground service networks", "Sustainability & quality execution"]
    },

    {
        id: 3,
        division: "contracting",
        divisionAr: "فرع المقاولات",
        divisionEn: "Contracting Branch",

        titleAr: "أعمال الحفر والخدمات الأرضية",
        titleEn: "Excavation & Ground Services",

        descriptionAr:
            "تنفيذ أعمال الحفر للكهرباء والمياه والصرف الصحي وتصريف السيول، وتمديد شبكات الخدمات العامة.",
        descriptionEn:
            "Execution of excavation works for electricity, water, sewage and flood drainage.",

        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop",
        icon: "⚡",
        featuresAr: ["حفر للكهرباء والمياه", "شبكات صرف صحي وسيول", "تمديدات الخدمات العامة"],
        featuresEn: ["Excavation for electricity & water", "Sewage & drainage networks", "Public utilities extensions"]
    },

    {
        id: 4,
        division: "contracting",
        divisionAr: "فرع المقاولات",
        divisionEn: "Contracting Branch",

        titleAr: "شبكات الألياف البصرية",
        titleEn: "Fiber Optic Networks",

        descriptionAr:
            "تنفيذ مشاريع توصيل شبكات الألياف البصرية للمشاريع السكنية والتجارية، بالتعاون مع STC وشركات الاتصالات الرائدة.",
        descriptionEn:
            "Implementation of fiber optic network projects for residential and commercial developments.",

        image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=600&h=400&fit=crop",
        icon: "🌐",
        featuresAr: ["توصيل الألياف للمنازل", "شبكات اتصال حديثة", "تقنيات الجيل الخامس"],
        featuresEn: ["Fiber to home", "Modern communication networks", "5G technologies"]
    },

    // ====================================================================
    // فرع التجارة والمبيعات
    // ====================================================================

    {
        id: 5,
        division: "trade",
        divisionAr: "فرع التجارة والمبيعات",
        divisionEn: "Trade & Sales Branch",

        titleAr: "أجهزة الكمبيوتر واللابتوب",
        titleEn: "Computers & Laptops",

        descriptionAr:
            "توريد أجهزة كمبيوتر مكتبية ومحمولة من أشهر الماركات العالمية، مع ضمان الجودة ودعم فني متكامل.",
        descriptionEn:
            "Supply of desktop computers and laptops from leading global brands.",

        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
        icon: "💻",
        featuresAr: ["أجهزة مكتبية ومحمولة", "ماركات عالمية معتمدة", "دعم فني وضمان"],
        featuresEn: ["Desktop & mobile devices", "Certified global brands", "Technical support & warranty"]
    },

    {
        id: 6,
        division: "trade",
        divisionAr: "فرع التجارة والمبيعات",
        divisionEn: "Trade & Sales Branch",

        titleAr: "الطابعات ومستلزماتها",
        titleEn: "Printers & Supplies",

        descriptionAr:
            "توريد الطابعات وأحبار الطباعة وقطع غيار الطابعات لمختلف القطاعات الحكومية والخاصة.",
        descriptionEn:
            "Supply of printers, ink, toner and printer spare parts.",

        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=600&h=400&fit=crop",
        icon: "🖨️",
        featuresAr: ["طابعات متعددة الاستخدامات", "أحبار وقطع غيار أصلية", "صيانة دورية"],
        featuresEn: ["Multi-purpose printers", "Original ink & spare parts", "Periodic maintenance"]
    },

    {
        id: 7,
        division: "trade",
        divisionAr: "فرع التجارة والمبيعات",
        divisionEn: "Trade & Sales Branch",

        titleAr: "الأجهزة والمعدات المكتبية",
        titleEn: "Office Equipment & Supplies",

        descriptionAr:
            "توريد جميع أنواع الأجهزة والمعدات المكتبية ومستلزمات العمل لتجهيز المكاتب والمنشآت.",
        descriptionEn:
            "Supply of all types of office equipment and supplies for facilities.",

        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
        icon: "📋",
        featuresAr: ["تجهيز مكاتب متكامل", "مستلزمات عمل متنوعة", "أجهزة عرض واجتماعات"],
        featuresEn: ["Complete office setup", "Diverse work supplies", "Presentation & meeting devices"]
    },

    {
        id: 8,
        division: "trade",
        divisionAr: "فرع التجارة والمبيعات",
        divisionEn: "Trade & Sales Branch",

        titleAr: "صيانة تقنية المعلومات",
        titleEn: "IT Maintenance Services",

        descriptionAr:
            "تقديم خدمات صيانة شاملة لأجهزة تقنية المعلومات والبنية التحتية التقنية للمنشآت.",
        descriptionEn:
            "Comprehensive maintenance services for IT equipment and technical infrastructure.",

        image: "https://images.unsplash.com/photo-1581092921461-7031e3f4dac6?w=600&h=400&fit=crop",
        icon: "🔧",
        featuresAr: ["صيانة شاملة للأجهزة", "دعم فني للشبكات", "استشارات تقنية"],
        featuresEn: ["Comprehensive device maintenance", "Network technical support", "Technical consulting"]
    }

];

export default services;