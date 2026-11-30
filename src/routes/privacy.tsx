import { createFileRoute } from "@tanstack/react-router";

import { PageShell, emailAddress, emailHref, photo } from "@/components/site-page";
import { breadcrumbSchema, seoHead, webPageSchema } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    ...seoHead({
      title: "Privacy Policy | Suntar Bhavan",
      description:
        "Read how the Suntar Bhavan website handles enquiries, external links and basic technical information when you browse the site.",
      path: "/privacy",
      noIndex: true,
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          webPageSchema({
            title: "Privacy Policy | Suntar Bhavan",
            description: "Privacy information for visitors to the Suntar Bhavan website.",
            path: "/privacy",
          }),
        ),
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell
      kicker="Privacy"
      title="Straightforward information about this website."
      copy="What happens when you browse the site or choose to contact Suntar Bhavan through an external service."
      image={photo(5)}
    >
      <section className="page-section section-shell policy-copy">
        <p className="section-kicker">Last updated 30 November 2026</p>
        <h2>Privacy policy</h2>
        <p>
          This website does not provide account registration, an online booking form or an online
          payment facility. Suntar Bhavan does not use the website to ask for card or banking
          details.
        </p>
        <h3>Direct enquiries</h3>
        <p>
          If you call, email or use the WhatsApp link, you choose to share information directly
          through your phone, email provider or WhatsApp. That information may include your name,
          contact details, travel dates and accommodation requirements. It is used to respond to
          your enquiry and help arrange your stay.
        </p>
        <h3>Maps and external services</h3>
        <p>
          The website embeds Google Maps and links to Google Maps and WhatsApp. Those services may
          process technical or account information under their own privacy policies when you load or
          open them. Links to external services are clearly identified.
        </p>
        <h3>Technical information</h3>
        <p>
          The hosting provider may process standard request information, such as an IP address,
          browser type, requested page and timestamp, to deliver and protect the website. This site
          does not include a third-party advertising tracker or a website analytics script.
        </p>
        <h3>Questions</h3>
        <p>
          For a privacy question related to this website, email
          <a href={emailHref}> {emailAddress}</a>.
        </p>
      </section>
    </PageShell>
  );
}
