const printerImages = {
    "HP Color Laser MFP 178nw": "/images/commercial/printers/hp.png",
    "HP Color Laser MFP 179fnw": "/images/commercial/printers/hp.png",
    "Canon i-SENSYS MF651Cw": "/images/commercial/printers/canon.png",
    "Canon i-SENSYS LBP631Cw": "/images/commercial/printers/canon.png",
    "Brother HL-L2365DW": "/images/commercial/printers/brother.jpg",
    "Canon i-SENSYS LBP6030": "/images/commercial/printers/canon.png",
    "Canon i-SENSYS LBP233dw": "/images/commercial/printers/canon.png",
    "Canon i-SENSYS LBP246dw": "/images/commercial/printers/canon.png",
    "HP Laser 107a": "/images/commercial/printers/hp.png",
    "HP Laser 107w": "/images/commercial/printers/hp.png",
    "HP LaserJet Pro MFP M426fdw": "/images/commercial/printers/hp.png",
    "Canon imageRUNNER 1435i": "/images/commercial/printers/canon.png",
    "HP LaserJet MFP 137fnw": "/images/commercial/printers/hp.png",
};

const inkImages = {
    "HP Laser Toner": "/images/commercial/inks/hp_toner.jpg",
    "HP Ink Cartridges": "/images/commercial/inks/hp_ink.jpg",
    "Canon Toner": "/images/commercial/inks/canon_toner.jpg",
    "Canon Ink Cartridges": "/images/commercial/inks/canon_ink.jpg",
    "Samsung Toner": "/images/commercial/inks/samsung_toner.jpg",
    "Sharp Toner": "/images/commercial/inks/sharp_toner.jpg",
    "Konica Minolta Toner": "/images/commercial/inks/konica_toner.jpg",
};

const copierImages = {
    "Canon imageRUNNER ADVANCE 8505": "/images/commercial/copiers/canon_copier.jpg",
    "Canon imageRUNNER ADVANCE 8585": "/images/commercial/copiers/canon_copier.jpg",
    "Canon imageRUNNER ADVANCE 6575i": "/images/commercial/copiers/canon_copier.jpg",
    "Canon imageRUNNER ADVANCE 6555i": "/images/commercial/copiers/canon_copier.jpg",
    "Canon imageRUNNER ADVANCE 6565i": "/images/commercial/copiers/canon_copier.jpg",
    "Canon imageRUNNER ADVANCE 8285": "/images/commercial/copiers/canon_copier.jpg",
    "Canon imageRUNNER ADVANCE 8595i": "/images/commercial/copiers/canon_copier.jpg",
    "Konica Minolta bizhub 458": "/images/commercial/copiers/konica_copier.jpg",
    "Konica Minolta bizhub 558": "/images/commercial/copiers/konica_copier.jpg",
    "Konica Minolta bizhub 658": "/images/commercial/copiers/konica_copier.jpg",
    "Canon imageRUNNER 7086": "/images/commercial/copiers/canon_copier.jpg",
    "Canon imageRUNNER 2535": "/images/commercial/copiers/canon_copier.jpg",
    "Canon imageRUNNER 2530": "/images/commercial/copiers/canon_copier.jpg",
};

export const commercialCategories = {
    printers: {
        slug: "printers",
        titleAr: "الطابعات",
        titleEn: "Printers",
        eyebrowAr: "حلول الطباعة المكتبية",
        eyebrowEn: "Office printing solutions",
        descriptionAr: "طابعات ليزر أحادية وملونة للاستخدام اليومي وفرق العمل، مع خيارات الطباعة والنسخ والمسح والفاكس.",
        descriptionEn: "Monochrome and color laser printers for daily use and workgroups, with print, copy, scan and fax options.",
        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=1600&h=900&fit=crop",
        brands: ["HP", "Canon", "Brother"],
    },
    inks: {
        slug: "inks",
        titleAr: "الأحبار ومستلزمات الطباعة",
        titleEn: "Ink & Toner Supplies",
        eyebrowAr: "لون يدوم وأداء يعتمد عليه",
        eyebrowEn: "Consistent color and dependable output",
        descriptionAr: "تشكيلة واسعة من أحبار الليزر وخراطيش الحبر للطابعات وآلات التصوير، مرتبة حسب العلامة ورقم المنتج لتسهيل الطلب.",
        descriptionEn: "A broad range of laser toner and ink cartridges, organized by brand and product code for easier ordering.",
        image: "/images/commercial/inks_hero.jpg",
        brands: ["HP", "Canon", "Samsung", "Sharp", "Konica Minolta"],
    },
    copiers: {
        slug: "copiers",
        titleAr: "آلات التصوير",
        titleEn: "Photocopiers",
        eyebrowAr: "إنتاجية أعلى لفرق العمل",
        eyebrowEn: "Higher productivity for workgroups",
        descriptionAr: "أجهزة متعددة الوظائف للمكاتب ومراكز الطباعة، من الاستخدام المتوسط حتى بيئات الإنتاج ذات الأحمال الكبيرة.",
        descriptionEn: "Multifunction devices for offices and print centers, from medium workloads to high-volume production environments.",
        image: "/images/commercial/copiers/copiers_hero.jpg",
        brands: ["Canon", "Konica Minolta"],
    },
    maintenance: {
        slug: "maintenance",
        titleAr: "الصيانة والدعم الفني",
        titleEn: "Maintenance & Technical Support",
        eyebrowAr: "استمرارية العمل تبدأ بصيانة موثوقة",
        eyebrowEn: "Business continuity starts with reliable service",
        descriptionAr: "صيانة شاملة للطابعات وآلات التصوير، تشمل تشخيص الأعطال والتنظيف الدوري والإصلاح وتوفير قطع الغيار.",
        descriptionEn: "Comprehensive printer and copier maintenance, including diagnostics, periodic cleaning, repairs and spare parts.",
        image: "https://images.unsplash.com/photo-1581092921461-7031e3f4dac6?w=1600&h=900&fit=crop",
        brands: [],
    },
};

export const printers = [
    {
        name: "HP Color Laser MFP 178nw",
        brand: "HP",
        specsAr: ["طباعة ونسخ ومسح ضوئي", "ليزر ملون", "18 صفحة/دقيقة أسود و4 ملون", "USB وEthernet وWi-Fi وWi-Fi Direct"],
        specsEn: ["Print, copy and scan", "Color laser", "18 ppm black and 4 ppm color", "USB, Ethernet, Wi-Fi and Wi-Fi Direct"],
    },
    {
        name: "HP Color Laser MFP 179fnw",
        brand: "HP",
        specsAr: ["طباعة ونسخ ومسح وفاكس", "ليزر ملون", "19 صفحة/دقيقة أسود و4 ملون", "AirPrint وMopria وHP Smart"],
        specsEn: ["Print, copy, scan and fax", "Color laser", "19 ppm black and 4 ppm color", "AirPrint, Mopria and HP Smart"],
    },
    {
        name: "Canon i-SENSYS MF651Cw",
        brand: "Canon",
        specsAr: ["طباعة ونسخ ومسح ضوئي", "18 صفحة/دقيقة A4", "دقة حتى 1200 × 1200 dpi", "زمن إحماء يقارب 13 ثانية"],
        specsEn: ["Print, copy and scan", "18 ppm A4", "Up to 1200 × 1200 dpi", "Approx. 13-second warm-up"],
    },
    {
        name: "Canon i-SENSYS LBP631Cw",
        brand: "Canon",
        specsAr: ["طباعة ليزر ملونة", "18 صفحة/دقيقة A4", "دقة حتى 1200 × 1200 dpi", "أول صفحة ملونة خلال 10.5 ثانية تقريبًا"],
        specsEn: ["Color laser printing", "18 ppm A4", "Up to 1200 × 1200 dpi", "First color page in approx. 10.5 seconds"],
    },
    {
        name: "Brother HL-L2365DW",
        brand: "Brother",
        specsAr: ["طباعة ليزر أحادية", "30 صفحة/دقيقة A4", "طباعة مزدوجة تلقائية", "دقة HQ1200 حتى 2400 × 600"],
        specsEn: ["Monochrome laser printing", "30 ppm A4", "Automatic duplex", "HQ1200 up to 2400 × 600"],
    },
    {
        name: "Canon i-SENSYS LBP6030",
        brand: "Canon",
        specsAr: ["طباعة ليزر أحادية", "18 صفحة/دقيقة A4", "دقة محسنة حتى 2400 × 600", "اتصال USB 2.0"],
        specsEn: ["Monochrome laser printing", "18 ppm A4", "Enhanced resolution up to 2400 × 600", "USB 2.0"],
    },
    {
        name: "Canon i-SENSYS LBP233dw",
        brand: "Canon",
        specsAr: ["33 صفحة/دقيقة أحادية", "طباعة مزدوجة تلقائية", "دقة حتى 1200 × 1200 dpi", "USB وEthernet وWi-Fi Direct"],
        specsEn: ["33 ppm monochrome", "Automatic duplex", "Up to 1200 × 1200 dpi", "USB, Ethernet and Wi-Fi Direct"],
    },
    {
        name: "Canon i-SENSYS LBP246dw",
        brand: "Canon",
        specsAr: ["40 صفحة/دقيقة أحادية", "33.6 صورة/دقيقة على الوجهين", "دقة حتى 1200 × 1200 dpi", "مناسبة لفرق العمل"],
        specsEn: ["40 ppm monochrome", "33.6 ipm duplex", "Up to 1200 × 1200 dpi", "Built for workgroups"],
    },
    {
        name: "HP Laser 107a",
        brand: "HP",
        specsAr: ["طباعة ليزر أحادية", "20 صفحة/دقيقة A4", "دقة حتى 1200 × 1200 dpi", "اتصال USB"],
        specsEn: ["Monochrome laser printing", "20 ppm A4", "Up to 1200 × 1200 dpi", "USB connectivity"],
    },
    {
        name: "HP Laser 107w",
        brand: "HP",
        specsAr: ["طباعة ليزر أحادية", "20 صفحة/دقيقة A4", "دقة حتى 1200 × 1200 dpi", "USB وWi-Fi وWi-Fi Direct"],
        specsEn: ["Monochrome laser printing", "20 ppm A4", "Up to 1200 × 1200 dpi", "USB, Wi-Fi and Wi-Fi Direct"],
    },
    {
        name: "HP LaserJet Pro MFP M426fdw",
        brand: "HP",
        specsAr: ["طباعة ونسخ ومسح وفاكس", "40 صفحة/دقيقة", "طباعة مزدوجة واتصال شبكي", "USB وGigabit Ethernet وWi-Fi Direct"],
        specsEn: ["Print, copy, scan and fax", "40 ppm", "Duplex and network printing", "USB, Gigabit Ethernet and Wi-Fi Direct"],
    },
    {
        name: "Canon imageRUNNER 1435i",
        brand: "Canon",
        specsAr: ["طباعة ونسخ ومسح وفاكس", "37 صفحة/دقيقة", "طباعة مزدوجة تلقائية", "AirPrint وMopria وCanon PRINT Business"],
        specsEn: ["Print, copy, scan and fax", "37 ppm", "Automatic duplex", "AirPrint, Mopria and Canon PRINT Business"],
    },
    {
        name: "HP LaserJet MFP 137fnw",
        brand: "HP",
        specsAr: ["طباعة ونسخ ومسح وفاكس", "20 صفحة/دقيقة أحادية", "دقة حتى 1200 × 1200 dpi", "دورة شهرية حتى 10,000 صفحة"],
        specsEn: ["Print, copy, scan and fax", "20 ppm monochrome", "Up to 1200 × 1200 dpi", "Monthly duty cycle up to 10,000 pages"],
    },
].map((product) => ({ ...product, image: printerImages[product.name] }));

export const inkFamilies = [
    {
        name: "HP Laser Toner",
        brand: "HP",
        codes: ["17A", "80A", "147A", "107A", "51A", "59A", "81A", "89A", "15A", "05A", "85A", "12A", "117A", "87A", "78A", "150A", "26A", "126A", "106A", "30A", "44A", "304A", "305A", "216A", "415A", "28A", "131A", "125A", "201A", "207A"],
    },
    {
        name: "HP Ink Cartridges",
        brand: "HP",
        codes: ["953XL", "121", "122", "123", "650", "652", "131", "141", "932XL", "933XL", "78", "711", "963XL", "912", "651", "950XL", "951XL", "305", "82"],
    },
    {
        name: "Canon Toner",
        brand: "Canon",
        codes: ["GPR-16", "GPR-7", "C-EXV33", "C-EXV14", "GPR-17", "GPR-19", "728", "C-EXV42", "C-EXV35", "057", "C-EXV36", "052", "703", "C-EXV60"],
    },
    {
        name: "Canon Ink Cartridges",
        brand: "Canon",
        codes: ["440", "441", "510", "511", "102", "450XL", "451"],
    },
    {
        name: "Samsung Toner",
        brand: "Samsung",
        codes: ["D-108S", "MLT-D105S", "MLT-D704S", "MLT-D203S", "MLT-D307L", "CLT-K404S", "CLT-K504S", "CLT-409S"],
    },
    {
        name: "Sharp Toner",
        brand: "Sharp",
        codes: ["MX-236FT", "AR-621FT", "AR-168FT", "MX-312FT"],
    },
    {
        name: "Konica Minolta Toner",
        brand: "Konica Minolta",
        codes: ["TN-511", "TN-114", "TN-601", "TN-116", "TN-310K", "TN-514K", "TN-512K", "TN-711K"],
    },
].map((product) => ({ ...product, image: inkImages[product.name] }));

export const copiers = [
    {
        name: "Canon imageRUNNER ADVANCE 8505",
        brand: "Canon",
        specsAr: ["105 صفحات/دقيقة أحادية", "دقة حتى 1200 × 1200 dpi", "شاشة لمس 10.1 بوصة", "أمان متقدم وتكامل سحابي"],
        specsEn: ["105 ppm monochrome", "Up to 1200 × 1200 dpi", "10.1-inch touchscreen", "Advanced security and cloud integration"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 8585",
        brand: "Canon",
        specsAr: ["85 صفحة/دقيقة أحادية", "سعة ورق حتى 7,700 ورقة", "خيارات تشطيب متعددة", "تكامل مع خدمات السحابة"],
        specsEn: ["85 ppm monochrome", "Paper capacity up to 7,700 sheets", "Multiple finishing options", "Cloud service integration"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 6575i",
        brand: "Canon",
        specsAr: ["75 صفحة/دقيقة أحادية", "سعة ورق حتى 4,200 ورقة", "دقة حتى 1200 × 1200 dpi", "تدبيس وثقب وطي وصناعة كتيبات"],
        specsEn: ["75 ppm monochrome", "Paper capacity up to 4,200 sheets", "Up to 1200 × 1200 dpi", "Stapling, punching, folding and booklet finishing"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 6555i",
        brand: "Canon",
        specsAr: ["55 صفحة/دقيقة أحادية", "طباعة ونسخ ومسح وإرسال وتخزين", "ذاكرة 3GB", "سعة ورق حتى 7,700 ورقة"],
        specsEn: ["55 ppm monochrome", "Print, copy, scan, send and store", "3 GB memory", "Paper capacity up to 7,700 sheets"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 6565i",
        brand: "Canon",
        specsAr: ["65 صفحة/دقيقة أحادية", "دعم ورق من A5 حتى A3", "شاشة لمس 10.1 بوصة", "قرص 250GB قابل للتوسعة"],
        specsEn: ["65 ppm monochrome", "Paper sizes from A5 to A3", "10.1-inch touchscreen", "Expandable 250 GB drive"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 8285",
        brand: "Canon",
        specsAr: ["85 صفحة/دقيقة أحادية", "سعة ورق حتى 7,700 ورقة", "شاشة لمس 8.4 بوصة", "مناسبة لمراكز الطباعة"],
        specsEn: ["85 ppm monochrome", "Paper capacity up to 7,700 sheets", "8.4-inch touchscreen", "Suited to print centers"],
    },
    {
        name: "Canon imageRUNNER ADVANCE 8595i",
        brand: "Canon",
        specsAr: ["95 صفحة/دقيقة أحادية", "دعم ورق حتى A3+", "شاشة لمس 10.1 بوصة", "ميزات أمان متقدمة"],
        specsEn: ["95 ppm monochrome", "Paper sizes up to A3+", "10.1-inch touchscreen", "Advanced security features"],
    },
    {
        name: "Konica Minolta bizhub 458",
        brand: "Konica Minolta",
        specsAr: ["45 صفحة/دقيقة", "طباعة ونسخ ومسح وتخزين", "سعة ورق حتى 6,650 ورقة", "شاشة لمس 9 بوصات"],
        specsEn: ["45 ppm", "Print, copy, scan and store", "Paper capacity up to 6,650 sheets", "9-inch touchscreen"],
    },
    {
        name: "Konica Minolta bizhub 558",
        brand: "Konica Minolta",
        specsAr: ["55 صفحة/دقيقة", "دقة حتى 1200 × 1200 dpi", "مسح مزدوج حتى 160 صورة/دقيقة", "شاشة لمس 10.1 بوصة"],
        specsEn: ["55 ppm", "Up to 1200 × 1200 dpi", "Duplex scan up to 160 ipm", "10.1-inch touchscreen"],
    },
    {
        name: "Konica Minolta bizhub 658",
        brand: "Konica Minolta",
        specsAr: ["65 صفحة/دقيقة", "مسح مزدوج حتى 240 صورة/دقيقة", "سعة ورق حتى 6,650 ورقة", "يدعم أوزان ورق حتى 300 جم/م²"],
        specsEn: ["65 ppm", "Duplex scan up to 240 ipm", "Paper capacity up to 6,650 sheets", "Supports media up to 300 gsm"],
    },
    {
        name: "Canon imageRUNNER 7086",
        brand: "Canon",
        specsAr: ["نظام تصوير رقمي متعدد الوظائف", "طباعة ونسخ ومسح ضوئي", "دقة حتى 1200 × 1200 dpi", "مخصص للأحمال المكتبية الكبيرة"],
        specsEn: ["Digital multifunction imaging system", "Print, copy and scan", "Up to 1200 × 1200 dpi", "Built for large office workloads"],
    },
    {
        name: "Canon imageRUNNER 2535",
        brand: "Canon",
        specsAr: ["35 صفحة/دقيقة A4", "طباعة ونسخ ومسح ضوئي", "سعة ورق قياسية كبيرة قابلة للتوسعة", "دقة محسنة حتى 1200 × 1200 dpi"],
        specsEn: ["35 ppm A4", "Print, copy and scan", "Large expandable paper capacity", "Enhanced resolution up to 1200 × 1200 dpi"],
    },
    {
        name: "Canon imageRUNNER 2530",
        brand: "Canon",
        specsAr: ["30 صفحة/دقيقة A4", "مسح ضوئي ملون", "اتصال USB وEthernet", "درجا ورق 550 ورقة مع تغذية يدوية"],
        specsEn: ["30 ppm A4", "Color scanning", "USB and Ethernet", "Two 550-sheet trays plus bypass"],
    },
].map((product) => ({ ...product, image: copierImages[product.name] }));

export const maintenanceServices = [
    {
        titleAr: "تشخيص وإصلاح الأعطال",
        titleEn: "Diagnostics & Repair",
        descriptionAr: "فحص العطل وتحديد سببه وإصلاح الطابعات وآلات التصوير بمختلف فئاتها.",
        descriptionEn: "Diagnosing faults and repairing printers and copiers across different categories.",
    },
    {
        titleAr: "الصيانة الدورية والتنظيف",
        titleEn: "Preventive Maintenance",
        descriptionAr: "تنظيف المكونات وفحص الأجزاء المستهلكة للحفاظ على جودة الطباعة وتقليل التوقف.",
        descriptionEn: "Cleaning components and checking consumable parts to maintain print quality and reduce downtime.",
    },
    {
        titleAr: "قطع الغيار والمستهلكات",
        titleEn: "Spare Parts & Supplies",
        descriptionAr: "توفير قطع الغيار والمستهلكات المناسبة للجهاز وفق الموديل وحالة الاستخدام.",
        descriptionEn: "Supplying compatible spare parts and consumables based on device model and usage.",
    },
    {
        titleAr: "متابعة ما بعد الصيانة",
        titleEn: "Post-service Support",
        descriptionAr: "اختبار الجهاز بعد الإصلاح ومتابعة أدائه لضمان عودته للعمل بكفاءة.",
        descriptionEn: "Testing the device after repair and following up to ensure efficient operation.",
    },
];
