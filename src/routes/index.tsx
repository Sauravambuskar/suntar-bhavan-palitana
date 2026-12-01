import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Bath,
  BedDouble,
  Car,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Droplets,
  Fan,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  ContactRail,
  QuestionList,
  emailAddress,
  emailHref,
  mapsEmbedHref,
  mapsHref,
  phoneDisplay,
  phoneHref,
  whatsappHref,
} from "@/components/site-page";
import { businessId, faqSchema, seoHead, siteUrl, webPageSchema, websiteId } from "@/lib/seo";

const photo = (number: number) => `/images/suntar-photo-${number}.jpg`;

const homeFaq = [
  {
    question: "What is Suntar Bhavan in Palitana?",
    answer:
      "Suntar Bhavan is a Jain dharamshala located on Hastgiri Road near Taleti in Palitana, Gujarat. It offers AC and non-AC rooms, a Jain Bhojanshala serving Navkarshi, lunch and Chovihar, a temple, free parking and other pilgrim-friendly facilities for yatris visiting the Shatrunjaya hills.",
  },
  {
    question: "Where is Suntar Bhavan located in Palitana?",
    answer:
      "Suntar Bhavan is located at Hastgiri Road, Taleti, Palitana, Gujarat 364270, India — close to the base of the Shatrunjaya temple hills. It is easy to reach from Palitana town and convenient for yatris planning an early morning darshan.",
  },
  {
    question: "Which is the best dharamshala in Palitana near Taleti?",
    answer:
      "Suntar Bhavan is a well-maintained Jain dharamshala near Taleti in Palitana offering clean rooms with attached bathrooms, Jain Bhojanshala, temple, free parking and luggage assistance — a practical choice for families, individual yatris and sanghs visiting Shatrunjaya.",
  },
  {
    question: "Does Suntar Bhavan have AC rooms?",
    answer:
      "Yes. Suntar Bhavan offers both AC (deluxe) and non-AC (standard) rooms. Both categories include attached bathrooms and hot and cold water. Contact the property directly to check room availability for your travel dates.",
  },
  {
    question: "Is Jain food available at Suntar Bhavan?",
    answer:
      "Yes. Suntar Bhavan has a Jain Bhojanshala that serves satvik meals at fixed timings: Navkarshi up to 9:15 AM, lunch from 12:00 PM to 1:15 PM, and Chovihar from 5:00 PM until sunset. Meals are available for a nominal per-plate contribution.",
  },
  {
    question: "How do I book a room at Suntar Bhavan, Palitana?",
    answer:
      "You can enquire directly by calling +91 92824 52502 or by sending a WhatsApp message. Share your arrival date, number of guests and room preference. Do not send advance payments to unverified numbers.",
  },
  {
    question: "Is Suntar Bhavan suitable during Paryushan and Chaturmas?",
    answer:
      "Yes. Suntar Bhavan welcomes yatris during Paryushan, Chaturmas, Kartik Purnima and other Jain festivals. Rooms fill quickly during these periods, so please enquire well in advance to confirm availability.",
  },
  {
    question: "What facilities are available at Suntar Bhavan?",
    answer:
      "Suntar Bhavan provides AC and non-AC rooms with attached bathrooms, 24-hour hot and cold water, Jain Bhojanshala, an in-house temple, free parking, luggage assistance and a peaceful pilgrim environment.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...seoHead({
      title: "Jain Dharamshala in Palitana | Suntar Bhavan",
      description:
        "Stay at Suntar Bhavan, a Jain dharamshala near Taleti, Palitana with AC and non-AC rooms, Bhojanshala, temple and parking. Enquire directly.",
      path: "/",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["LodgingBusiness", "LocalBusiness"],
              "@id": businessId,
              name: "Suntar Bhavan",
              alternateName: [
                "Suntar Bhavan Palitana",
                "સુંતર ભવન, પાલીતાણા",
                "सुंतर भवन पालीताना",
                "Suntar Bhavan Jain Dharamshala",
                "Suntar Bhavan Dharamshala Palitana",
              ],
              url: siteUrl,
              image: `${siteUrl}/images/suntar-photo-3.jpg`,
              logo: `${siteUrl}/images/suntar-bhavan-mark.png`,
              description:
                "A peaceful Jain dharamshala offering rooms, Jain meals and pilgrim-friendly facilities near Taleti in Palitana.",
              mainEntityOfPage: `${siteUrl}/`,
              foundingDate: "2021",
              telephone: "+91-92824-52502",
              email: "sk6539985@gmail.com",
              priceRange: "₹",
              currenciesAccepted: "INR",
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
              hasMap:
                "https://www.google.com/maps/search/?api=1&query=Hastgiri+Road+Taleti+Palitana+Gujarat+364270",
              areaServed: {
                "@type": "City",
                name: "Palitana",
                containedInPlace: { "@type": "State", name: "Gujarat" },
              },
              amenityFeature: [
                "AC and non-AC rooms",
                "Attached bathrooms",
                "Jain Bhojanshala",
                "Temple",
                "Free parking",
                "Hot and cold water",
              ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
              additionalType: "https://schema.org/LodgingBusiness",
              knowsLanguage: ["en", "hi", "gu"],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-92824-52502",
                contactType: "reservations",
                availableLanguage: ["English", "Hindi", "Gujarati"],
                url: `${siteUrl}/visit`,
              },
            },
            {
              "@type": "WebSite",
              "@id": websiteId,
              url: siteUrl,
              name: "Suntar Bhavan",
              inLanguage: "en-IN",
              publisher: { "@id": businessId },
            },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          webPageSchema({
            title: "Jain Dharamshala in Palitana | Suntar Bhavan",
            description:
              "Suntar Bhavan is a Jain dharamshala near Taleti in Palitana with rooms, Jain meals and pilgrim-friendly facilities.",
            path: "/",
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqSchema(homeFaq)),
      },
    ],
  }),
  component: Index,
});

const slides = [
  {
    src: photo(3),
    title: "A peaceful beginning to your Palitana yatra.",
    copy: "Clean rooms, Jain bhojan and heartfelt seva at the foot of Shatrunjaya.",
  },
  {
    src: photo(1),
    title: "Rest well. Rise ready for darshan.",
    copy: "A calm, pilgrim-first stay on Hastgiri Road, close to Taleti.",
  },
  {
    src: photo(7),
    title: "Space for sangh, family and celebration.",
    copy: "Welcoming courtyards and halls for moments shared together.",
  },
  {
    src: photo(5),
    title: "Simple comforts, thoughtfully cared for.",
    copy: "Indoor seating, luggage assistance and warm hospitality throughout your stay.",
  },
];

const services = [
  { icon: BedDouble, title: "AC & non-AC rooms", text: "Comfortable options for every yatri." },
  { icon: Bath, title: "Attached bathrooms", text: "Clean, private and convenient." },
  { icon: Droplets, title: "24-hour water", text: "Hot and cold water available." },
  { icon: UtensilsCrossed, title: "Jain Bhojanshala", text: "Fresh meals at fixed timings." },
  { icon: Landmark, title: "Temple", text: "A quiet space for prayer and reflection." },
  { icon: Car, title: "Free parking", text: "Easy access for families and sanghs." },
  { icon: HeartHandshake, title: "Luggage assistance", text: "Helpful support when you arrive." },
  { icon: ShieldCheck, title: "Safe & peaceful", text: "A respectful pilgrim environment." },
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="brand" aria-label="Suntar Bhavan home">
      <img
        src="/images/suntar-bhavan-mark.png"
        alt=""
        className="brand-mark"
        width={256}
        height={280}
      />
      <span>
        <strong className={light ? "text-white" : "text-maroon"}>Suntar Bhavan</strong>
        <small className={light ? "text-white/70" : "text-muted-foreground"}>
          Palitana · Since 2021
        </small>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Stay", "/rooms"],
    ["Bhojanshala", "/bhojanshala"],
    ["Facilities", "/facilities"],
    ["Gallery", "/gallery"],
    ["Visit", "/visit"],
  ];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a href={whatsappHref} target="_blank" rel="noreferrer" className="header-cta">
        <MessageCircle size={18} /> Enquire
      </a>
      <button
        className="menu-button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
        aria-expanded={open}
      >
        <Menu />
      </button>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-head">
          <Brand light />
          <button onClick={() => setOpen(false)} aria-label="Close navigation">
            <X />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {links.map(([label, href], index) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>
              {label}
              <ArrowRight />
            </a>
          ))}
        </nav>
        <a href={whatsappHref} target="_blank" rel="noreferrer" className="mobile-whatsapp">
          <MessageCircle /> WhatsApp enquiry
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, []);
  const go = (next: number) => setActive((next + slides.length) % slides.length);

  return (
    <section id="home" className="hero" aria-roledescription="carousel">
      {slides.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt=""
          className={`hero-image ${index === active ? "is-active" : ""}`}
          aria-hidden={index !== active}
          width={1280}
          height={index === 0 ? 622 : index === 1 ? 758 : 853}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "low"}
          decoding="async"
        />
      ))}
      <div className="hero-overlay" />
      <div className="hero-content" key={active}>
        <p className="hero-kicker">
          <Sparkles size={16} /> સુનતર ભવન · પાલીતાણા
        </p>
        <h1>Jain Dharamshala in Palitana for a peaceful yatra.</h1>
        <p className="hero-copy">
          {slides[active].title} {slides[active].copy}
        </p>
        <div className="hero-actions">
          <a href={whatsappHref} target="_blank" rel="noreferrer" className="button button-gold">
            <MessageCircle size={19} /> Enquire on WhatsApp
          </a>
          <a href="/rooms" className="button button-ghost">
            Explore the stay <ArrowDown size={18} />
          </a>
        </div>
      </div>
      <div className="slider-controls">
        <button onClick={() => go(active - 1)} aria-label="Previous image">
          <ChevronLeft />
        </button>
        <span>
          <strong>0{active + 1}</strong> / 0{slides.length}
        </span>
        <button onClick={() => go(active + 1)} aria-label="Next image">
          <ChevronRight />
        </button>
      </div>
      <div className="hero-location">
        <MapPin size={18} /> Hastgiri Road, Taleti, Palitana
      </div>
    </section>
  );
}

const welcomeImages = [
  { src: photo(10), alt: "Suntar Bhavan courtyard in Palitana" },
  { src: photo(7), alt: "Suntar Bhavan gathering courtyard" },
  { src: photo(1), alt: "Suntar Bhavan exterior and entrance" },
];

function WelcomeCarousel() {
  const [active, setActive] = useState(0);
  const dragStart = useRef<number | null>(null);
  const go = (next: number) => setActive((next + welcomeImages.length) % welcomeImages.length);

  return (
    <div className="welcome-visual">
      <div
        className="welcome-slider"
        onPointerDown={(event) => {
          dragStart.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          if (dragStart.current === null) return;
          const distance = event.clientX - dragStart.current;
          if (Math.abs(distance) > 45) go(active + (distance < 0 ? 1 : -1));
          dragStart.current = null;
        }}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
        aria-roledescription="carousel"
        aria-label="Suntar Bhavan property photos"
      >
        <div
          className="welcome-slider-track"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {welcomeImages.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              draggable={false}
              aria-hidden={index !== active}
              width={index === 0 ? 927 : index === 1 ? 1280 : 829}
              height={index === 0 ? 772 : index === 1 ? 853 : 758}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
        <div className="welcome-slider-controls">
          <button onClick={() => go(active - 1)} aria-label="Previous property image">
            <ChevronLeft />
          </button>
          <div className="welcome-slider-dots">
            {welcomeImages.map((image, index) => (
              <button
                key={image.src}
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
                aria-label={`Show property image ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
              />
            ))}
          </div>
          <button onClick={() => go(active + 1)} aria-label="Next property image">
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="since-card">
        <strong>2021</strong>
        <span>
          Welcoming yatris
          <br />
          in Palitana
        </span>
      </div>
    </div>
  );
}

function Index() {
  return (
    <main>
      <Header />
      <Hero />

      <section className="welcome-section">
        <div className="welcome section-shell">
          <div className="welcome-copy">
            <p className="section-kicker">Jai Jinendra</p>
            <h2>A home for pilgrims, close to the sacred hills.</h2>
            <p>
              Established in 2021, Suntar Bhavan offers a clean, peaceful and affordable stay for
              yatris visiting Palitana. From Navkarshi to Chovihar, every detail is kept simple so
              your attention can stay on the yatra.
            </p>
            <div className="welcome-signoff">
              <img src="/images/suntar-bhavan-mark.png" alt="" width={256} height={280} />
              <span>
                <strong>Seva with warmth</strong>
                <small>For every yatri, every day</small>
              </span>
            </div>
          </div>
          <WelcomeCarousel />
        </div>
      </section>

      <section className="local-intro-section">
        <div className="section-shell local-intro-grid">
          <div>
            <p className="section-kicker">Stay near Taleti</p>
            <h2>A practical base for your Shatrunjaya yatra.</h2>
          </div>
          <div className="prose-copy">
            <p>
              Suntar Bhavan is a Jain dharamshala on Hastgiri Road near Taleti in Palitana, Gujarat.
              The location is suited to yatris planning an early start for Shatrunjaya darshan and
              to families who want rooms, Jain meals and essential facilities in one peaceful place.
            </p>
            <p>
              Choose between <a href="/rooms">AC and non-AC rooms in Palitana</a>, check the current{" "}
              <a href="/bhojanshala">Navkarshi, lunch and Chovihar timings</a>, and review the{" "}
              <a href="/facilities">facilities available for pilgrims</a>. Availability can change
              during busy yatra and festival periods, so please call or WhatsApp before travelling.
            </p>
            <p>
              For the verified phone number, address and map, use our
              <a href="/visit"> Suntar Bhavan contact and directions page</a>. Direct confirmation
              helps you plan your stay safely and avoids unverified third-party payment requests.
            </p>
          </div>
        </div>
      </section>

      <section id="rooms" className="rooms-section">
        <div className="section-shell">
          <div className="section-heading split-heading">
            <div>
              <p className="section-kicker">Rest comfortably</p>
              <h2>Rooms made for a peaceful pause.</h2>
            </div>
            <p>
              Clean, practical accommodation with attached bathrooms and the essentials a pilgrim
              needs.
            </p>
          </div>
          <div className="room-grid">
            <article className="room-card">
              <img
                src={photo(2)}
                alt="Standard non-AC room at Suntar Bhavan"
                width={1280}
                height={960}
                loading="lazy"
                decoding="async"
              />
              <div className="room-info">
                <div>
                  <span>Simple & airy</span>
                  <h3>Standard room</h3>
                </div>
                <ul>
                  <li>
                    <Fan /> Non-AC
                  </li>
                  <li>
                    <Bath /> Attached bath
                  </li>
                </ul>
              </div>
            </article>
            <article className="room-card room-card-offset">
              <img
                src={photo(4)}
                alt="Deluxe air-conditioned room at Suntar Bhavan"
                width={1280}
                height={853}
                loading="lazy"
                decoding="async"
              />
              <div className="room-info">
                <div>
                  <span>Cool & comfortable</span>
                  <h3>Deluxe room</h3>
                </div>
                <ul>
                  <li>
                    <Sparkles /> Air-conditioned
                  </li>
                  <li>
                    <Bath /> Attached bath
                  </li>
                </ul>
              </div>
            </article>
          </div>
          <div className="direct-note">
            <ShieldCheck />
            <span>
              <strong>Book directly and safely.</strong> Beware of unverified numbers requesting
              advance payment.
            </span>
          </div>
        </div>
      </section>

      <section id="bhojanshala" className="dining-section">
        <div className="dining-image">
          <img
            src={photo(6)}
            alt="Jain Bhojanshala dining area at Suntar Bhavan"
            width={1280}
            height={960}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="dining-content">
          <p className="section-kicker light">Jain Bhojanshala</p>
          <h2>Fresh, satvik meals at the right time.</h2>
          <p>Simple Jain food is served at fixed timings for a nominal per-plate contribution.</p>
          <div className="meal-times">
            <div>
              <Clock3 />
              <span>
                Navkarshi<small>Up to 9:15 AM</small>
              </span>
            </div>
            <div>
              <Clock3 />
              <span>
                Lunch<small>12:00 – 1:15 PM</small>
              </span>
            </div>
            <div>
              <Clock3 />
              <span>
                Chovihar<small>5:00 PM – sunset</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="facilities" className="facilities section-shell">
        <div className="section-heading centered">
          <p className="section-kicker">Everything that matters</p>
          <h2>Thoughtful facilities for an easier yatra.</h2>
        </div>
        <div className="facility-grid">
          {services.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="gallery-section">
        <div className="section-shell gallery-heading">
          <div>
            <p className="section-kicker">A closer look</p>
            <h2>See Suntar Bhavan.</h2>
          </div>
          <p>Rooms, gathering spaces and quiet corners prepared with care.</p>
        </div>
        <div className="gallery-grid">
          {[7, 8, 9, 5, 1].map((number, index) => (
            <figure key={number} className={`gallery-item gallery-item-${index + 1}`}>
              <img
                src={photo(number)}
                alt={`Suntar Bhavan property view ${index + 1}`}
                loading="lazy"
                width={number === 1 ? 829 : 1280}
                height={number === 1 ? 758 : number === 9 ? 960 : 853}
                decoding="async"
              />
            </figure>
          ))}
        </div>
      </section>

      <section id="visit" className="visit-section">
        <div className="visit-layout section-shell">
          <div className="visit-map-card">
            <iframe
              src={mapsEmbedHref}
              title="Map showing Suntar Bhavan, Hastgiri Road, Taleti, Palitana"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={mapsHref} target="_blank" rel="noreferrer">
              <MapPin /> Open full map <ArrowRight />
            </a>
          </div>
          <div className="visit-card">
            <img
              src="/images/suntar-bhavan-mark.png"
              alt=""
              width={256}
              height={280}
              loading="lazy"
            />
            <p className="section-kicker">Plan your stay</p>
            <h2>We look forward to welcoming you.</h2>
            <p className="address">
              <MapPin /> Hastgiri Road, Taleti,
              <br />
              Palitana, Gujarat 364270
            </p>
            <div className="visit-contact-list">
              <a href={phoneHref}>
                <Phone />{" "}
                <span>
                  <small>Call us</small>
                  {phoneDisplay}
                </span>
              </a>
              <a href={emailHref}>
                <Mail />{" "}
                <span>
                  <small>Email us</small>
                  {emailAddress}
                </span>
              </a>
            </div>
            <div className="visit-actions">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="button button-maroon"
              >
                <MessageCircle /> WhatsApp enquiry
              </a>
              <a href="/visit" className="text-link">
                View contact page <ArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="local-intro-section">
        <div className="section-shell local-intro-grid">
          <div>
            <p className="section-kicker">Plan your Palitana yatra</p>
            <h2>Staying near Shatrunjaya — what every yatri should know.</h2>
          </div>
          <div className="prose-copy">
            <p>
              Palitana in Gujarat's Bhavnagar district is one of the holiest Jain pilgrimage
              destinations in India. The sacred Shatrunjaya hills hold over 800 temples, and
              thousands of yatris visit each year for darshan — especially during Paryushan,
              Chaturmas, Kartik Purnima and other Jain festivals. Choosing the right dharamshala
              near Taleti makes the pilgrimage smoother and more focused.
            </p>
            <p>
              Suntar Bhavan is a Jain dharamshala on Hastgiri Road, close to the Taleti base of
              Shatrunjaya. The property provides{" "}
              <a href="/rooms">clean AC and non-AC rooms with attached bathrooms</a>,{" "}
              <a href="/bhojanshala">fresh satvik Jain meals at the Bhojanshala</a>, a temple for
              prayer, free parking and luggage assistance. Families, individual yatris and sanghs
              looking for affordable accommodation in Palitana can confirm availability directly
              by calling or sending a WhatsApp enquiry.
            </p>
            <p>
              Whether you are visiting Palitana for the first time or returning for another
              Shatrunjaya darshan, it helps to{" "}
              <a href="/visit">confirm your stay and check directions</a> before travelling.
              Room demand increases sharply during festival periods — early enquiry is recommended.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <QuestionList
          title="Common questions about staying in Palitana"
          intro="Answers for yatris planning a stay at Suntar Bhavan near Shatrunjaya."
          items={homeFaq}
        />
      </section>

      <footer className="footer">
        <div className="footer-main section-shell">
          <div>
            <Brand light />
            <p>A peaceful Jain stay near the sacred Shatrunjaya hills.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="/rooms">Rooms</a>
            <a href="/bhojanshala">Bhojanshala</a>
            <a href="/facilities">Facilities</a>
            <a href="/gallery">Gallery</a>
            <a href="/about">About us</a>
          </div>
          <div>
            <h3>Visit</h3>
            <p>
              Hastgiri Road, Taleti
              <br />
              Palitana, Gujarat 364270
            </p>
            <a href="/visit">Directions and details</a>
          </div>
          <div className="footer-contact">
            <h3>Contact</h3>
            <a href={phoneHref}>
              <Phone /> <span>{phoneDisplay}</span>
            </a>
            <a href={emailHref}>
              <Mail /> <span>{emailAddress}</span>
            </a>
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle /> <span>WhatsApp enquiry</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom section-shell">
          <span>© {new Date().getFullYear()} Suntar Bhavan, Palitana</span>
          <span>
            <a href="/privacy">Privacy</a> · Jai Jinendra
          </span>
        </div>
      </footer>

      <ContactRail />
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Enquire on WhatsApp"
      >
        <MessageCircle />
        <span>WhatsApp</span>
      </a>
    </main>
  );
}
