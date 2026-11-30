import { createFileRoute } from "@tanstack/react-router";
import { HeartHandshake, Landmark, MapPin, ShieldCheck } from "lucide-react";

import { PageShell, RelatedLinks, photo } from "@/components/site-page";
import { breadcrumbSchema, seoHead, webPageSchema } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...seoHead({
      title: "About Suntar Bhavan | Jain Stay in Palitana",
      description:
        "Learn about Suntar Bhavan, a pilgrim-focused Jain dharamshala established near Taleti in Palitana with rooms, meals and direct assistance.",
      path: "/about",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Suntar Bhavan", path: "/about" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          webPageSchema({
            title: "About Suntar Bhavan | Jain Stay in Palitana",
            description:
              "The story, purpose and pilgrim-focused approach of Suntar Bhavan in Palitana.",
            path: "/about",
            type: "AboutPage",
          }),
        ),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell
      kicker="About Suntar Bhavan"
      title="A calm place to pause during the yatra."
      copy="A Jain dharamshala in Palitana shaped around simple comfort, respectful hospitality and direct assistance for yatris."
      image={photo(10)}
    >
      <section className="page-section section-shell about-page">
        <div className="page-intro">
          <p className="section-kicker">Welcoming yatris since 2021</p>
          <h2>Seva, simplicity and a practical Palitana stay.</h2>
          <p>
            Suntar Bhavan was established in 2021 on Hastgiri Road near Taleti in Palitana, Gujarat.
            It serves Jain pilgrims visiting the sacred Shatrunjaya hills with a peaceful place to
            rest, eat and prepare for the yatra.
          </p>
          <p>
            The website brings the property's verified contact details, room information, meal
            timings, facilities and original photos together in one place. Its purpose is to help
            yatris understand what is available and speak directly with Suntar Bhavan before setting
            out for Palitana.
          </p>
        </div>

        <div className="page-copy-grid">
          <article>
            <MapPin />
            <h2>Rooted in Palitana</h2>
            <p>
              The dharamshala is located in Palitana's Taleti area, where yatris gather before their
              Shatrunjaya journey. The address, phone number and directions published on this
              website are provided so guests can confirm their plans directly before travelling.
            </p>
          </article>
          <article>
            <HeartHandshake />
            <h2>Designed around the pilgrim</h2>
            <p>
              AC and non-AC rooms, attached bathrooms, hot and cold water, parking and luggage
              assistance cover the practical needs of individuals, families and sanghs. Shared
              spaces are kept calm and welcoming so guests can focus on darshan and the yatra.
            </p>
          </article>
          <article>
            <Landmark />
            <h2>Jain practice at the centre</h2>
            <p>
              A temple offers space for prayer and reflection. The Jain Bhojanshala serves simple,
              satvik meals during scheduled Navkarshi, lunch and Chovihar periods. Guests should
              confirm current timings and availability because daily arrangements can change.
            </p>
          </article>
          <article>
            <ShieldCheck />
            <h2>Clear and direct communication</h2>
            <p>
              This independent website uses original property information and photos to help yatris
              make an informed choice. It does not accept online payments. Guests are encouraged to
              use only the verified contact details on the site and to avoid sending money to
              unverified numbers.
            </p>
          </article>
        </div>
      </section>
      <RelatedLinks
        title="Plan your stay at Suntar Bhavan"
        links={[
          {
            href: "/rooms",
            label: "Explore AC and non-AC rooms",
            description: "See room features and guidance for choosing your stay.",
          },
          {
            href: "/facilities",
            label: "Review pilgrim facilities",
            description: "Learn about parking, the temple, water and assistance.",
          },
          {
            href: "/visit",
            label: "Contact Suntar Bhavan",
            description: "Find verified directions, phone, email and WhatsApp.",
          },
        ]}
      />
    </PageShell>
  );
}
