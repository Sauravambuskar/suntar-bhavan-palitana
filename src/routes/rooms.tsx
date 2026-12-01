import { createFileRoute } from "@tanstack/react-router";
import { Bath, Droplets, Fan, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";

import { PageShell, QuestionList, RelatedLinks, photo, whatsappHref } from "@/components/site-page";
import { breadcrumbSchema, faqSchema, seoHead, webPageSchema } from "@/lib/seo";

const roomsFaq = [
  {
    question: "Are both AC and non-AC rooms available?",
    answer:
      "Yes. Suntar Bhavan offers a standard non-AC category and a deluxe air-conditioned category. Ask which category is available for your travel dates.",
  },
  {
    question: "Do the rooms have attached bathrooms?",
    answer:
      "Yes. Both room categories shown on this website include a private attached bathroom for guest convenience.",
  },
  {
    question: "Is hot and cold water available?",
    answer:
      "Hot and cold water access is included among the room facilities. Confirm any time-specific requirement when you enquire.",
  },
  {
    question: "Can families and sanghs enquire?",
    answer:
      "Yes. Individuals, families and sanghs can enquire directly. Share the total number of yatris so the team can explain the suitable current arrangement.",
  },
  {
    question: "How do I check room availability?",
    answer:
      "Call or send a WhatsApp enquiry using the verified details on this website. Include your arrival date, stay length, guest count and room preference.",
  },
  {
    question: "Should I send an advance payment to a third party?",
    answer:
      "No. Confirm directly with Suntar Bhavan and do not send money to an unverified number or account. This website does not collect online payments.",
  },
];

export const Route = createFileRoute("/rooms")({
  head: () => ({
    ...seoHead({
      title: "AC & Non-AC Rooms in Palitana | Suntar Bhavan",
      description:
        "Compare clean AC and non-AC rooms with attached bathrooms at Suntar Bhavan Jain dharamshala near Taleti, Palitana. Enquire directly.",
      path: "/rooms",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Rooms", path: "/rooms" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          webPageSchema({
            title: "AC & Non-AC Rooms in Palitana | Suntar Bhavan",
            description:
              "AC and non-AC pilgrim rooms with attached bathrooms at Suntar Bhavan near Taleti in Palitana.",
            path: "/rooms",
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqSchema(roomsFaq)),
      },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <PageShell
      kicker="Stay comfortably"
      title="Rooms prepared for rest and reflection."
      copy="Clean, practical accommodation for individuals, families and sanghs visiting Palitana."
      image={photo(2)}
    >
      <section className="page-section section-shell">
        <div className="page-intro">
          <p className="section-kicker">Choose your stay</p>
          <h2>Simple comfort, thoughtfully maintained.</h2>
          <p>
            Both room categories include private attached bathrooms and access to hot and cold
            water. Choose the option that best suits your yatra.
          </p>
        </div>
        <div className="page-room-grid">
          <article>
            <img
              src={photo(2)}
              alt="Standard non-air-conditioned room at Suntar Bhavan"
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
            />
            <div>
              <span>Simple & airy</span>
              <h3>Standard room</h3>
              <p>A clean non-AC room for a comfortable and affordable stay.</p>
              <ul>
                <li>
                  <Fan /> Non-AC
                </li>
                <li>
                  <Bath /> Attached bathroom
                </li>
                <li>
                  <Droplets /> Hot & cold water
                </li>
              </ul>
            </div>
          </article>
          <article>
            <img
              src={photo(4)}
              alt="Deluxe air-conditioned room at Suntar Bhavan"
              width={1280}
              height={853}
              loading="lazy"
              decoding="async"
            />
            <div>
              <span>Cool & restful</span>
              <h3>Deluxe room</h3>
              <p>Air-conditioned comfort for families and guests who prefer a cooler room.</p>
              <ul>
                <li>
                  <Sparkles /> Air-conditioned
                </li>
                <li>
                  <Bath /> Attached bathroom
                </li>
                <li>
                  <Droplets /> Hot & cold water
                </li>
              </ul>
            </div>
          </article>
        </div>
        <div className="page-copy-grid">
          <article>
            <h2>Choosing a room for your Palitana yatra</h2>
            <p>
              The standard non-AC room is a practical choice for yatris who prefer a simple,
              budget-conscious stay. The deluxe AC room offers a cooler setting for families, older
              guests and visits during warmer weather. Both categories include an attached bathroom
              and access to hot and cold water.
            </p>
          </article>
          <article>
            <h2>Rooms near Shatrunjaya for every budget</h2>
            <p>
              Whether you are looking for affordable non-AC accommodation or a comfortable
              air-conditioned room near Shatrunjaya temple, Suntar Bhavan provides clean options
              suited to Jain pilgrims. The dharamshala is located on Hastgiri Road near Taleti in
              Palitana, Gujarat — convenient for early morning darshan.
            </p>
          </article>
          <article>
            <h2>Confirm before you travel</h2>
            <p>
              Room availability can vary, especially during Paryushan, Chaturmas, Kartik Purnima
              and other busy Jain yatra periods. When you enquire, share your arrival date, number
              of guests and preferred room category. Ask the team to confirm the current
              arrangement directly before making travel plans.
            </p>
          </article>
        </div>
        <div className="page-safety">
          <ShieldCheck />
          <div>
            <strong>Make a safe, direct enquiry</strong>
            <p>
              Confirm availability directly with Suntar Bhavan. Do not send advance payments to
              unverified numbers.
            </p>
          </div>
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="button button-maroon">
            <MessageCircle /> Enquire now
          </a>
        </div>
        <QuestionList
          title="Questions about rooms at Suntar Bhavan"
          intro="Clear details help you choose the right room before travelling to Palitana."
          items={roomsFaq}
        />
      </section>
      <RelatedLinks
        links={[
          {
            href: "/facilities",
            label: "See all pilgrim facilities",
            description: "Parking, temple, water, assistance and shared spaces.",
          },
          {
            href: "/gallery",
            label: "View room and property photos",
            description: "See the rooms and common areas before your visit.",
          },
          {
            href: "/visit",
            label: "Contact Suntar Bhavan directly",
            description: "Use the verified phone, WhatsApp and Palitana address.",
          },
        ]}
      />
    </PageShell>
  );
}
