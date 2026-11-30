export const siteUrl = "https://www.suntarbhavan.in";
export const siteName = "Suntar Bhavan";
export const defaultSocialImage = `${siteUrl}/images/suntar-photo-3.jpg`;
export const businessId = `${siteUrl}/#suntar-bhavan`;
export const websiteId = `${siteUrl}/#website`;

const pageKeywords: Record<string, string[]> = {
  "/": [
    "Jain dharamshala in Palitana",
    "Palitana dharamshala near Taleti",
    "Jain accommodation near Shatrunjaya",
    "Suntar Bhavan Palitana",
    "AC rooms in Palitana",
    "Jain Bhojanshala in Palitana",
    "Shatrunjaya yatra stay",
    "પાલીતાણા જૈન ધર્મશાળા",
  ],
  "/rooms": [
    "rooms in Palitana",
    "AC rooms in Palitana",
    "non-AC rooms in Palitana",
    "Jain dharamshala rooms near Taleti",
    "family stay in Palitana",
    "Shatrunjaya pilgrim accommodation",
  ],
  "/bhojanshala": [
    "Jain Bhojanshala in Palitana",
    "satvik Jain food Palitana",
    "Navkarshi in Palitana",
    "Chovihar in Palitana",
    "Jain meals near Taleti",
    "Palitana yatri bhojanshala",
  ],
  "/facilities": [
    "dharamshala facilities in Palitana",
    "Palitana dharamshala with parking",
    "Jain dharamshala with temple",
    "dharamshala with attached bathroom Palitana",
    "pilgrim facilities near Shatrunjaya",
  ],
  "/gallery": [
    "Suntar Bhavan photos",
    "Palitana dharamshala photos",
    "Jain dharamshala rooms Palitana",
    "Suntar Bhavan room photos",
    "Palitana stay gallery",
  ],
  "/visit": [
    "Suntar Bhavan address",
    "Suntar Bhavan contact number",
    "dharamshala near Taleti Palitana",
    "Hastgiri Road Palitana accommodation",
    "Palitana Jain dharamshala directions",
  ],
  "/about": [
    "about Suntar Bhavan",
    "Suntar Bhavan Palitana",
    "Jain pilgrim stay Palitana",
    "Jain dharamshala near Shatrunjaya",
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
