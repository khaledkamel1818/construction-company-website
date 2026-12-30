import { Helmet } from "react-helmet-async";
import company from "../data/company";

const defaultTitle = `${company.nameAr} | مقاولات عامة وبنية تحتية`;
const defaultDescription =
    "شركة عالم الأوائل للتجارة والمقاولات - شركة رائدة في المقاولات العامة وصيانة المرافق وشبكات الألياف البصرية والبنية التحتية في المملكة العربية السعودية.";
const defaultKeywords =
    "شركة مقاولات, عالم الأوائل, مقاولات عامة, بنية تحتية, شبكات ألياف بصرية, صيانة مرافق, الرياض, السعودية";
const defaultDescriptionEn =
    "Alam Al-Awael Trading and Contracting - general contracting, facility maintenance, fiber-optic networks and infrastructure in Saudi Arabia.";
const defaultKeywordsEn =
    "contracting company, Alam Al-Awael, general contracting, infrastructure, fiber optic networks, Riyadh, Saudi Arabia";
const siteUrl = "https://www.alam-alaweal.com.sa";
const defaultImage = `${siteUrl}/images/projects/hero.png`;

export default function SEO({
    title,
    description,
    keywords,
    canonicalUrl,
    image,
    ogType = "website",
    noindex = false,
}) {
    const lang = localStorage.getItem("language") || "ar";
    const isArabic = lang === "ar";
    const siteName = isArabic ? company.nameAr : company.nameEn;
    const shortName = isArabic ? company.shortNameAr : company.shortNameEn;
    const pageTitle = title
        ? `${title} | ${shortName}`
        : isArabic
          ? defaultTitle
          : `${company.nameEn} | Contracting and Infrastructure`;
    const pageDescription = description || (isArabic ? defaultDescription : defaultDescriptionEn);
    const pageKeywords = keywords || (isArabic ? defaultKeywords : defaultKeywordsEn);
    const pageUrl = canonicalUrl || `${siteUrl}/`;
    const pageImage = image || defaultImage;

    return (
        <Helmet>
            <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} />
            <title>{pageTitle}</title>
            <meta name="description" content={pageDescription} />
            <meta name="keywords" content={pageKeywords} />
            {noindex ? (
                <meta name="robots" content="noindex, nofollow" />
            ) : (
                <meta name="robots" content="index, follow, max-image-preview:large" />
            )}
            <link rel="canonical" href={pageUrl} />

            <meta property="og:type" content={ogType} />
            <meta property="og:locale" content={lang === "ar" ? "ar_SA" : "en_US"} />
            <meta property="og:title" content={pageTitle} />
            <meta property="og:description" content={pageDescription} />
            <meta property="og:url" content={pageUrl} />
            <meta property="og:site_name" content={siteName} />
            <meta property="og:image" content={pageImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content={pageTitle} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={pageTitle} />
            <meta name="twitter:description" content={pageDescription} />
            <meta name="twitter:image" content={pageImage} />

            <script type="application/ld+json">
                {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    itemListElement: [
                        {
                            "@type": "ListItem",
                            position: 1,
                            name: isArabic ? "الرئيسية" : "Home",
                            item: `${siteUrl}/`,
                        },
                        ...(pageUrl !== `${siteUrl}/`
                            ? [
                                  {
                                      "@type": "ListItem",
                                      position: 2,
                                      name: (title || shortName).replace(
                                          ` | ${shortName}`,
                                          ""
                                      ),
                                      item: pageUrl,
                                  },
                              ]
                            : []),
                    ],
                })}
            </script>
        </Helmet>
    );
}
