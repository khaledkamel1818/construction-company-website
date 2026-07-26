/******************************************************************************
 *
 * اسم الملف:
 * equipment.js
 *
 * =============================================================================
 * وظيفة الملف:
 * =============================================================================
 *
 * بيانات المعدات الثقيلة المتاحة للإيجار في قطاع التاجير.
 * جميع المعدات من ماركة كاتربيلر (CAT) - 20 معدة متنوعة.
 *
 *****************************************************************************/

const equipment = [
    // =========================================================================
    // 1-4: حفارات - Excavators
    // =========================================================================
    {
        id: 1,
        nameAr: "حفار كاتربيلر CAT 315 GC",
        nameEn: "Caterpillar CAT 315 GC Excavator",
        brand: "CAT",
        model: "315 GC",
        category: "excavator",
        categoryAr: "حفارات",
        categoryEn: "Excavators",
        specsAr: [
            "وزن التشغيل: 16,000 كجم",
            "قوة المحرك: 110 حصان",
            "سعة الجرافة: 0.6 م³",
            "عمق الحفر: 5.8 م"
        ],
        specsEn: [
            "Operating Weight: 16,000 kg",
            "Engine Power: 110 HP",
            "Bucket Capacity: 0.6 m³",
            "Max Dig Depth: 5.8 m"
        ],
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 2,
        nameAr: "حفار كاتربيلر CAT 320",
        nameEn: "Caterpillar CAT 320 Excavator",
        brand: "CAT",
        model: "320",
        category: "excavator",
        categoryAr: "حفارات",
        categoryEn: "Excavators",
        specsAr: [
            "وزن التشغيل: 20,500 كجم",
            "قوة المحرك: 150 حصان",
            "سعة الجرافة: 0.9 م³",
            "عمق الحفر: 6.7 م"
        ],
        specsEn: [
            "Operating Weight: 20,500 kg",
            "Engine Power: 150 HP",
            "Bucket Capacity: 0.9 m³",
            "Max Dig Depth: 6.7 m"
        ],
        image: "https://images.unsplash.com/photo-1615874959474-d4f7a6b2e1d5?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 3,
        nameAr: "حفار كاتربيلر CAT 336",
        nameEn: "Caterpillar CAT 336 Excavator",
        brand: "CAT",
        model: "336",
        category: "excavator",
        categoryAr: "حفارات",
        categoryEn: "Excavators",
        specsAr: [
            "وزن التشغيل: 36,000 كجم",
            "قوة المحرك: 275 حصان",
            "سعة الجرافة: 1.8 م³",
            "عمق الحفر: 7.8 م"
        ],
        specsEn: [
            "Operating Weight: 36,000 kg",
            "Engine Power: 275 HP",
            "Bucket Capacity: 1.8 m³",
            "Max Dig Depth: 7.8 m"
        ],
        image: "https://images.unsplash.com/photo-1578996952288-f1a8d3c63c59?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 4,
        nameAr: "حفار كاتربيلر CAT 395",
        nameEn: "Caterpillar CAT 395 Excavator",
        brand: "CAT",
        model: "395",
        category: "excavator",
        categoryAr: "حفارات",
        categoryEn: "Excavators",
        specsAr: [
            "وزن التشغيل: 95,000 كجم",
            "قوة المحرك: 550 حصان",
            "سعة الجرافة: 5.6 م³",
            "عمق الحفر: 10.2 م"
        ],
        specsEn: [
            "Operating Weight: 95,000 kg",
            "Engine Power: 550 HP",
            "Bucket Capacity: 5.6 m³",
            "Max Dig Depth: 10.2 m"
        ],
        image: "https://images.unsplash.com/photo-1565619624096-41db1b6b6e5e?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },

    // =========================================================================
    // 5-7: بلدوزرات - Dozers
    // =========================================================================
    {
        id: 5,
        nameAr: "بلدوزر كاتربيلر CAT D6",
        nameEn: "Caterpillar CAT D6 Dozer",
        brand: "CAT",
        model: "D6",
        category: "dozer",
        categoryAr: "بلدوزرات",
        categoryEn: "Dozers",
        specsAr: [
            "وزن التشغيل: 20,000 كجم",
            "قوة المحرك: 215 حصان",
            "عرض الشفرة: 3.7 م",
            "سعة الوقود: 300 لتر"
        ],
        specsEn: [
            "Operating Weight: 20,000 kg",
            "Engine Power: 215 HP",
            "Blade Width: 3.7 m",
            "Fuel Capacity: 300 L"
        ],
        image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 6,
        nameAr: "بلدوزر كاتربيلر CAT D8",
        nameEn: "Caterpillar CAT D8 Dozer",
        brand: "CAT",
        model: "D8",
        category: "dozer",
        categoryAr: "بلدوزرات",
        categoryEn: "Dozers",
        specsAr: [
            "وزن التشغيل: 38,000 كجم",
            "قوة المحرك: 310 حصان",
            "عرض الشفرة: 4.3 م",
            "سعة الوقود: 500 لتر"
        ],
        specsEn: [
            "Operating Weight: 38,000 kg",
            "Engine Power: 310 HP",
            "Blade Width: 4.3 m",
            "Fuel Capacity: 500 L"
        ],
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 7,
        nameAr: "بلدوزر كاتربيلر CAT D10",
        nameEn: "Caterpillar CAT D10 Dozer",
        brand: "CAT",
        model: "D10",
        category: "dozer",
        categoryAr: "بلدوزرات",
        categoryEn: "Dozers",
        specsAr: [
            "وزن التشغيل: 66,000 كجم",
            "قوة المحرك: 580 حصان",
            "عرض الشفرة: 5.2 م",
            "سعة الوقود: 800 لتر"
        ],
        specsEn: [
            "Operating Weight: 66,000 kg",
            "Engine Power: 580 HP",
            "Blade Width: 5.2 m",
            "Fuel Capacity: 800 L"
        ],
        image: "https://images.unsplash.com/photo-1516427151-6b1e5f8a8b9c?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },

    // =========================================================================
    // 8: ممهدة - Grader
    // =========================================================================
    {
        id: 8,
        nameAr: "ممهدة كاتربيلر CAT 140",
        nameEn: "Caterpillar CAT 140 Grader",
        brand: "CAT",
        model: "140",
        category: "grader",
        categoryAr: "ممهدات",
        categoryEn: "Graders",
        specsAr: [
            "وزن التشغيل: 15,000 كجم",
            "قوة المحرك: 180 حصان",
            "طول الشفرة: 3.7 م",
            "سرعة التشغيل: 45 كم/س"
        ],
        specsEn: [
            "Operating Weight: 15,000 kg",
            "Engine Power: 180 HP",
            "Blade Length: 3.7 m",
            "Travel Speed: 45 km/h"
        ],
        image: "https://images.unsplash.com/photo-1581516142237-e7f2ed8986c6?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },

    // =========================================================================
    // 9-10: رصاصات - Rollers
    // =========================================================================
    {
        id: 9,
        nameAr: "رصاصة كاتربيلر CAT CS56",
        nameEn: "Caterpillar CAT CS56 Vibratory Roller",
        brand: "CAT",
        model: "CS56",
        category: "roller",
        categoryAr: "رصاصات",
        categoryEn: "Rollers",
        specsAr: [
            "وزن التشغيل: 12,000 كجم",
            "عرض الضغط: 2.1 م",
            "قوة المحرك: 130 حصان",
            "نظام الاهتزاز: تلقائي"
        ],
        specsEn: [
            "Operating Weight: 12,000 kg",
            "Compaction Width: 2.1 m",
            "Engine Power: 130 HP",
            "Vibration System: Automatic"
        ],
        image: "https://images.unsplash.com/photo-1598273646180-5e9f00b9ca58?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 10,
        nameAr: "رصاصة كاتربيلر CAT CB64",
        nameEn: "Caterpillar CAT CB64 Double Drum Roller",
        brand: "CAT",
        model: "CB64",
        category: "roller",
        categoryAr: "رصاصات",
        categoryEn: "Rollers",
        specsAr: [
            "وزن التشغيل: 14,000 كجم",
            "عرض الضغط: 2.4 م",
            "قوة المحرك: 150 حصان",
            "نظام الاهتزاز: مزدوج"
        ],
        specsEn: [
            "Operating Weight: 14,000 kg",
            "Compaction Width: 2.4 m",
            "Engine Power: 150 HP",
            "Vibration System: Dual"
        ],
        image: "https://images.unsplash.com/photo-1578996952372-3c81a8b4b0b6?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 11,
        nameAr: "لودر كاتربيلر CAT 938",
        nameEn: "Caterpillar CAT 938 Wheel Loader",
        brand: "CAT",
        model: "938",
        category: "loader",
        categoryAr: "لوادر",
        categoryEn: "Loaders",
        specsAr: ["وزن التشغيل: 14,500 كجم", "قوة المحرك: 210 حصان", "سعة الجرافة: 2.5 م³", "ارتفاع التفريغ: 3.1 م"],
        specsEn: ["Operating Weight: 14,500 kg", "Engine Power: 210 HP", "Bucket Capacity: 2.5 m³", "Dump Height: 3.1 m"],
        image: "https://images.unsplash.com/photo-1590272456521-1bbe6c77b4e4?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 12,
        nameAr: "لودر كاتربيلر CAT 950",
        nameEn: "Caterpillar CAT 950 Wheel Loader",
        brand: "CAT",
        model: "950",
        category: "loader",
        categoryAr: "لوادر",
        categoryEn: "Loaders",
        specsAr: ["وزن التشغيل: 18,500 كجم", "قوة المحرك: 260 حصان", "سعة الجرافة: 3.1 م³", "ارتفاع التفريغ: 3.3 م"],
        specsEn: ["Operating Weight: 18,500 kg", "Engine Power: 260 HP", "Bucket Capacity: 3.1 m³", "Dump Height: 3.3 m"],
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 13,
        nameAr: "لودر كاتربيلر CAT 966",
        nameEn: "Caterpillar CAT 966 Wheel Loader",
        brand: "CAT",
        model: "966",
        category: "loader",
        categoryAr: "لوادر",
        categoryEn: "Loaders",
        specsAr: ["وزن التشغيل: 23,500 كجم", "قوة المحرك: 320 حصان", "سعة الجرافة: 3.8 م³", "ارتفاع التفريغ: 3.5 م"],
        specsEn: ["Operating Weight: 23,500 kg", "Engine Power: 320 HP", "Bucket Capacity: 3.8 m³", "Dump Height: 3.5 m"],
        image: "https://images.unsplash.com/photo-1590047273783-6c331b4a6f1a?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 14,
        nameAr: "قلاب كاتربيلر CAT 730",
        nameEn: "Caterpillar CAT 730 Articulated Truck",
        brand: "CAT",
        model: "730",
        category: "truck",
        categoryAr: "شاحنات",
        categoryEn: "Trucks",
        specsAr: ["سعة الحمولة: 25 طن", "قوة المحرك: 320 حصان", "حجم القلاب: 16 م³", "نظام الدفع: 6x6"],
        specsEn: ["Payload: 25 tons", "Engine: 320 HP", "Body: 16 m³", "Drive: 6x6"],
        image: "https://images.unsplash.com/photo-1541888946425-d81bb9b68e8e?w=600&h=400&fit=crop&auto=format",
        icon: "🚛"
    },
    {
        id: 15,
        nameAr: "شاحنة كاتربيلر CAT 770",
        nameEn: "Caterpillar CAT 770 Off-Highway Truck",
        brand: "CAT",
        model: "770",
        category: "truck",
        categoryAr: "شاحنات",
        categoryEn: "Trucks",
        specsAr: ["سعة الحمولة: 45 طن", "قوة المحرك: 500 حصان", "حجم القلاب: 28 م³", "السرعة القصوى: 60 كم/س"],
        specsEn: ["Payload: 45 tons", "Engine: 500 HP", "Body: 28 m³", "Max Speed: 60 km/h"],
        image: "https://images.unsplash.com/photo-1564013499987-9f6b7e8d9c0b?w=600&h=400&fit=crop&auto=format",
        icon: "🚛"
    },
    {
        id: 16,
        nameAr: "قلاب كاتربيلر CAT 740",
        nameEn: "Caterpillar CAT 740 Articulated Truck",
        brand: "CAT",
        model: "740",
        category: "truck",
        categoryAr: "شاحنات",
        categoryEn: "Trucks",
        specsAr: ["سعة الحمولة: 40 طن", "قوة المحرك: 450 حصان", "حجم القلاب: 24 م³", "نظام الدفع: 6x6"],
        specsEn: ["Payload: 40 tons", "Engine: 450 HP", "Body: 24 m³", "Drive: 6x6"],
        image: "https://images.unsplash.com/photo-1586528307162-9a4b5c6d7e8f?w=600&h=400&fit=crop&auto=format",
        icon: "🚛"
    },
    {
        id: 17,
        nameAr: "حفار-لودر كاتربيلر CAT 430",
        nameEn: "Caterpillar CAT 430 Backhoe Loader",
        brand: "CAT",
        model: "430",
        category: "backhoe",
        categoryAr: "حفارات-لوادر",
        categoryEn: "Backhoe Loaders",
        specsAr: ["وزن التشغيل: 8,500 كجم", "قوة المحرك: 100 حصان", "عمق الحفر الخلفي: 4.8 م", "سعة الجرافة الأمامية: 1.2 م³"],
        specsEn: ["Weight: 8,500 kg", "Power: 100 HP", "Dig Depth: 4.8 m", "Bucket: 1.2 m³"],
        image: "https://images.unsplash.com/photo-1590650046874-5b6ee9c1a46a?w=600&h=400&fit=crop&auto=format",
        icon: "🚜"
    },
    {
        id: 18,
        nameAr: "رافعة شوكية كاتربيلر CAT DP105",
        nameEn: "Caterpillar CAT DP105 Forklift",
        brand: "CAT",
        model: "DP105",
        category: "forklift",
        categoryAr: "رافعات شوكية",
        categoryEn: "Forklifts",
        specsAr: ["قوة الرفع: 4,500 كجم", "ارتفاع الرفع: 5.5 م", "نوع الوقود: ديزل", "ناقل الحركة: أوتوماتيك"],
        specsEn: ["Lift: 4,500 kg", "Height: 5.5 m", "Fuel: Diesel", "Transmission: Auto"],
        image: "https://images.unsplash.com/photo-1518002170-5e1b9c6a2b0c?w=600&h=400&fit=crop&auto=format",
        icon: "🛠️"
    },
    {
        id: 19,
        nameAr: "مولد كهربائي كاتربيلر CAT C18",
        nameEn: "Caterpillar CAT C18 Generator",
        brand: "CAT",
        model: "C18",
        category: "generator",
        categoryAr: "مولدات كهربائية",
        categoryEn: "Generators",
        specsAr: ["الطاقة القصوى: 550 كيلوواط", "الطاقة المستمرة: 500 كيلوواط", "نوع الوقود: ديزل", "خزان الوقود: 600 لتر"],
        specsEn: ["Max Power: 550 kW", "Prime Power: 500 kW", "Fuel: Diesel", "Tank: 600 L"],
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=400&fit=crop&auto=format",
        icon: "⚡"
    },
    {
        id: 20,
        nameAr: "مطرقة هيدروليكية كاتربيلر CAT H140",
        nameEn: "Caterpillar CAT H140 Hydraulic Hammer",
        brand: "CAT",
        model: "H140",
        category: "hammer",
        categoryAr: "مطارق هيدروليكية",
        categoryEn: "Hydraulic Hammers",
        specsAr: ["وزن التشغيل: 1,400 كجم", "طاقة الضرب: 4,500 جول", "معدل الضرب: 400 ضربة/دقيقة", "متوافق مع: CAT 320-336"],
        specsEn: ["Weight: 1,400 kg", "Impact: 4,500 J", "Rate: 400 bpm", "Fits: CAT 320-336"],
        image: "https://images.unsplash.com/photo-1614064548016-0b5c13b4e7d7?w=600&h=400&fit=crop&auto=format",
        icon: "🔨"
    }
];

export default equipment;
