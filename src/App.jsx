import React, { useEffect, useState, useRef } from 'react';
import './index.css';

// ─── SCROLL REVEAL HOOK ─────────────────────────────────
const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.05, rootMargin: '0px 0px -60px 0px' }
    );
    // observe now + after a short delay to catch dynamically placed elements
    const observe = () => document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    observe();
    const t = setTimeout(observe, 300);
    return () => { observer.disconnect(); clearTimeout(t); };
  }, []);
};

// ─── NAVBAR ─────────────────────────────────────────────
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#" className="logo">
          <span className="logo-icon">M</span>
          MARKET<span className="logo-ship">SHIP</span>
        </a>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#how">How It Works</a></li>
          <li><a href="#results">Results</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
        </ul>
        <div className="nav-right">
          <a href="#" className="nav-login">Log In</a>
          <button className="btn btn-orange">Get Started</button>
        </div>
      </div>
    </nav>
  );
};

// ─── HERO ────────────────────────────────────────────────
const Hero = () => (
  <header className="hero">
    <div className="hero-overlay" />
    <div className="container">
      <div className="hero-content">
        <p className="hero-eyebrow">Digital Marketing & Drop Shipping</p>
        <h1 className="hero-title">
          SCALE YOUR<br />
          <span className="teal">DROP SHIPPING</span><br />
          BUSINESS
        </h1>
        <p className="hero-desc">
          Combine powerful Digital Marketing with expert Drop Shipping solutions to drive sales and growth.
        </p>
        <div className="hero-cta-row">
          <button className="btn btn-orange-lg">START GROWING NOW →</button>
          <button className="btn btn-outline-white">Book Free Consultation</button>
        </div>
      </div>
    </div>
  </header>
);

// ─── PARTNERS ────────────────────────────────────────────
const Partners = () => {
  const logos = [
    { name: 'Accenture', url: '/Accenture.png' },
    { name: 'AceLineTech', url: '/AceLineTech.webp' },
    { name: 'AppShark', url: '/appshark.webp' },
    { name: 'Argano', url: '/argano.png' },
    { name: 'Bebo Technologies', url: '/bebotechnologies.png' },
    { name: 'Fission Labs', url: '/fission labs.png' },
    { name: 'Forsys', url: '/Forsys.png' },
    { name: 'Idealabs', url: '/Idealabs.png' },
  ];

  return (
    <section className="partners">
      <div className="marquee-container">
        <div className="marquee-list">
          {logos.concat(logos).map((l, i) => (
            <img key={i} src={l.url} alt={l.name} className="partner-logo" title={l.name} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── SERVICES ────────────────────────────────────────────
const Services = () => {
  const services = [
    { icon: '🚀', title: 'Dropshipping Store Setup', desc: 'We build high-converting, fully automated Shopify stores ready to generate revenue from day one.' },
    { icon: '📣', title: 'Facebook & Instagram Ads', desc: 'Laser-targeted ad campaigns that find your perfect buyer and turn clicks into consistent sales.' },
    { icon: '🔍', title: 'Winning Product Research', desc: 'Data-driven product hunting to find untapped, high-margin items before your competition does.' },
    { icon: '🛒', title: 'Shopify CRO & Optimization', desc: 'Speed improvements, A/B testing, and UX refinements that squeeze more revenue from your traffic.' },
    { icon: '📦', title: 'Supplier & Automation Setup', desc: 'Connect with world-class suppliers and automate order fulfillment end-to-end.' },
    { icon: '📈', title: 'Google & YouTube Ads', desc: 'Capture buyers with high-intent search ads and retarget them across the web.' },
    { icon: '🎯', title: 'TikTok Ads & Creatives', desc: 'Viral-ready short-form ad creatives and TikTok Shop strategy to tap the fastest-growing platform.' },
    { icon: '📊', title: 'Analytics & Reporting', desc: 'Clear, real-time dashboards so you always know your cost-per-acquisition, ROAS, and scaling potential.' },
    { icon: '🤖', title: 'Marketing Automation', desc: 'Smart email sequences, abandoned cart recovery, and lifecycle marketing on complete autopilot.' },
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header-left reveal">
          <span className="section-tag">Our Services</span>
          <h2 className="section-title section-title-light">Everything You Need to <span className="highlight-orange">Scale</span></h2>
          <p className="section-sub">End-to-end digital marketing and dropshipping solutions under one roof.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className={`service-card reveal reveal-delay-${(i % 3) + 1}`}>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── HOW IT WORKS ────────────────────────────────────────
const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Discovery & Strategy', desc: 'We deep-dive into your niche, competitors, and goals to craft a personalized growth blueprint.' },
    { num: '02', title: 'Store Build & Product Sourcing', desc: 'Your store goes live with winning products, verified suppliers, and seamless payment gateways.' },
    { num: '03', title: 'Ad Campaign Launch', desc: 'We launch omni-channel ad campaigns across Facebook, Google, and TikTok targeting your ideal customers.' },
    { num: '04', title: 'Fulfillment on Autopilot', desc: "Each order triggers automated fulfilment directly from supplier to your customer's door." },
    { num: '05', title: 'Scale & Optimize', desc: 'We double down on winning ads, cut losers, and continuously optimize for maximum ROI.' },
  ];

  return (
    <section id="how" className="how-it-works">
      <div className="container">
        <div className="how-grid">
          <div className="how-text reveal">
            <span className="section-tag">The Process</span>
            <h2 className="section-title section-title-dark" style={{ marginTop: '0.75rem', marginBottom: '1rem' }}>From Zero to <span className="highlight-orange">Profitable</span></h2>
            <p className="section-sub-dark" style={{ marginBottom: '2.5rem' }}>A battle-tested 5-step system that&apos;s scaled 5,000+ stores globally.</p>
            <div className="how-steps">
              {steps.map((st, i) => (
                <div key={i} className="how-step">
                  <div className="step-num">{st.num}</div>
                  <div className="step-info">
                    <h4>{st.title}</h4>
                    <p>{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="how-visual reveal reveal-delay-2">
            <img src="/process_workflow_viz_1774852066873.png" alt="How dropshipping and marketing works" />
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── STATS BAR ───────────────────────────────────────────
const Stats = () => {
  const stats = [
    { val: '$10M+', label: 'Revenue Generated' },
    { val: '5,000+', label: 'Stores Scaled' },
    { val: '25+', label: 'Countries Served' },
    { val: '4.7X', label: 'Avg. Client ROAS' },
  ];
  return (
    <section id="results" className="stats-bar">
      <div className="container">
        <div className="stats-inner">
          {stats.map((s, i) => (
            <div key={i} className={`stat-item reveal reveal-delay-${i + 1}`}>
              <div className="stat-val">{s.val}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── DIGITAL MARKETING DEEP DIVE ─────────────────────────
const DigitalMarketing = () => {
  const cards = [
    { icon: '📣', title: 'Paid Social Advertising', desc: 'Meta & TikTok campaigns built to convert cold traffic into paying customers at scale.' },
    { icon: '🔎', title: 'Google Search & Shopping', desc: 'Capture high-intent buyers at the exact moment they search for your products.' },
    { icon: '📧', title: 'Email & SMS Marketing', desc: 'Automated retention funnels that turn one-time buyers into lifetime brand fans.' },
    { icon: '📹', title: 'Video Ad Creatives', desc: 'Scroll-stopping UGC and produced video ads that drive engagement and conversions.' },
  ];
  return (
    <section className="dm-section">
      <div className="container">
        <div className="dm-grid">
          <div className="dm-visual">
            <img src="/marketing_analytics_viz_1774854162027.png" alt="Digital Marketing Analytics" />
          </div>
          <div className="dm-content-col">
            <span className="section-tag">Digital Marketing</span>
            <h2 className="section-title" style={{ marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Marketing That <span className="highlight-orange">Actually Converts</span></h2>
            <p className="section-sub-dark" style={{ marginBottom: '0' }}>
              We don&apos;t run vanity campaigns. Every dollar spent is tracked, optimized, and pushed toward maximum revenue. Our team manages millions in ad spend with a relentless focus on profitable growth.
            </p>
            <div className="dm-cards">
              {cards.map((c, i) => (
                <div key={i} className="dm-card">
                  <span className="dm-card-icon">{c.icon}</span>
                  <div>
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── DROPSHIPPING SECTION ────────────────────────────────
const Dropshipping = () => {
  const dsCards = [
    { icon: '🌍', title: 'Global Supplier Network', desc: 'Access vetted suppliers across Asia, Europe, and the US with fast shipping and high quality standards.' },
    { icon: '⚡', title: 'Lightning-Fast Fulfilment', desc: 'Automated order routing means products ship in 24–48 hours without you lifting a finger.' },
    { icon: '💰', title: 'High-Margin Product Curation', desc: 'We source products with 40–70% profit margins that are proven to sell in your target market.' },
    { icon: '🔄', title: 'Returns & Dispute Management', desc: "Our team handles all customer disputes and returns, protecting your store's reputation." },
  ];
  return (
    <section className="ds-section">
      <div className="container">
        <div className="ds-grid">
          <div className="ds-content-col">
            <span className="section-tag">Drop Shipping</span>
            <h2 className="section-title" style={{ marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-dark)' }}>Ship Globally <span className="highlight-orange">Without a Warehouse</span></h2>
            <p className="section-sub-dark" style={{ marginBottom: '0' }}>
              Our end-to-end dropshipping operation handles everything from sourcing to delivery — so you can focus on sales while we handle the logistics.
            </p>
            <div className="dm-cards">
              {dsCards.map((c, i) => (
                <div key={i} className="dm-card">
                  <span className="dm-card-icon">{c.icon}</span>
                  <div>
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="ds-visual">
            <img src="/dropshipping_logistics_viz_1774855052199.png" alt="Dropshipping Logistics" />
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── TESTIMONIALS ────────────────────────────────────────
const Testimonials = () => {
  const items = [
    { text: 'Scaled from $0 to $50K/month in just 3 months. Their ad strategy and supplier setup was a game changer for our brand.', name: 'Rahul Sharma', location: 'India 🇮🇳', initials: 'RS' },
    { text: 'Best dropshipping team I\'ve worked with. They built my store, found winning products, and ran ads that consistently hit 5X ROAS.', name: 'Sarah Johnson', location: 'USA 🇺🇸', initials: 'SJ' },
    { text: 'ROI increased by 4X in the first month. Their Google Shopping campaigns are absolutely unmatched.', name: 'Ahmed Khan', location: 'UAE 🇦🇪', initials: 'AK' },
    { text: 'MarketShip took care of everything from supplier sourcing to TikTok ads. Revenue tripled in 60 days.', name: 'Priya Mehta', location: 'Canada 🇨🇦', initials: 'PM' },
    { text: 'They know the dropshipping ecosystem inside out. Our store hit six figures in monthly GMV within the first quarter.', name: 'Carlos Rivera', location: 'Spain 🇪🇸', initials: 'CR' },
    { text: 'Incredible team. Fast, communicative, and results-driven. My ROAS went from 1.8 to 5.6 in eight weeks.', name: 'Mia Tanaka', location: 'Japan 🇯🇵', initials: 'MT' },
  ];
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center' }}>
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title section-title-light" style={{ marginTop: '0.75rem' }}>Real Results from <span className="highlight-gold">Real Clients</span></h2>
        </div>
        <div className="testi-track">
          {[...items, ...items].map((t, i) => (
            <div key={i} className="testi-card">
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">&ldquo;{t.text}&rdquo;</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-location">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── TRUST ───────────────────────────────────────────────
const Trust = () => (
  <section className="trust">
    <div className="container">
      <div className="reveal" style={{ textAlign: 'center' }}>
        <span className="section-tag">Why Choose Us</span>
        <h2 className="section-title section-title-light" style={{ marginTop: '0.75rem' }}>Built on <span className="highlight-teal">Trust &amp; Transparency</span></h2>
      </div>
      <div className="trust-list reveal reveal-delay-1">
        {['✔ Verified Agency', '✔ Secure Payment Systems', '✔ Transparent Analytics Dashboard', '✔ 24/7 Dedicated Support', '✔ Dedicated Account Manager'].map(i => (
          <span key={i} className="trust-item">{i}</span>
        ))}
      </div>
      <div className="trust-badges reveal reveal-delay-2">
        {['SSL Secured', 'GDPR Compliant', 'Verified Meta Partner', 'Google Partner', 'Shopify Experts'].map(b => (
          <span key={b} className="trust-badge">{b}</span>
        ))}
      </div>
    </div>
  </section>
);

// ─── CTA FINAL ───────────────────────────────────────────
const CTAFinal = () => (
  <section className="cta-final">
    <div className="cta-final-overlay" />
    <div className="container">
      <div className="cta-inner">
        <h2>Ready to Scale Your Business?</h2>
        <p>Let's turn your idea into a profitable dropshipping brand powered by world-class digital marketing.</p>
        <div className="cta-buttons">
          <button className="btn btn-orange-lg">Start Now 🚀</button>
          <button className="btn btn-outline-white">Book a Free Call 📅</button>
        </div>
      </div>
    </div>
  </section>
);

// ─── FOOTER ──────────────────────────────────────────────
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo" style={{ marginBottom: '1rem' }}>
            <span className="logo-icon">M</span>
            MARKET<span className="logo-ship">SHIP</span>
          </div>
          <p>Your all-in-one partner for Digital Marketing and Dropshipping growth. Scale faster, smarter, globally.</p>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Dropshipping Setup</a></li>
            <li><a href="#">Facebook Ads</a></li>
            <li><a href="#">Google Ads</a></li>
            <li><a href="#">TikTok Ads</a></li>
            <li><a href="#">Product Research</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Case Studies</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Cookie Policy</a></li>
            <li><a href="#">GDPR</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 MarketShip. All rights reserved.</p>
        <div className="social-links">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">TikTok</a>
          <a href="#">LinkedIn</a>
        </div>
      </div>
    </div>
  </footer>
);

// ─── APP ──────────────────────────────────────────────────
function App() {
  useReveal();
  return (
    <>
      <Navbar />
      <Hero />
      <Partners />
      <Services />
      <HowItWorks />
      <Stats />
      <DigitalMarketing />
      <Dropshipping />
      <Testimonials />
      <Trust />
      <CTAFinal />
      <Footer />
    </>
  );
}

export default App;
