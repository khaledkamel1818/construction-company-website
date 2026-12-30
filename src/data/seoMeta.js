const siteUrl = "https://www.alam-alaweal.com.sa";
const brand = "عالم الأوائل";
const withBrand = (title) => `${title} | ${brand}`;

const defaultKeywords =
    "شركة مقاولات, عالم الأوائل, مقاولات عامة, بنية تحتية, شبكات ألياف بصرية, صيانة مرافق, تأجير معدات, الرياض, السعودية";

const seoMeta = {
    "/": {
        title: withBrand("شركة مقاولات سعودية - مقاولات وبنية تحتية"),
        description:
            "شركة عالم الأوائل للتجارة والمقاولات، شركة سعودية متخصصة في المقاولات العامة والبنية التحتية وشبكات الألياف البصرية وأعمال الحفر في المملكة.",
        canonical: `${siteUrl}/`,
    },
    "/about": {
        title: withBrand("من نحن - شركة سعودية منذ 2013"),
        description:
            "تعرف على شركة عالم الأوائل للتجارة والمقاولات، تأسست عام 2013 في الرياض، وتعمل في المقاولات العامة والبنية التحتية وشبكات الألياف البصرية بشراكات استراتيجية مع STC وITC وكير الدولية.",
        canonical: `${siteUrl}/about`,
    },
    "/services": {
        title: withBrand("خدماتنا - مقاولات وتجارة وتأجير معدات"),
        description:
            "خدمات شركة عالم الأوائل للتجارة والمقاولات: قطاع البنية التحتية والاتصالات، قطاع التجارة والمبيعات (طابعات وأحبار وآلات تصوير)، وقطاع تأجير المعدات في منطقة الرياض.",
        canonical: `${siteUrl}/services`,
    },
    "/services/infrastructure": {
        title: withBrand("البنية التحتية والاتصالات - شبكات الألياف البصرية"),
        description:
            "تنفيذ شبكات الألياف البصرية FTTH وشبكات الاتصالات والجيل الخامس وأعمال الحفر وتمديد الكهرباء والمياه والصرف الصحي للمشاريع السكنية في المملكة العربية السعودية.",
        canonical: `${siteUrl}/services/infrastructure`,
    },
    "/services/commercial": {
        title: withBrand("قطاع التجارة والمبيعات - طابعات وأحبار وآلات تصوير"),
        description:
            "توريد الطابعات وآلات التصوير والأحبار ومستلزمات المكاتب مع خدمات الصيانة والدعم الفني للمنشآت الحكومية والخاصة في المملكة العربية السعودية.",
        canonical: `${siteUrl}/services/commercial`,
    },
    "/services/commercial/printers": {
        title: withBrand("الطابعات"),
        description:
            "طابعات ليزر أحادية وملونة للاستخدام اليومي وفرق العمل، مع خيارات الطباعة والنسخ والمسح والفاكس.",
        canonical: `${siteUrl}/services/commercial/printers`,
    },
    "/services/commercial/inks": {
        title: withBrand("الأحبار ومستلزمات الطباعة"),
        description:
            "تشكيلة واسعة من أحبار الليزر وخراطيش الحبر للطابعات وآلات التصوير، مرتبة حسب العلامة ورقم المنتج لتسهيل الطلب.",
        canonical: `${siteUrl}/services/commercial/inks`,
    },
    "/services/commercial/copiers": {
        title: withBrand("آلات التصوير"),
        description:
            "أجهزة متعددة الوظائف للمكاتب ومراكز الطباعة، من الاستخدام المتوسط حتى بيئات الإنتاج ذات الأحمال الكبيرة.",
        canonical: `${siteUrl}/services/commercial/copiers`,
    },
    "/services/commercial/maintenance": {
        title: withBrand("الصيانة والدعم الفني"),
        description:
            "صيانة شاملة للطابعات وآلات التصوير، تشمل تشخيص الأعطال والتنظيف الدوري والإصلاح وتوفير قطع الغيار.",
        canonical: `${siteUrl}/services/commercial/maintenance`,
    },
    "/services/rental": {
        title: withBrand("قطاع تأجير المعدات في الرياض"),
        description:
            "معدات وآليات متاحة للإيجار الشهري داخل منطقة الرياض: حفارات، لودرات، جرافات، ضواغط هواء، ورافعات لمواقع المشاريع والإنشاءات.",
        canonical: `${siteUrl}/services/rental`,
    },
    "/projects": {
        title: withBrand("مشاريعنا - اتصالات وبنية تحتية"),
        description:
            "مشاريع شركة عالم الأوائل للتجارة والمقاولات المنفذة في قطاعات الاتصالات والبنية التحتية وأعمال الحفر وتمديد الشبكات داخل المملكة العربية السعودية.",
        canonical: `${siteUrl}/projects`,
    },
    "/partners": {
        title: withBrand("شركاؤنا الاستراتيجيون"),
        description:
            "شركاء شركة عالم الأوائل للتجارة والمقاولات: شركة الاتصالات السعودية STC، كير الدولية، شركة الاتصالات المتكاملة ITC، وضوئيات، وغيرها من كبرى الشركات الوطنية.",
        canonical: `${siteUrl}/partners`,
    },
    "/contact": {
        title: withBrand("اتصل بنا - الرياض، السعودية"),
        description:
            "تواصل مع شركة عالم الأوائل للتجارة والمقاولات: هاتف وواتساب 0559672075، بريد info@alam-alaweal.com.sa، مقرنا في الرياض بالمملكة العربية السعودية. لطلبات المشاريع والتوريد وتأجير المعدات.",
        canonical: `${siteUrl}/contact`,
    },
};

const defaultSeo = {
    title: withBrand("شركة عالم الأوائل للتجارة والمقاولات"),
    description:
        "شركة عالم الأوائل للتجارة والمقاولات - شركة سعودية رائدة في المقاولات العامة والبنية التحتية وشبكات الألياف البصرية وصيانة المرافق.",
    canonical: `${siteUrl}/`,
    keywords: defaultKeywords,
};

export { siteUrl, defaultKeywords, defaultSeo, seoMeta };
