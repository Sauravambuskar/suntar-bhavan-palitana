import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";

import {
  PageShell,
  QuestionList,
  RelatedLinks,
  emailAddress,
  emailHref,
  mapsEmbedHref,
  mapsHref,
  phoneDisplay,
  phoneHref,
  photo,
  whatsappHref,
} from "@/components/site-page";
import { breadcrumbSchema, faqSchema, seoHead, webPageSchema } from "@/lib/seo";

const visitFaq = [
  {
    question: "Where is Suntar Bhavan in Palitana?",
    answer:
      "The official address is Hastgiri Road, Taleti, Palitana, Gujarat 364270, India.",
  },
  {
    question: "What is the verified phone number?",
    answer:
      "The direct phone and WhatsApp number published by Suntar Bhavan is +91 92824 52502.",
  },
  {
    question: "Can I use Google Maps for directions?",
    answer:
      "Yes. Open the map link on this page to request a route from your current location to Hastgiri Road, Taleti.",
  },
  {
    question: "What should I include in an enquiry?",
    answer:
      "Share your dates, number of yatris, room preference and expected arrival time so the team can respond clearly.",
  },
];

export const Route = createFileRoute("/visit")({
  head: () => ({
    ...seoHead({
      title: "Suntar Bhavan Address & Contact | Palitana",
      description:
        "Find Suntar Bhavan on Hastgiri Road near Taleti, Palitana. Open the map or use the verified phone, email and WhatsApp to enquire directly.",
      path: "/visit",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Visit & Contact", path: "/visit" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          webPageSchema({
            title: "Suntar Bhavan Address & Contact | Palitana",
            description:
              "Verified address, map, phone, email and WhatsApp contact details for Suntar Bhavan in Palitana.",
            path: "/visit",
            type: "ContactPage",
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqSchema(visitFaq)),
      },
    ],
  }),
  component: VisitPage,
});

function VisitPage() {
  return (
    <PageShell
      kicker="Plan your stay"
      title="We look forward to welcoming you."
      copy="Find us near Taleti on Hastgiri Road and confirm your stay directly before travelling."
      image={photo(3)}
    >
      <section className="page-section section-shell visit-page-grid">
        <div className="visit-details">
          <img src="/images/suntar-bhavan-mark.png" alt="" width={256} height={280} />
          <p className="section-kicker">Suntar Bhavan</p>
          <h2>At the foot of the sacred hills.</h2>
          <p className="visit-address">
            <MapPin /> Hastgiri Road, Taleti
            <br />
            Palitana, Gujarat 364270
          </p>
          <div className="visit-direct-contact">
            <a href={phoneHref}>
              <Phone />
              <span>
                <small>Phone</small>
                {phoneDisplay}
              </span>
            </a>
            <a href={emailHref}>
              <Mail />
              <span>
                <small>Email</small>
                {emailAddress}
              </span>
            </a>
          </div>
          <div className="visit-page-actions">
            <a href={mapsHref} target="_blank" rel="noreferrer" className="button button-maroon">
              Open Google Maps <ArrowRight />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="button button-outline"
            >
              <MessageCircle /> WhatsApp enquiry
            </a>
          </div>
        </div>
        <div className="visit-page-map">
          <iframe
            src={mapsEmbedHref}
            title="Map showing Suntar Bhavan, Hastgiri Road, Taleti, Palitana"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={mapsHref} target="_blank" rel="noreferrer">
            <MapPin /> Open larger map <ArrowRight />
          </a>
        </div>
        <div className="page-safety compact">
          <ShieldCheck />
          <div>
            <strong>Book safely</strong>
            <p>Use only verified contact details and confirm before making any payment.</p>
          </div>
        </div>
      </section>
      <section className="visit-planning section-shell" aria-labelledby="arrival-title">
        <div>
          <p className="section-kicker">Before you arrive</p>
          <h2 id="arrival-title">Plan a smoother arrival in Palitana.</h2>
        </div>
        <div className="prose-copy">
          <p>
            Suntar Bhavan is located on Hastgiri Road near Taleti, Palitana, Gujarat 364270. Use the
            map above for the latest route from your starting point and share the full address with
            your driver. If you are arriving early or with a group, contact the property in advance
            so the team knows when to expect you.
          </p>
          <p>
            When enquiring, mention your travel dates, number of yatris and whether you prefer an AC
            or non-AC room. You can also ask about the current Jain Bhojanshala service for your
            arrival day. Confirm all details using the phone number, email or WhatsApp link shown on
            this website.
          </p>
          <p>
            Palitana is well connected by road from Ahmedabad (about 215 km), Bhavnagar (50 km)
            and other cities in Gujarat. The nearest railway station is Palitana Junction. If you
            are arriving by train or bus, share your expected arrival time with the Suntar Bhavan
            team. During Paryushan, Chaturmas and other busy Jain festival periods, confirming your
            dharamshala stay in advance is essential as rooms in Palitana fill quickly.
          </p>
        </div>
      </section>
      <section className="section-shell visit-questions">
        <QuestionList
          title="Contact and arrival questions"
          items={visitFaq}
        />
      </section>
      <RelatedLinks
        links={[
          {
            href: "/rooms",
            label: "Compare room options",
            description: "Choose between AC and non-AC accommodation.",
          },
          {
            href: "/bhojanshala",
            label: "Plan Jain meal timings",
            description: "Review Navkarshi, lunch and Chovihar information.",
          },
          {
            href: "/gallery",
            label: "See the property",
            description: "View rooms and shared spaces before travelling.",
          },
        ]}
      />
    </PageShell>
  );
}
