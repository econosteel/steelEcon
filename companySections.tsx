import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Truck,
  Layers,
  Scissors,
} from "lucide-react";
import { company } from "./companyData";

type OpenQuote = (product?: string) => void;

function SectionTag({ number, children, light = false }: { number: string; children: string; light?: boolean }) {
  return (
    <div className={`section-label${light ? " section-label-light" : ""}`}>
      <span className="label-rule" aria-hidden="true" />
      <span className="label-number">{number} /</span>
      <span>{children}</span>
    </div>
  );
}

export function ServicesSection({ openQuote }: { openQuote: OpenQuote }) {
  const services = [
    {
      number: "01",
      icon: Scissors,
      title: "CUT, SHEAR & PUNCH",
      description:
        "In-house processing prepares material to your specifications, with drilling also available by quote.",
      items: [
        "Shear flat bar up to 300 × 10 mm",
        "Shear angle up to 100 × 100 × 6 mm",
        "Shear round & square bar up to 24 mm",
        "Punch up to 26 mm into 10 mm plate",
      ],
      action: "ASK ABOUT CUTTING & PREP",
      quoteTopic: "Cutting, drilling or shearing",
    },
    {
      number: "02",
      icon: Layers,
      title: "PLATES & BRACKETS",
      description:
        "Custom-made and pre-cut steel plates in a variety of shapes, sizes and thicknesses, with popular sizes in stock.",
      items: [
        "Base plates and road plates",
        "Angle bracket connectors",
        "Channel & rail connectors",
        "Pre-punched plates & brackets",
      ],
      action: "QUOTE A CUSTOM PLATE",
      quoteTopic: "Custom plates & brackets",
    },
    {
      number: "03",
      icon: Truck,
      title: "DELIVERY & SOURCING",
      description:
        "Material can be delivered by Econo-Steel trucks. Country deliveries and sourcing outside standard stock can be arranged.",
      items: [
        "Local truck delivery available for a fee",
        "Country delivery can be arranged",
        "Local & international supplier network",
        "Pick-up by arrangement — call ahead",
      ],
      action: "ASK ABOUT DELIVERY",
      quoteTopic: "Delivery or pick-up",
    },
  ];

  return (
    <section className="services-section section-pad" id="services" aria-labelledby="services-title">
      <div className="shell">
        <div className="section-heading services-heading reveal">
          <div>
            <SectionTag number="03">THE MORDIALLOC SERVICE CENTRE</SectionTag>
            <h2 id="services-title">CUT TO SIZE.<br />READY TO BUILD.</h2>
          </div>
          <p className="heading-description">
            Trading from Mordialloc since {company.founded}, Econo Steel is an independent steel and metal
            distribution service centre — supplying trade, direct-to-public, wholesale and specialised orders.
          </p>
        </div>

        <div className="service-cards">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card reveal" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">{service.number} /</span>
                  <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-list">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button className="text-link service-link" type="button" onClick={() => openQuote(service.quoteTopic)}>
                  {service.action} <ArrowRight size={16} />
                </button>
              </article>
            );
          })}
        </div>

        <div className="stock-range-bar reveal">
          <div className="stock-range-stats">
            <div>
              <span>SHEET & COIL RANGE</span>
              <strong>0.55 mm – 50+ mm</strong>
            </div>
            <div>
              <span>ROUND BAR DIAMETERS</span>
              <strong>5 mm – 400+ mm</strong>
            </div>
            <div>
              <span>WHO WE SUPPLY</span>
              <strong>Trade, builders & handymen</strong>
            </div>
          </div>
          <a className="text-link" href={company.servicesUrl} target="_blank" rel="noreferrer">
            OFFICIAL SERVICE LIST <ArrowUpRight size={16} />
          </a>
        </div>
        <p className="range-disclaimer">Published processing and stock ranges from econosteel.com; contact the team to confirm availability for your job.</p>
      </div>
    </section>
  );
}

export function ContactSection({ openQuote }: { openQuote: OpenQuote }) {
  return (
    <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="section-heading contact-heading reveal">
          <div>
            <SectionTag number="06" light>VISIT, CALL OR EMAIL</SectionTag>
            <h2 id="contact-title">FIND US IN<br />MORDIALLOC.</h2>
          </div>
          <p className="heading-description contact-intro">
            Based in Melbourne’s south-east, neighbouring Braeside — approximately 25 km from Melbourne, with
            good access to Nepean Highway and Boundary Road.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-details reveal">
            <div className="contact-card contact-address-card">
              <MapPin size={21} strokeWidth={1.7} aria-hidden="true" />
              <div>
                <span className="contact-label">STEEL YARD & OFFICE</span>
                <a className="contact-address" href={company.mapsUrl} target="_blank" rel="noreferrer">
                  <strong>{company.street}</strong>
                  <span>{company.locality}</span>
                  <small>Australia</small>
                </a>
              </div>
            </div>

            <div className="contact-two-col">
              <div className="contact-card">
                <Phone size={20} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <span className="contact-label">PHONE</span>
                  <a className="contact-value" href={company.phoneHref}>{company.phoneDisplay}</a>
                  <small>International: {company.phoneIntl}</small>
                </div>
              </div>
              <div className="contact-card">
                <Clock size={20} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <span className="contact-label">OPERATING HOURS</span>
                  <strong className="contact-value">{company.hours}</strong>
                  <small>Call ahead to confirm days & book pick-up</small>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <Mail size={20} strokeWidth={1.7} aria-hidden="true" />
              <div>
                <span className="contact-label">EMAIL</span>
                <a className="contact-value contact-email" href={`mailto:${company.email}`}>{company.email}</a>
                <small>Quotes, enquiries & special orders</small>
              </div>
            </div>

            <div className="contact-buttons">
              <a className="button button-orange" href={company.phoneHref}>
                CALL THE YARD <Phone size={17} />
              </a>
              <button className="button button-outline" type="button" onClick={() => openQuote()}>
                REQUEST A QUOTE <ArrowUpRight size={18} />
              </button>
            </div>
          </div>

          <div className="contact-map-wrap reveal">
            <iframe
              className="contact-map"
              src={company.mapEmbedUrl}
              title="Google Map showing Econo Steel at 9-13 Lamana Road, Mordialloc"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="map-caption">
              <div>
                <span>APPROX. 25 KM FROM MELBOURNE</span>
                <strong>Mordialloc · South-East Melbourne</strong>
              </div>
              <a href={company.mapsUrl} target="_blank" rel="noreferrer">
                DIRECTIONS <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>

        <div className="social-strip reveal">
          <span>FOLLOW & SHOP ECONO STEEL</span>
          <div>
            {company.social.map((item) => (
              <a href={item.href} key={item.label} target="_blank" rel="noreferrer">
                {item.label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
