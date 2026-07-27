 /******************************************************************************
 *
 * اسم الملف:
 * navigation.js
 *
 * =============================================================================
 * وظيفة الملف:
 * =============================================================================
 *
 * قائمة روابط التنقل الرئيسية للموقع.
 *
 * يتم استخدامه بواسطة:
 * - Navbar.jsx
 *
 * =============================================================================
 * طريقة إضافة رابط جديد:
 * =============================================================================
 *
 * فقط قم بإضافة عنصر جديد داخل المصفوفة.
 *
 *****************************************************************************/

const navigation = [
    {
        id: 1,
        nameAr: "الرئيسية",
        nameEn: "Home",
        path: "/"
    },
    {
        id: 2,
        nameAr: "من نحن",
        nameEn: "About Us",
        path: "/about"
    },
    {
        id: 3,
        nameAr: "خدماتنا",
        nameEn: "Our Services",
        path: "/services",
        dropdown: [
            {
                id: "d1",
                nameAr: "قطاع البنية التحتية",
                nameEn: "Infrastructure Sector",
                path: "/services/infrastructure"
            },
            {
                id: "d2",
                nameAr: "قطاع التجاري",
                nameEn: "Commercial Sector",
                path: "/services/commercial"
            },
            {
                id: "d3",
                nameAr: "قطاع التأجير",
                nameEn: "Rental Sector",
                path: "/services/rental"
            }
        ]
    },
    {
        id: 4,
        nameAr: "المشاريع",
        nameEn: "Projects",
        path: "/projects"
    },
    {
        id: 5,
        nameAr: "شركاؤنا",
        nameEn: "Partners",
        path: "/partners"
    },
    {
        id: 6,
        nameAr: "اتصل بنا",
        nameEn: "Contact Us",
        path: "/contact"
    }
];

export default navigation;
