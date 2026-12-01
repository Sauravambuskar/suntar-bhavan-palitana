import { createFileRoute } from "@tanstack/react-router";

import { PageShell, RelatedLinks, photo } from "@/components/site-page";
import { breadcrumbSchema, imageGallerySchema, seoHead, webPageSchema } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    ...seoHead({
      title: "Suntar Bhavan Photos | Rooms & Facilities, Palitana",
      description:
        "View real photos of Suntar Bhavan's rooms, courtyard, Jain Bhojanshala and gathering spaces near Taleti before planning your Palitana stay.",
      path: "/gallery",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Gallery", path: "/gallery" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          webPageSchema({
            title: "Suntar Bhavan Photos | Rooms & Facilities, Palitana",
            description:
              "A photo gallery of Suntar Bhavan rooms, Bhojanshala, courtyard and guest spaces in Palitana.",
            path: "/gallery",
            type: "CollectionPage",
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          imageGallerySchema([
            { src: "/images/suntar-photo-10.jpg", caption: "Suntar Bhavan courtyard and gathering space" },
            { src: "/images/suntar-photo-2.jpg", caption: "Standard non-air-conditioned guest room" },
            { src: "/images/suntar-photo-4.jpg", caption: "Deluxe air-conditioned guest room" },
            { src: "/images/suntar-photo-6.jpg", caption: "Jain Bhojanshala dining area" },
            { src: "/images/suntar-photo-8.jpg", caption: "Indoor common area at Suntar Bhavan" },
            { src: "/images/suntar-photo-9.jpg", caption: "Pilgrim gathering space at Suntar Bhavan" },
            { src: "/images/suntar-photo-1.jpg", caption: "Suntar Bhavan exterior and entrance" },
            { src: "/images/suntar-photo-5.jpg", caption: "Indoor seating area for guests" },
            { src: "/images/suntar-photo-7.jpg", caption: "Open courtyard at Suntar Bhavan" },
          ]),
        ),
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const imageDescriptions = [
    "Suntar Bhavan courtyard and gathering space",
    "Standard non-air-conditioned guest room",
    "Deluxe air-conditioned guest room",
    "Jain Bhojanshala dining area",
    "Indoor common area at Suntar Bhavan",
    "Pilgrim gathering space at Suntar Bhavan",
    "Suntar Bhavan exterior and entrance",
    "Indoor seating area for guests",
    "Open courtyard at Suntar Bhavan",
  ];

  return (
    <PageShell
      kicker="See the property"
      title="Spaces prepared with care."
      copy="Take a closer look at the rooms, courtyards and gathering areas that welcome our yatris."
      image={photo(7)}
    >
      <section className="gallery-context section-shell">
        <div>
          <p className="section-kicker">Original property photos</p>
          <h2>See the spaces before you enquire.</h2>
        </div>
        <div className="prose-copy">
          <p>
            This gallery shows Suntar Bhavan's guest rooms, courtyard, Jain Bhojanshala, entrance
            and indoor gathering areas in Palitana. The photographs help yatris understand the
            simple, practical setting and compare the visible AC and non-AC room styles before
            contacting the property.
          </p>
          <p>
            Room allocation and the use of shared spaces depend on current availability. If a
            particular feature matters to your family or sangh, refer to the relevant photo when you
            call or send a WhatsApp enquiry and ask the team to confirm the present arrangement.
          </p>
        </div>
      </section>
      <section className="page-section gallery-page section-shell">
        {[10, 2, 4, 6, 8, 9, 1, 5, 7].map((number, index) => (
          <figure key={number} className={index === 0 || index === 5 ? "wide" : ""}>
            <img
              src={photo(number)}
              alt={imageDescriptions[index]}
              width={number === 1 ? 829 : number === 10 ? 927 : 1280}
              height={
                number === 1 ? 758 : number === 10 ? 772 : [2, 6, 9].includes(number) ? 960 : 853
              }
              loading="lazy"
              decoding="async"
            />
            <figcaption>{imageDescriptions[index]}</figcaption>
          </figure>
        ))}
      </section>
      <RelatedLinks
        links={[
          {
            href: "/rooms",
            label: "Read the room details",
            description: "Compare AC and non-AC options shown in the gallery.",
          },
          {
            href: "/facilities",
            label: "Explore the facilities",
            description: "See what is available for families, yatris and sanghs.",
          },
          {
            href: "/visit",
            label: "Plan your visit",
            description: "Find the address, map and verified direct contact details.",
          },
        ]}
      />
    </PageShell>
  );
}
