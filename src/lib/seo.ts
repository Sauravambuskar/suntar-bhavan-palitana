export const siteUrl = "https://www.suntarbhavan.in";
export const siteName = "Suntar Bhavan";
export const defaultSocialImage = `${siteUrl}/images/suntar-photo-3.jpg`;
export const businessId = `${siteUrl}/#suntar-bhavan`;
export const websiteId = `${siteUrl}/#website`;

const pageKeywords: Record<string, string[]> = {
  "/": [
    // Primary English
    "Jain dharamshala in Palitana",
    "best dharamshala in Palitana",
    "Palitana dharamshala near Taleti",
    "Jain accommodation near Shatrunjaya",
    "Suntar Bhavan Palitana",
    "AC rooms in Palitana dharamshala",
    "Jain Bhojanshala in Palitana",
    "Shatrunjaya yatra stay",
    "where to stay in Palitana for Shatrunjaya darshan",
    "Palitana pilgrim stay with food",
    "affordable dharamshala Palitana Gujarat",
    "dharamshala near Shatrunjaya temple Palitana",
    "Palitana accommodation for Jain yatri",
    "clean dharamshala in Palitana with AC rooms",
    "Palitana dharamshala with Bhojanshala",
    "family dharamshala near Taleti Palitana",
    "Palitana Jain stay near Shatrunjaya hills",
    // Hindi transliteration (how people type in Google)
    "Palitana me dharamshala",
    "Palitana me rehne ki jagah",
    "Palitana dharamshala booking",
    "Shatrunjay yatra me kahan ruke",
    "Palitana Jain bhojanalaya",
    "Palitana me sabse acchi dharamshala",
    "Taleti ke pass dharamshala Palitana",
    // Gujarati
    "પાલીતાણા જૈન ધર્મશાળા",
    "પાલીતાણા રહેવાની જગ્યા",
    "શત્રુંજય યાત્રા માટે ધર્મશાળા",
    "પાલીતાણા ધર્મશાળા ભોજનશાળા સાથે",
    // Hindi
    "पालीताना धर्मशाला",
    "पालीताना में जैन धर्मशाला",
    "शत्रुंजय यात्रा में कहां रुकें",
    "पालीताना में रुकने की जगह",
    // Seasonal / event
    "Palitana dharamshala Paryushan",
    "Chaturmas stay Palitana",
    "Kartik Purnima Palitana dharamshala",
  ],
  "/rooms": [
    "rooms in Palitana dharamshala",
    "AC rooms in Palitana",
    "non-AC rooms in Palitana",
    "Jain dharamshala rooms near Taleti",
    "family rooms in Palitana",
    "Shatrunjaya pilgrim accommodation",
    "cheap rooms in Palitana for yatri",
    "Palitana dharamshala room booking",
    "AC room near Shatrunjaya temple",
    "clean rooms near Taleti Palitana",
    "dharamshala with attached bathroom Palitana",
    "Palitana me AC room",
    "Palitana room price",
    "best rooms near Shatrunjaya",
    "Palitana dharamshala room availability",
    "પાલીતાણા ધર્મશાળા રૂમ",
    "पालीताना में कमरे",
  ],
  "/bhojanshala": [
    "Jain Bhojanshala in Palitana",
    "satvik Jain food Palitana",
    "Navkarshi in Palitana",
    "Chovihar in Palitana",
    "Jain meals near Taleti",
    "Palitana yatri bhojanshala",
    "Jain food near Shatrunjaya temple",
    "pure Jain bhojanalaya Palitana",
    "vegetarian food in Palitana for yatri",
    "Palitana me Jain khana kahan mile",
    "Navkarshi lunch Chovihar timings Palitana",
    "satvik bhojan Palitana Gujarat",
    "Palitana dharamshala with food",
    "જૈન ભોજનશાળા પાલીતાણા",
    "पालीताना जैन भोजनशाला",
  ],
  "/facilities": [
    "dharamshala facilities in Palitana",
    "Palitana dharamshala with parking",
    "Jain dharamshala with temple",
    "dharamshala with attached bathroom Palitana",
    "pilgrim facilities near Shatrunjaya",
    "Palitana dharamshala with free parking",
    "Palitana stay with temple and bhojanshala",
    "best facilities dharamshala Palitana",
    "luggage help Palitana dharamshala",
    "hot water dharamshala Palitana",
    "Palitana dharamshala with mandir",
    "પાલીતાણા ધર્મશાળા સુવિધાઓ",
  ],
  "/gallery": [
    "Suntar Bhavan photos",
    "Palitana dharamshala photos",
    "Jain dharamshala rooms Palitana images",
    "Suntar Bhavan room photos",
    "Palitana stay gallery",
    "Palitana dharamshala inside photos",
    "dharamshala near Taleti Palitana photos",
    "Palitana Jain dharamshala room images",
  ],
  "/visit": [
    "Suntar Bhavan address",
    "Suntar Bhavan contact number",
    "Suntar Bhavan phone number",
    "dharamshala near Taleti Palitana",
    "Hastgiri Road Palitana accommodation",
    "Palitana Jain dharamshala directions",
    "how to reach Suntar Bhavan Palitana",
    "Suntar Bhavan Palitana Google Maps",
    "Palitana dharamshala address near Taleti",
    "Suntar Bhavan WhatsApp number",
    "Palitana dharamshala contact",
    "સુંતર ભવન સંપર્ક",
  ],
  "/about": [
    "about Suntar Bhavan",
    "Suntar Bhavan Palitana",
    "Jain pilgrim stay Palitana",
    "Jain dharamshala near Shatrunjaya",
    "Suntar Bhavan Palitana history",
    "Suntar Bhavan dharamshala established",
    "Palitana Jain dharamshala about",
  ],
};

export function seoHead({
  title,
  description,
  path,
  image = defaultSocialImage,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}) {
  const canonical = new URL(path, siteUrl).toString();
  const robots = noIndex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(pageKeywords[path] ? [{ name: "keywords", content: pageKeywords[path].join(", ") }] : []),
      { name: "author", content: siteName },
      { name: "publisher", content: siteName },
      { name: "application-name", content: siteName },
      { name: "robots", content: robots },
      { name: "googlebot", content: robots },
      { name: "geo.region", content: "IN-GJ" },
      { name: "geo.placename", content: "Palitana, Gujarat" },
      { name: "geo.position", content: "21.5253;71.8231" },
      { name: "ICBM", content: "21.5253, 71.8231" },
      { property: "og:site_name", content: siteName },
      { property: "og:locale", content: "en_IN" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1280" },
      { property: "og:image:height", content: "622" },
      { property: "og:image:alt", content: "Suntar Bhavan Jain dharamshala in Palitana" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: "Suntar Bhavan Jain dharamshala in Palitana" },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}

export function webPageSchema({
  title,
  description,
  path,
  type = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
}) {
  const url = new URL(path, siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    primaryImageOfPage: {
      "@type": "ImageObject",
      contentUrl: defaultSocialImage,
      caption: "Suntar Bhavan Jain dharamshala in Palitana",
    },
  };
}

export function faqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function siteNavigationSchema() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "Bhojanshala", path: "/bhojanshala" },
    { name: "Facilities", path: "/facilities" },
    { name: "Gallery", path: "/gallery" },
    { name: "Visit & Contact", path: "/visit" },
    { name: "About", path: "/about" },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    name: navItems.map((n) => n.name),
    url: navItems.map((n) => new URL(n.path, siteUrl).toString()),
  };
}

export function imageGallerySchema(
  images: Array<{ src: string; caption: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Suntar Bhavan Photos",
    description:
      "Photos of rooms, courtyard, Jain Bhojanshala and gathering spaces at Suntar Bhavan in Palitana.",
    about: { "@id": businessId },
    image: images.map((img) => ({
      "@type": "ImageObject",
      contentUrl: new URL(img.src, siteUrl).toString(),
      caption: img.caption,
    })),
  };
}
