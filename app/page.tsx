// app/page.tsx
const features = [
  {
    title: 'Editorial Craft',
    description: 'Every section is shaped with intention, rhythm, and a little attitude.',
    icon: (
      <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 7h14M5 12h14M5 17h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Bold Presence',
    description: 'Confident messaging, refined spacing, and a stronger first impression.',
    icon: (
      <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 4v16M4 12h16" strokeLinecap="round" />
        <circle cx="12" cy="12" r="5" />
      </svg>
    ),
  },
  {
    title: 'Smart Structure',
    description: 'Built to guide the eye, hold attention, and keep the story moving.',
    icon: (
      <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 9h8M8 13h5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const aboutHighlights = [
  'Creative thinker with a strong editorial eye',
  'Comfortable shaping both visual language and user flow',
  'Interested in thoughtful, high-impact digital storytelling',
];

const skills = ['UI Design', 'Frontend Development', 'Brand Systems', 'Interaction Design', 'Responsive Layouts', 'Design Thinking'];

const projects = [
  {
    title: 'Editorial Landing Experience',
    summary: 'A high-contrast one-page experience designed to feel immediate, memorable, and confidently crafted.',
    link: '#contact',
  },
  {
    title: 'Product Storytelling Site',
    summary: 'An interface focused on clarity, rhythm, and conversion without losing personality.',
    link: '#contact',
  },
  {
    title: 'Visual Identity System',
    summary: 'A modular design system built to carry a brand across web, social, and product touchpoints.',
    link: '#contact',
  },
];

const activities = [
  {
    title: 'Design Critique Sessions',
    detail: 'Sharing thoughtful feedback and exploring new directions with fellow creatives.',
  },
  {
    title: 'Workshop & Speaking',
    detail: 'Leading conversations around interface clarity, editorial design, and modern web craft.',
  },
  {
    title: 'Continuous Practice',
    detail: 'Building personal experiments that sharpen both visual taste and technical precision.',
  },
];

const testimonials = [
  {
    quote: 'Sharp, stylish, and wonderfully unafraid to have a point of view.',
    name: 'Mina Vale',
    role: 'Brand Lead',
  },
  {
    quote: 'It feels like a magazine cover that actually knows how to convert.',
    name: 'Theo Mercer',
    role: 'Founder',
  },
  {
    quote: 'The kind of design that makes a room pause and pay attention.',
    name: 'Nora Bell',
    role: 'Creative Director',
  },
];

const tiers = [
  { name: 'Draft', price: '$29', detail: 'A crisp concept with one strong first impression.', featured: false },
  { name: 'Edition', price: '$79', detail: 'A complete landing experience with polished sections.', featured: true },
  { name: 'Collector', price: '$129', detail: 'A premium rollout with full editorial refinement.', featured: false },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a href="#top" className="brand-mark">ATELIER</a>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#activities">Activities</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="cta-pill">Book a View</a>
      </header>

      <section id="top" className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">Vintage Editorial / 01</div>
          <h1>Make your first impression feel like an issue worth reading.</h1>
          <p>
            A witty, confident landing page built with cream tones, precise geometry, and a point of view that never apologizes.
          </p>
          <div className="hero-actions">
            <a href="#pricing" className="btn btn-primary">See Plans</a>
            <a href="#features" className="btn btn-secondary">Explore Style</a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Abstract editorial composition">
          <div className="geo-card">
            <div className="geo-circle" />
            <div className="geo-line short" />
            <div className="geo-dot" />
            <div className="geo-line long" />
            <div className="geo-circle small" />
            <div className="geo-dot alt" />
          </div>
        </div>
      </section>

      <section id="about" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">About Me</div>
          <h2>I make digital experiences that feel sharp, warm, and unmistakably human.</h2>
        </div>
        <div className="about-grid">
          <p>
            I am a multidisciplinary designer and frontend builder who enjoys turning ideas into thoughtful, memorable interfaces.
            My work blends editorial taste, strong structure, and a clear sense of personality.
          </p>
          <div className="chip-list">
            {aboutHighlights.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">Skills</div>
          <h2>Capabilities shaped by craft, curiosity, and clarity.</h2>
        </div>
        <div className="chip-list">
          {skills.map((skill) => (
            <span key={skill} className="chip">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section id="projects" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">Projects</div>
          <h2>Selected work with an editorial point of view.</h2>
        </div>
        <div className="card-grid">
          {projects.map((project) => (
            <article key={project.title} className="info-card">
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <a href={project.link} className="text-link">
                View more →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="activities" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">Activities</div>
          <h2>Work that keeps the practice alive and the voice evolving.</h2>
        </div>
        <div className="timeline-list">
          {activities.map((item) => (
            <article key={item.title} className="timeline-card">
              <div className="timeline-period">Active</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="features" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">Features</div>
          <h2>Not just pretty. Precisely persuasive.</h2>
        </div>
        <div className="card-grid">
          {features.map((feature) => (
            <article key={feature.title} className="info-card">
              <div className="icon-box">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="testimonials" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">Testimonials</div>
          <h2>They call it memorable. We call it effective.</h2>
        </div>
        <div className="card-grid testimonial-grid">
          {testimonials.map((item) => (
            <article key={item.name} className="info-card quote-card">
              <p>“{item.quote}”</p>
              <div className="author-block">
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">Pricing</div>
          <h2>Choose the edition that suits your momentum.</h2>
        </div>
        <div className="card-grid pricing-grid">
          {tiers.map((tier) => (
            <article key={tier.name} className={`pricing-card ${tier.featured ? 'featured' : ''}`}>
              <h3>{tier.name}</h3>
              <div className="price-row">{tier.price}</div>
              <p>{tier.detail}</p>
              <a href="#contact" className="btn btn-secondary full">Choose</a>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="final-cta">
        <div className="eyebrow">Final Note</div>
        <h2>Ready to make your brand feel impossible to ignore?</h2>
        <a href="mailto:hello@atelier.com" className="btn btn-primary">Start the Conversation</a>
      </section>

      <footer className="footer">
        <div className="footer-brand">© 2026 Atelier</div>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
          <a href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24" className="social-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17" cy="7" r="1" />
            </svg>
          </a>
          <a href="#" aria-label="Dribbble">
            <svg viewBox="0 0 24 24" className="social-icon" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="8" />
              <path d="M8 8c2 1 4 2 6 4M6 15c3-1 6-1 10-1" strokeLinecap="round" />
            </svg>
          </a>
        </div>
      </footer>
    </main>
  );
}