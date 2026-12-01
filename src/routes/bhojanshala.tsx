import { createFileRoute } from "@tanstack/react-router";
import { Clock3, HeartHandshake, Leaf, UtensilsCrossed } from "lucide-react";

import { PageShell, QuestionList, RelatedLinks, photo } from "@/components/site-page";
import { breadcrumbSchema, businessId, faqSchema, seoHead, siteUrl, webPageSchema } from "@/lib/seo";

const bhojanshalaFaq = [
  {
    question: "What meals are listed at the Bhojanshala?",
    answer:
      "The published schedule includes Navkarshi, lunch and Chovihar for yatris staying in Palitana.",
  },
  {
    question: "What are the current published timings?",
    answer:
      "Navkarshi is listed up to 9:15 AM, lunch from 12:00 PM to 1:15 PM, and Chovihar from 5:00 PM until sunset.",
  },
  {
    question: "Is the food prepared according to Jain principles?",
    answer:
      "Yes. The Bhojanshala serves simple satvik food prepared in keeping with Jain dietary principles.",
  },
  {
    question: "Is there a contribution for meals?",
    answer:
      "Meals are offered for a nominal per-plate contribution. Ask the team for the current amount when you arrive or enquire.",
  },
  {
    question: "Can meal timings change?",
    answer:
      "Yes. Service may vary with the season, local observance or current availability, and Chovihar naturally follows sunset.",
  },
  {
    question: "How should I confirm meal service?",
    answer:
      "Use the verified phone or WhatsApp contact before travel, especially if you will arrive close to the end of a meal period.",
  },
];

export const Route = createFileRoute("/bhojanshala")({
  head: () => ({
    ...seoHead({
      title: "Jain Bhojanshala in Palitana | Suntar Bhavan",
      description:
        "Plan Navkarshi, lunch and Chovihar at Suntar Bhavan's Jain Bhojanshala near Taleti, Palitana. Check current meal service before your visit.",
      path: "/bhojanshala",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Jain Bhojanshala", path: "/bhojanshala" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          webPageSchema({
            title: "Jain Bhojanshala in Palitana | Suntar Bhavan",
            description:
              "Fresh satvik Jain meals at scheduled Navkarshi, lunch and Chovihar timings for yatris in Palitana.",
            path: "/bhojanshala",
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqSchema(bhojanshalaFaq)),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FoodEstablishment",
          name: "Suntar Bhavan Jain Bhojanshala",
          description:
            "Jain Bhojanshala serving satvik Navkarshi, lunch and Chovihar meals for yatris at Suntar Bhavan near Taleti, Palitana.",
          url: `${siteUrl}/bhojanshala`,
          servesCuisine: "Jain Satvik Vegetarian",
          menu: `${siteUrl}/bhojanshala`,
          priceRange: "₹",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Hastgiri Road, Taleti",
            addressLocality: "Palitana",
            addressRegion: "Gujarat",
            postalCode: "364270",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 21.5253,
            longitude: 71.8231,
          },
          parentOrganization: { "@id": businessId },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "07:00",
              closes: "09:15",
              description: "Navkarshi",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "12:00",
              closes: "13:15",
              description: "Lunch",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ],
              opens: "17:00",
              closes: "18:30",
              description: "Chovihar",
            },
          ],
        }),
      },
    ],
  }),
  component: BhojanshalaPage,
});

const meals = [
  ["Navkarshi", "Up to 9:15 AM"],
  ["Lunch", "12:00 PM – 1:15 PM"],
  ["Chovihar", "5:00 PM – sunset"],
];

function BhojanshalaPage() {
  return (
    <PageShell
      kicker="Pure Jain meals"
      title="Fresh, satvik food at the right time."
      copy="Simple meals prepared and served with care, following Jain traditions and yatra timings."
      image={photo(6)}
    >
      <section className="page-section section-shell">
        <div className="page-intro">
          <p className="section-kicker">Meal timings</p>
          <h2>Nourishment that respects your routine.</h2>
          <p>
            Meals are served at set times for a nominal per-plate contribution. Please check current
            availability when you arrive.
          </p>
        </div>
        <div className="meal-page-grid">
          {meals.map(([name, time]) => (
            <article key={name}>
              <Clock3 />
              <span>{name}</span>
              <strong>{time}</strong>
            </article>
          ))}
        </div>
        <div className="food-values">
          <article>
            <Leaf />
            <h3>Satvik preparation</h3>
            <p>Food prepared in keeping with Jain dietary principles.</p>
          </article>
          <article>
            <UtensilsCrossed />
            <h3>Freshly served</h3>
            <p>Simple meals offered at clear, fixed timings.</p>
          </article>
          <article>
            <HeartHandshake />
            <h3>Seva at heart</h3>
            <p>A welcoming dining space for yatris and families.</p>
          </article>
        </div>
        <div className="page-copy-grid">
          <article>
            <h2>Meal planning for yatris</h2>
            <p>
              The Bhojanshala follows fixed service windows so meals can align with Jain practice
              and the rhythm of a Palitana yatra. Arrive within the stated time and check the day's
              service with the team, particularly when your arrival is close to the end of a meal
              period.
            </p>
          </article>
          <article>
            <h2>Jain food in Palitana near Shatrunjaya</h2>
            <p>
              Finding pure satvik Jain food in Palitana is an important part of the yatra.
              Suntar Bhavan's Bhojanshala serves meals on-site so yatris do not need to search
              for a Jain bhojanalaya nearby. The dining area is clean, simple and welcoming —
              suitable for families, individual pilgrims and sanghs visiting from across India.
            </p>
          </article>
          <article>
            <h2>Check current availability</h2>
            <p>
              Timings and meal availability may change with the season, local observance or the
              number of yatris staying at the property. Please confirm the current Navkarshi, lunch
              and Chovihar arrangements directly before relying on them for your travel day.
            </p>
          </article>
        </div>
        <QuestionList
          title="Questions about the Jain Bhojanshala"
          intro="Use these published timings as a planning guide and confirm the day's service directly."
          items={bhojanshalaFaq}
        />
      </section>
      <RelatedLinks
        links={[
          {
            href: "/rooms",
            label: "Choose your room",
            description: "Compare AC and non-AC accommodation near Taleti.",
          },
          {
            href: "/facilities",
            label: "Review all facilities",
            description: "See the temple, parking and pilgrim-friendly amenities.",
          },
          {
            href: "/visit",
            label: "Confirm meals and your stay",
            description: "Call or WhatsApp Suntar Bhavan using verified details.",
          },
        ]}
      />
    </PageShell>
  );
}
