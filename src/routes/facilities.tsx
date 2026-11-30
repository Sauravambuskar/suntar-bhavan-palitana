import { createFileRoute } from "@tanstack/react-router";
import {
  Bath,
  BedDouble,
  Car,
  Droplets,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";

import { PageShell, QuestionList, RelatedLinks, photo } from "@/components/site-page";
import { breadcrumbSchema, seoHead, webPageSchema } from "@/lib/seo";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    ...seoHead({
      title: "Dharamshala Facilities in Palitana | Suntar Bhavan",
      description:
        "See Suntar Bhavan's pilgrim facilities near Taleti, Palitana: rooms, Jain Bhojanshala, temple, free parking, attached bathrooms and water.",
      path: "/facilities",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Facilities", path: "/facilities" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          webPageSchema({
            title: "Dharamshala Facilities in Palitana | Suntar Bhavan",
            description:
              "Pilgrim-friendly rooms, Jain Bhojanshala, temple, parking and practical amenities at Suntar Bhavan in Palitana.",
            path: "/facilities",
          }),
        ),
      },
    ],
  }),
  component: FacilitiesPage,
});

const items = [
  [BedDouble, "AC & non-AC rooms", "Comfortable accommodation choices for every yatri."],
  [Bath, "Attached bathrooms", "Private, clean and practical facilities."],
  [Droplets, "24-hour water", "Hot and cold water access throughout your stay."],
  [UtensilsCrossed, "Jain Bhojanshala", "Fresh satvik meals at scheduled timings."],
  [Landmark, "Temple", "A peaceful place for prayer and reflection."],
  [Car, "Free parking", "Convenient access for families and sanghs."],
  [HeartHandshake, "Luggage assistance", "Helpful support when you arrive and depart."],
  [ShieldCheck, "Peaceful environment", "A respectful setting centered around the yatra."],
] as const;

function FacilitiesPage() {
  return (
    <PageShell
      kicker="Pilgrim-first details"
      title="Everything needed for an easier yatra."
      copy="Useful facilities, warm assistance and calm shared spaces—all in one welcoming place."
      image={photo(5)}
    >
      <section className="page-section section-shell">
        <div className="page-intro centered">
          <p className="section-kicker">At your service</p>
          <h2>Practical care without unnecessary fuss.</h2>
        </div>
        <div className="page-facility-grid">
          {items.map(([Icon, title, text]) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="page-copy-grid">
          <article>
            <h2>For families and individual yatris</h2>
            <p>
              The property brings everyday needs together so guests can spend less time arranging
              separate services during their Palitana visit. Attached bathrooms, water access,
              parking and room choices support a simpler arrival and a more settled stay.
            </p>
          </article>
          <article>
            <h2>For sanghs and group visits</h2>
            <p>
              Shared spaces and luggage assistance can be useful when several yatris arrive
              together. Group requirements differ, so contact Suntar Bhavan in advance with your
              dates and party size to confirm what can be arranged for your visit.
            </p>
          </article>
        </div>
        <QuestionList
          title="Facilities yatris often ask about"
          intro="The main amenities are listed here so families and groups can plan before arrival."
          items={[
            {
              question: "Does Suntar Bhavan have parking?",
              answer:
                "Yes. Free parking is listed among the property facilities for guests arriving by road.",
            },
            {
              question: "Is there a temple at the property?",
              answer:
                "Yes. A quiet temple space is available for prayer and reflection during your stay.",
            },
            {
              question: "Are bathrooms attached to the rooms?",
              answer:
                "Yes. The standard non-AC and deluxe AC room categories shown on the website both include attached bathrooms.",
            },
            {
              question: "Is hot and cold water available?",
              answer:
                "Yes. Guests have access to hot and cold water. Contact the property if you have a specific timing or accessibility need.",
            },
            {
              question: "Is luggage assistance offered?",
              answer:
                "Yes. Luggage assistance is available to help yatris when arriving at or departing from Suntar Bhavan.",
            },
            {
              question: "Can a sangh discuss group requirements?",
              answer:
                "Yes. Share your dates, expected group size and room requirements in advance so the team can explain current availability.",
            },
          ]}
        />
      </section>
      <RelatedLinks
        links={[
          {
            href: "/rooms",
            label: "Compare the rooms",
            description: "Review AC and non-AC options with attached bathrooms.",
          },
          {
            href: "/bhojanshala",
            label: "Check Bhojanshala timings",
            description: "Plan Navkarshi, lunch and Chovihar during your stay.",
          },
          {
            href: "/visit",
            label: "Ask about your requirements",
            description: "Contact the property directly before travelling.",
          },
        ]}
      />
    </PageShell>
  );
}
