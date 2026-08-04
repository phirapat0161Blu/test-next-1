// app/page.tsx
import fs from 'fs/promises';
import path from 'path';

async function readResume() {
  const RESUME_PATH = path.join(process.cwd(), 'resume_draft.md');
  try {
    return await fs.readFile(RESUME_PATH, 'utf8');
  } catch {
    return '';
  }
}

// profile will be provided inside the server component from resume_draft.md

const features = [
  {
    title: 'Editorial Craft / ศิลปะการเล่าเรื่อง',
    description: 'Every section is shaped with intention, rhythm, and a little attitude. / ทุกส่วนถูกออกแบบอย่างมีจุดมุ่งหมายและมีลมลื่นของการเล่าเรื่อง.',
    icon: (
      <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 7h14M5 12h14M5 17h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Bold Presence / เอกลักษณ์ที่ชัดเจน',
    description: 'Confident messaging, refined spacing, and a stronger first impression. / สื่อสารอย่างมั่นใจด้วยพื้นที่วางองค์ประกอบที่เรียบง่ายและสร้างแรงบันดาลใจ.',
    icon: (
      <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 4v16M4 12h16" strokeLinecap="round" />
        <circle cx="12" cy="12" r="5" />
      </svg>
    ),
  },
  {
    title: 'Smart Structure / โครงสร้างที่ชาญฉลาด',
    description: 'Built to guide the eye, hold attention, and keep the story moving. / ออกแบบให้สายตาไหลลื่นและทำให้ผู้ชมติดตามเนื้อหาได้อย่างง่ายดาย.',
    icon: (
      <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M8 9h8M8 13h5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const aboutHighlights = [
  'Creative thinker with a strong editorial eye / คิดสร้างสรรค์และมีความละเอียดในรายละเอียด',
  'Comfortable shaping both visual language and user flow / เข้าใจทั้งภาษาเชิงภาพและการไหลของผู้ใช้',
  'Interested in thoughtful, high-impact digital storytelling / สนใจเล่าเรื่องผ่านเว็บไซต์และประสบการณ์ดิจิทัลอย่างมีคุณค่า',
];

// skills and projects will be computed inside Home from the resume

// activities computed inside Home

const testimonials = [
  {
    quote: 'Sharp, stylish, and wonderfully unafraid to have a point of view. / สะดุดตา มีสไตล์ และกล้าพูดในแบบของตัวเอง.',
    name: 'Mina Vale',
    role: 'Brand Lead',
  },
  {
    quote: 'It feels like a magazine cover that actually knows how to convert. / รู้สึกเหมือนหน้าปกนิตยสารที่ทำให้ผู้คนอยากติดตามต่อ.',
    name: 'Theo Mercer',
    role: 'Founder',
  },
  {
    quote: 'The kind of design that makes a room pause and pay attention. / ประเภทของงานออกแบบที่ทำให้คนหยุดและให้ความสนใจ.',
    name: 'Nora Bell',
    role: 'Creative Director',
  },
];

const tiers = [
  { name: 'Draft', price: '$29', detail: 'A crisp concept with one strong first impression.', featured: false },
  { name: 'Edition', price: '$79', detail: 'A complete landing experience with polished sections.', featured: true },
  { name: 'Collector', price: '$129', detail: 'A premium rollout with full editorial refinement.', featured: false },
];

export default async function Home() {
  const resumeRaw = await readResume();

  function parseSection(raw: string, title: string): string {
    if (!raw) return '';
    const titles = [
      'Contact',
      'Professional Summary / สรุป',
      'Target Position / ตำแหน่งที่ต้องการ',
      'Key Skills / ทักษะเด่น',
      'Education / การศึกษา',
      'Professional Experience / ประสบการณ์ทำงาน',
      'Selected Projects / โครงการเด่น',
      'Promotional Video / วิดีโอโปรโมทเว็บไซต์',
      'Activities / กิจกรรม (เว้นไว้ให้คุณเติม)',
      'ATS Keywords (suggested)'
    ];
    const start = raw.indexOf(title);
    if (start === -1) return '';
    let next = raw.length;
    for (const t of titles) {
      const idx = raw.indexOf(t, start + 1);
      if (idx !== -1 && idx > start) next = Math.min(next, idx);
    }
    let section = raw.slice(start + title.length, next).trim();
    section = section.replace(/^[-=\s\n]*/,'').trim();
    return section;
  }

  function parseKeyValues(block: string): Record<string, string> {
    if (!block) return {};
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const data: Record<string, string> = {};
    for (const line of lines) {
      const emailMatch = line.match(/Email:\s*(\S+)/i);
      const phoneMatch = line.match(/Phone:\s*(\S+)/i);
      const webMatch = line.match(/Website.*:\s*(\S+)/i);
      const linksMatch = line.match(/LinkedIn.*:\s*(\S+)/i);
      if (emailMatch) data.email = emailMatch[1];
      if (phoneMatch) data.phone = phoneMatch[1];
      if (webMatch) data.website = webMatch[1];
      if (linksMatch) data.links = linksMatch[1];
    }
    return data;
  }

  function parseList(block: string): string[] {
    if (!block) return [];
    return block.split('\n').map((l) => l.replace(/^[-*]\s*/,'').trim()).filter(Boolean);
  }

  function extractYouTubeId(text: string): string | null {
    if (!text) return null;
    const m1 = text.match(/youtube\.com\/embed\/([\w-]+)/i);
    const m2 = text.match(/[?&]v=([\w-]+)/i);
    const m3 = text.match(/youtu\.be\/([\w-]+)/i);
    return (m1 && m1[1]) || (m2 && m2[1]) || (m3 && m3[1]) || null;
  }

  const contactRaw = parseSection(resumeRaw, 'Contact');
  const summaryRaw = parseSection(resumeRaw, 'Professional Summary / สรุป') || parseSection(resumeRaw, 'Summary / สรุป') || '';
  const skillsRaw = parseSection(resumeRaw, 'Key Skills / ทักษะเด่น') || '';
  const projectsRaw = parseSection(resumeRaw, 'Selected Projects / โครงการเด่น') || '';
  const activitiesRaw = parseSection(resumeRaw, 'Activities / กิจกรรม (เว้นไว้ให้คุณเติม)') || parseSection(resumeRaw, 'Activities / กิจกรรม') || '';
  const promoRaw = parseSection(resumeRaw, 'Promotional Video / วิดีโอโปรโมทเว็บไซต์') || '';

  const contactKV = parseKeyValues(contactRaw);
  const parsedSkills = parseList(skillsRaw);
  const parsedProjects = parseList(projectsRaw).map((line) => ({ title: line }));
  const parsedActivities = parseList(activitiesRaw).map((line) => ({ title: line, detail: '' }));
  const promoYouTubeId = extractYouTubeId(promoRaw);

  const profileData = {
    name: 'Phirapat Sutthapanya',
    role: 'Designer & Frontend Developer / นักออกแบบและนักพัฒนา Frontend',
    summary: summaryRaw || 'Creating thoughtful digital experiences with clarity, warmth, and modern structure. / สร้างประสบการณ์ดิจิทัลที่ชัดเจน อบอุ่น และมีเอกลักษณ์.',
    email: contactKV.email || 'you@email.com',
    phone: contactKV.phone || '+66-XXXXXXXXX',
    website: contactKV.website || 'https://your-site.example',
  };

  const useSkills = parsedSkills.length ? parsedSkills : ['UI Design / ออกแบบ UI', 'Frontend Development / พัฒนา Frontend', 'Brand Systems / ระบบแบรนด์', 'Interaction Design / ออกแบบปฏิสัมพันธ์', 'Responsive Layouts / Layout ที่ตอบสนองทุกอุปกรณ์', 'Design Thinking / การคิดเชิงออกแบบ'];

  const useProjects = parsedProjects.length
    ? parsedProjects.map((p) => ({ title: p.title, summary: '', link: '#contact' }))
    : [
        {
          title: 'Editorial Landing Experience / ประสบการณ์ Landing แบบนิตยสาร',
          summary: 'A high-contrast one-page experience designed to feel immediate, memorable, and confidently crafted. / ประสบการณ์หน้าเดียวที่คมชัดและน่าจดจำด้วยความมั่นใจ.',
          link: '#contact',
        },
        {
          title: 'Product Storytelling Site / เว็บไซต์เล่าเรื่องผลิตภัณฑ์',
          summary: 'An interface focused on clarity, rhythm, and conversion without losing personality. / อินเทอร์เฟซที่เน้นความชัดเจน ความสอดคล้อง และการสร้างความน่าสนใจโดยไม่สูญเสียเอกลักษณ์.',
          link: '#contact',
        },
        {
          title: 'Visual Identity System / ระบบเอกลักษณ์ภาพ',
          summary: 'A modular design system built to carry a brand across web, social, and product touchpoints. / ระบบออกแบบที่ช่วยให้แบรนด์สื่อสารได้สม่ำเสมอทั้งบนเว็บ โซเชียล และผลิตภัณฑ์.',
          link: '#contact',
        },
      ];

  const useActivities = parsedActivities.length
    ? parsedActivities.map((a) => ({ title: a.title, detail: a.detail || '' }))
    : [
        {
          title: 'Design Critique Sessions / การแลกเปลี่ยนความคิดเห็นเชิงออกแบบ',
          detail: 'Sharing thoughtful feedback and exploring new directions with fellow creatives. / แลกเปลี่ยนความคิดเห็นและค้นหาทิศทางใหม่ ๆ กับเพื่อนนักสร้างสรรค์.',
        },
        {
          title: 'Workshop & Speaking / การสอนและการพูดในที่สาธารณะ',
          detail: 'Leading conversations around interface clarity, editorial design, and modern web craft. / นำเสนอแนวคิดเรื่องความชัดเจนของอินเทอร์เฟซ การออกแบบแบบนิตยสาร และงานเว็บยุคใหม่.',
        },
        {
          title: 'Continuous Practice / ฝึกฝนอย่างต่อเนื่อง',
          detail: 'Building personal experiments that sharpen both visual taste and technical precision. / ทดลองงานส่วนตัวเพื่อพัฒนาทั้งรสชาติในการออกแบบและความแม่นยำทางเทคนิค.',
        },
      ];

  // use profileData, useSkills, useProjects, useActivities, promoYouTubeId further down in rendering
  const profile = profileData;
  const skills = useSkills;
  const projects = useProjects;
  const activities = useActivities;
  const promoId = promoYouTubeId;

  // render
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-row">
          <a href="#top" className="brand-mark">PORTFOLIO </a>
          <span className="demo-badge">Demo / ตัวอย่าง</span>
        </div>
        <nav className="nav-links">
          <a href="#about">About </a>
          <a href="#skills">Skills </a>
          <a href="#projects">Projects </a>
          <a href="#activities">Activities</a>
          <a href="#contact">Contact </a>
        </nav>
        <a href="#contact" className="cta-pill">Contact Me / ติดต่อฉัน</a>
      </header>

      <section id="top" className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">Bilingual Portfolio </div>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p>{profile.summary}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View Projects / ดูผลงาน</a>
            <a href="#about" className="btn btn-secondary">About Me / เกี่ยวกับฉัน</a>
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
          <div className="eyebrow">About Me / เกี่ยวกับฉัน</div>
          <h2>I craft thoughtful digital experiences with a clear voice and a calm presence. / ฉันสร้างประสบการณ์ดิจิทัลที่ชัดเจน อบอุ่น และมีเอกลักษณ์.</h2>
        </div>
        <div className="about-grid">
          <p>
            I am a multidisciplinary designer and frontend builder who enjoys turning ideas into thoughtful, memorable interfaces.
            My work blends editorial taste, strong structure, and a clear sense of personality.
            / ฉันเป็นนักออกแบบและนักพัฒนา Frontend ที่ชอบเปลี่ยนไอเดียให้กลายเป็นเว็บและประสบการณ์ดิจิทัลที่น่าจดจำและมีความหมาย.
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
          <div className="eyebrow">Skills / ทักษะ</div>
          <h2>Capabilities shaped by craft, curiosity, and clarity. / ทักษะที่ถูกหล่อหลอมจากฝีมือ ความอยากรู้อยากเห็น และความชัดเจน.</h2>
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
          <div className="eyebrow">Projects / ผลงาน</div>
          <h2>Selected work with an editorial point of view. / ผลงานที่สะท้อนความคิดสร้างสรรค์และความตั้งใจในการออกแบบ.</h2>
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

      {promoId || promoRaw ? (
        <section id="promo" className="section-block">
          <div className="section-heading">
            <div className="eyebrow">Promotional Video / วิดีโอโปรโมท</div>
            <h2>Promo — quick showcase / ตัวอย่างวิดีโอโปรโมท</h2>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {promoId ? (
              <iframe width="800" height="450" src={`https://www.youtube.com/embed/${promoId}`} title="Promotional video" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            ) : (
              <pre style={{ maxWidth: '900px', background: '#fafafa', padding: 12 }}>{promoRaw || 'No promotional video provided'}</pre>
            )}
          </div>
        </section>
      ) : null}

      <section id="activities" className="section-block">
        <div className="section-heading">
          <div className="eyebrow">Activities / กิจกรรม</div>
          <h2>Work that keeps the practice alive and the voice evolving. / กิจกรรมที่ช่วยให้ฝีมือและแรงบันดาลใจพัฒนาไปพร้อมกัน.</h2>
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
          <div className="eyebrow">Features / จุดเด่น</div>
          <h2>Not just pretty. Precisely persuasive. / ไม่ใช่แค่ดูดี แต่ต้องสื่อสารได้อย่างมีประสิทธิภาพ.</h2>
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
          <div className="eyebrow">Testimonials / ข้อคิดเห็น</div>
          <h2>They call it memorable. We call it effective. / คนอื่นอาจเรียกว่าจดจำได้ แต่เราเห็นว่ามันมีผลลัพธ์จริง.</h2>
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
          <div className="eyebrow">Pricing / ราคา</div>
          <h2>Choose the edition that suits your momentum. / เลือกตัวเลือกที่เหมาะกับความต้องการของคุณ.</h2>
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
        <div className="eyebrow">Contact / ติดต่อ</div>
        <h2>Ready to make your brand feel impossible to ignore? / พร้อมให้แบรนด์ของคุณโดดเด่นและจดจำได้ไหม?</h2>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 12 }}>
          <a href={`mailto:${profile.email}`} className="btn btn-primary">Email: {profile.email}</a>
          <a href={profile.website} className="btn btn-secondary" target="_blank" rel="noreferrer">Website</a>
          {profile.phone && <a href={`tel:${profile.phone}`} className="btn">{profile.phone}</a>}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">© 2026 {profile.name}</div>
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