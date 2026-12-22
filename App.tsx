import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { company, rangeItems } from "./companyData";
import { ContactSection, ServicesSection } from "./companySections";

const quoteRecipient = import.meta.env.VITE_QUOTE_EMAIL?.trim() || company.email;

const navigation = [
  { label: "Why Econo-steel", href: "#why-us" },
  { label: "Our steel", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const benefits = [
  {
    number: "01",
    title: "MELBOURNE SINCE 1999",
    description:
      "An independent ferrous metal distribution service centre trading from Mordialloc since 1999.",
  },
  {
    number: "02",
    title: "TRADE, PUBLIC & WHOLESALE",
    description:
      "Direct-to-public, trade, wholesale and specialised steel sales — from builders and industry to handymen.",
  },
  {
    number: "03",
    title: "IN-HOUSE PROCESSING",
    description:
      "Cutting, shearing, punching and preparation to your specifications, so material arrives ready for your project.",
  },
];

const products = [
  {
    number: "01",
    name: "Structural beams",
    description: "Universal beams, channels & angles",
    image: "/images/structural-beams.jpg",
    imageAlt: "Structural steel I-beams stacked in a warehouse",
    price: "$36",
    unit: "per lineal mt",
  },
  {
    number: "02",
    name: "Steel tubing",
    description: "RHS, SHS & circular steel pipe",
    image: "/images/steel-tubing.jpg",
    imageAlt: "Neatly stacked rectangular steel tubing",
    price: "$6",
    unit: "lineal mt",
  },
  {
    number: "03",
    name: "Steel plate",
    description: "Plate, sheet, coil & checker plate",
    image: "/images/steel-plate.jpg",
    imageAlt: "A stack of thick steel plates",
    price: "$39",
    unit: "per sheet",
  },
];

const quoteOptions = [
  "Not sure yet",
  ...products.map((product) => product.name),
  ...rangeItems.map((item) => item.title),
  "Custom plates & brackets",
  "Cutting, drilling or shearing",
  "Delivery or pick-up",
  "Something else",
];

const testimonials = [
  {
    quote:
      "Good people, good steel, and no runaround. They make getting what we need one less thing to worry about.",
    name: "MARCUS R.",
    role: "GENERAL CONTRACTOR",
  },
  {
    quote:
      "Whether it's a big order or a small repair, having a team that understands the job makes all the difference.",
    name: "DANIELLE T.",
    role: "FABRICATOR",
  },
  {
    quote:
      "Straightforward from the first conversation. That's the kind of supplier you want in your corner.",
    name: "JOE M.",
    role: "INDEPENDENT BUILDER",
  },
];

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#top" aria-label="Econo-steel home" onClick={onClick}>
      <svg className="brand-symbol" viewBox="0 0 38 38" aria-hidden="true">
        <path d="M2 2h34l-5.2 7H10v6h18l-5.2 7H10v6h26l-5.2 7H2V2Z" />
      </svg>
      <span>
        ECONO<span className="brand-hyphen">-</span>STEEL<span className="brand-dot">.</span>
      </span>
    </a>
  );
}

function SectionLabel({
  number,
  children,
  light = false,
}: {
  number?: string;
  children: string;
  light?: boolean;
}) {
  return (
    <div className={`section-label${light ? " section-label-light" : ""}`}>
      <span className="label-rule" aria-hidden="true" />
      {number && <span className="label-number">{number} /</span>}
      <span>{children}</span>
    </div>
  );
}

function QuoteDialog({
  initialProduct,
  onClose,
}: {
  initialProduct: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const draftHeadingRef = useRef<HTMLHeadingElement>(null);
  const [draftUrl, setDraftUrl] = useState("");
  const [requestText, setRequestText] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => nameRef.current?.focus(), 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  useEffect(() => {
    if (draftUrl) draftHeadingRef.current?.focus();
  }, [draftUrl]);

  const createDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const material = String(formData.get("material") || "");
    const details = String(formData.get("details") || "").trim();
    const body = `Hello Econo-steel,\n\nI'd like a quote for my project.\n\nName: ${name}\nEmail: ${email}\nMaterial: ${material}\n\nProject details:\n${details}\n\nThank you!`;
    const subject = `Steel quote request: ${material}`;
    const url = `mailto:${encodeURI(quoteRecipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setRequestText(body);
    setDraftUrl(url);
    const link = document.createElement("a");
    link.href = url;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const copyRequest = async () => {
    try {
      await navigator.clipboard.writeText(requestText);
      setCopyMessage("Request copied to clipboard.");
    } catch {
      setCopyMessage("Select the request text above to copy it.");
    }
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="quote-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        ref={dialogRef}
      >
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close quote form">
          <X size={22} strokeWidth={1.8} />
        </button>
        <SectionLabel>LET'S GET TO WORK</SectionLabel>
        {!draftUrl ? (
          <>
            <h2 id="quote-title">TELL US WHAT YOU'RE BUILDING.</h2>
            <p className="dialog-intro">
              Share a few details and we'll get your quote request ready.
            </p>
            <form className="quote-form" onSubmit={createDraft}>
              <div className="form-grid">
                <label>
                  YOUR NAME <span>*</span>
                  <input ref={nameRef} name="name" autoComplete="name" placeholder="Your name" required />
                </label>
                <label>
                  EMAIL ADDRESS <span>*</span>
                  <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label>
                WHAT KIND OF STEEL?
                <select name="material" defaultValue={initialProduct}>
                  {quoteOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                PROJECT DETAILS <span>*</span>
                <textarea
                  name="details"
                  rows={4}
                  placeholder="Tell us sizes, thicknesses, quantities, and whether you need cutting, delivery, or pick-up."
                  required
                />
              </label>
              <p className="form-note">
                Opens a draft addressed to {quoteRecipient} in your email app. Review it before sending.
              </p>
              <div className="form-submit-row">
                <button className="button button-orange form-submit" type="submit">
                  CREATE EMAIL DRAFT <ArrowUpRight size={19} />
                </button>
                <a className="form-phone-link" href={company.phoneHref}>
                  Or call {company.phoneDisplay}
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="draft-ready">
            <h2 id="quote-title" ref={draftHeadingRef} tabIndex={-1}>YOUR DRAFT IS READY.</h2>
            <p>
              Review and send the request in your email app. If it didn't open, use the link below.
            </p>
            <label className="draft-label" htmlFor="request-copy">YOUR REQUEST</label>
            <textarea id="request-copy" readOnly rows={7} value={requestText} />
            <div className="draft-actions">
              <a className="button button-orange" href={draftUrl}>
                OPEN EMAIL DRAFT <ArrowUpRight size={18} />
              </a>
              <button className="copy-button" type="button" onClick={copyRequest}>
                {copyMessage === "Request copied to clipboard." ? <Check size={17} /> : <Copy size={17} />}
                COPY REQUEST
              </button>
            </div>
            <p className="copy-status" role="status">{copyMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const openQuote = (product = "Not sure yet") => {
    setMenuOpen(false);
    setQuoteProduct(product);
  };

  const changeTestimonial = (direction: number) => {
    setActiveTestimonial((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <div id="top" className="site-wrap">
      <main>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-overlay" aria-hidden="true" />

        <header className="site-header" role="banner">
          <div className="header-inner shell">
            <Brand onClick={() => setMenuOpen(false)} />
            <nav className="desktop-nav" aria-label="Main navigation">
              {navigation.map((item) => (
                <a href={item.href} key={item.href}>{item.label}</a>
              ))}
            </nav>
            <div className="header-actions">
              <a className="header-phone" href={company.phoneHref}>
                <Phone size={14} /> {company.phoneDisplay}
              </a>
              <button className="button button-orange header-quote" type="button" onClick={() => openQuote()}>
                GET A QUOTE <ArrowUpRight size={18} />
              </button>
              <button
                className="menu-toggle"
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={25} /> : <Menu size={25} />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}<ArrowUpRight size={18} />
                </a>
              ))}
              <button className="button button-orange" type="button" onClick={() => openQuote()}>
                GET A QUOTE <ArrowUpRight size={18} />
              </button>
            </nav>
          )}
        </header>

        <div className="hero-body shell">
          <div className="hero-copy">
            <div className="hero-kicker"><span /> MORDIALLOC, MELBOURNE · SINCE 1999</div>
            <h1 id="hero-title">ECONO-STEEL<span>.</span></h1>
            <h2>BUILT FOR THE WORK AHEAD.</h2>
            <p>
              Structural beams, tubing, plate, mesh and roofing — supplied to builders, trade, the public and handymen, with in-house cutting and preparation.
            </p>
            <div className="hero-actions">
              <button className="button button-orange" type="button" onClick={() => openQuote()}>
                GET A FREE QUOTE <ArrowUpRight size={19} />
              </button>
              <a className="button button-outline" href="#products">
                EXPLORE OUR STEEL <ArrowRight size={19} />
              </a>
            </div>
          </div>
        </div>
      </section>

        <section className="features-section section-pad" id="why-us">
          <div className="shell">
            <div className="section-heading feature-heading reveal">
              <div>
                <SectionLabel number="01">THE ECONO-STEEL WAY</SectionLabel>
                <h2>GOOD STEEL.<br />GOOD PEOPLE.</h2>
              </div>
              <p className="heading-description">
                From our Mordialloc plant in south-east Melbourne, we supply industry, builders, tradies and
                handymen. No job too big or small.
              </p>
            </div>
            <div className="benefits-grid">
              {benefits.map((benefit, index) => (
                <article className="benefit reveal" key={benefit.number} style={{ animationDelay: `${index * 90}ms` }}>
                  <span className="benefit-number">{benefit.number} /</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="products-section section-pad" id="products">
          <div className="shell">
            <div className="section-heading products-heading reveal">
              <div>
                <SectionLabel number="02" light>THE GOOD STUFF</SectionLabel>
                <h2>THE RIGHT STEEL.<br />RIGHT HERE.</h2>
              </div>
              <div className="heading-aside">
                <p>A broad stock range plus custom-made pieces for your specifications — direct to trade and public.</p>
                <a className="text-link text-link-light" href={company.productsUrl} target="_blank" rel="noreferrer">
                  OFFICIAL PRODUCTS PAGE <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="product-grid">
              {products.map((product, index) => (
                <button
                  className="product-item reveal"
                  key={product.number}
                  style={{ animationDelay: `${index * 90}ms` }}
                  type="button"
                  onClick={() => openQuote(product.name)}
                  aria-label={`Request a quote for ${product.name}`}
                >
                  <span className="product-image-wrap">
                    <img src={product.image} alt={product.imageAlt} loading="lazy" />
                  </span>
                  <span className="product-info">
                    <span>
                      <span className="product-number">{product.number} /</span>
                      <strong>{product.name}</strong>
                      <span className="product-description">{product.description}</span>
                    </span>
                    <span className="product-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span>
                  </span>
                </button>
              ))}
            </div>

            <div className="range-extra reveal">
              <div className="range-extra-header">
                <div>
                  <span className="range-kicker">ALSO STOCKED &amp; SUPPLIED</span>
                  <h3>MORE FROM THE YARD.</h3>
                </div>
                <p>Ask for sizes, grades, second-grade options or a custom order from the Mordialloc team.</p>
              </div>
              <div className="range-extra-grid">
                {rangeItems.map((item) => (
                  <button key={item.title} className="range-tile" type="button" onClick={() => openQuote(item.title)}>
                    <span className="range-tile-head">
                      <strong>{item.title}</strong>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </span>
                    <span>{item.detail}</span>
                    <small>{item.note}</small>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ServicesSection openQuote={openQuote} />

        <section className="testimonials-section" id="reviews">
          <div className="testimonial-image">
            <img src="/images/steelworker.jpg" alt="Steelworker cutting a beam in a fabrication workshop" loading="lazy" />
          </div>
          <div className="testimonial-content">
            <div className="testimonial-inner reveal">
              <SectionLabel number="04" light>WORDS FROM THE WORKSITE</SectionLabel>
              <h2>BUILT ON TRUST.</h2>
              <div className="testimonial-quote" key={activeTestimonial} aria-live="polite">
                <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                <blockquote>{testimonials[activeTestimonial].quote}</blockquote>
                <p className="quote-attribution">
                  <strong>{testimonials[activeTestimonial].name}</strong>
                  <span>/</span>
                  {testimonials[activeTestimonial].role}
                </p>
              </div>
              <div className="testimonial-bottom">
                <div className="testimonial-count">
                  <strong>{String(activeTestimonial + 1).padStart(2, "0")}</strong>
                  <span>/</span>
                  {String(testimonials.length).padStart(2, "0")}
                </div>
                <div className="testimonial-controls">
                  <button type="button" onClick={() => changeTestimonial(-1)} aria-label="Previous testimonial">
                    <ArrowLeft size={20} />
                  </button>
                  <button type="button" onClick={() => changeTestimonial(1)} aria-label="Next testimonial">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
              <p className="testimonial-note">Sample testimonials shown for illustration.</p>
            </div>
          </div>
        </section>

        <section className="pricing-section section-pad" id="pricing">
          <div className="shell pricing-layout">
            <div className="pricing-intro reveal">
              <SectionLabel number="05">FAIR &amp; SQUARE</SectionLabel>
              <h2>LET'S TALK<br />NUMBERS.</h2>
              <p>
                Send through your sizes and quantities for a quote — or check the latest specials published on the Econo Steel website.
              </p>
              <div className="pricing-links">
                <button className="text-link" type="button" onClick={() => openQuote()}>
                  GET A CUSTOM QUOTE <ArrowRight size={17} />
                </button>
                <a className="text-link" href={company.specialsUrl} target="_blank" rel="noreferrer">
                  OFFICIAL STEEL SPECIALS <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <div className="pricing-table reveal">
              <div className="pricing-table-heading">
                <span>POPULAR PRODUCTS</span>
                <span>EXAMPLE STARTING AT</span>
              </div>
              {products.map((product) => (
                <button
                  className="price-row"
                  type="button"
                  key={product.number}
                  onClick={() => openQuote(product.name)}
                  aria-label={`Request a quote for ${product.name}, example price ${product.price} ${product.unit}`}
                >
                  <span className="price-product">
                    <span className="price-number">{product.number}</span>
                    <span>
                      <strong>{product.name}</strong>
                      <small>{product.description}</small>
                    </span>
                  </span>
                  <span className="price-amount"><strong>{product.price}</strong><small>{product.unit}</small></span>
                  <ArrowUpRight className="price-arrow" size={20} />
                </button>
              ))}
              <p className="pricing-note">
                These example prices are illustrative and are not taken from the live website. Actual quotes depend on size, grade, quantity, processing and market conditions — call{" "}
                <a href={company.phoneHref}>{company.phoneDisplay}</a> for current pricing.
              </p>
            </div>
          </div>
        </section>

        <ContactSection openQuote={openQuote} />

        <section className="cta-section">
          <div className="shell cta-inner reveal">
            <div>
              <SectionLabel>MORDIALLOC · MELBOURNE</SectionLabel>
              <h2>READY TO GET<br />THE JOB STARTED?</h2>
            </div>
            <div className="cta-actions">
              <button className="button button-dark" type="button" onClick={() => openQuote()}>
                REQUEST A QUOTE <ArrowUpRight size={20} />
              </button>
              <a className="button button-outline-dark" href={company.phoneHref}>
                CALL {company.phoneDisplay} <Phone size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-main footer-grid-wide">
            <div className="footer-brand">
              <Brand />
              <p>Independent steel and metal supply &amp; service centre in south-east Melbourne since 1999.</p>
            </div>
            <div className="footer-column">
              <p>EXPLORE</p>
              {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
              <a href="#reviews">Reviews</a>
            </div>
            <div className="footer-column footer-column-contact">
              <p>CONTACT</p>
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <a href={company.mapsUrl} target="_blank" rel="noreferrer">{company.street}, Mordialloc VIC 3195</a>
              <span>Hours listed: {company.hours}</span>
            </div>
            <div className="footer-column">
              <p>ON ECONOSTEEL.COM</p>
              <a href={company.website} target="_blank" rel="noreferrer">Official homepage ↗</a>
              <a href={company.productsUrl} target="_blank" rel="noreferrer">Product range ↗</a>
              <a href={company.servicesUrl} target="_blank" rel="noreferrer">Services ↗</a>
              <a href={company.specialsUrl} target="_blank" rel="noreferrer">Specials ↗</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} ECONO STEEL MELBOURNE. ALL RIGHTS RESERVED.</span>
            <a className="footer-source" href={company.website} target="_blank" rel="noreferrer">COMPANY DETAILS FROM ECONOSTEEL.COM ↗</a>
          </div>
        </div>
      </footer>

      {quoteProduct !== null && (
        <QuoteDialog initialProduct={quoteProduct} onClose={() => setQuoteProduct(null)} />
      )}
    </div>
  );
}

export default App;
