import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink, GitBranch, GraduationCap, Maximize2, Menu, X } from 'lucide-react';
import ThreeScene from '../components/ThreeScene';

const links = {
  email: 'mailto:sidhwanisneha@gmail.com',
  github: 'https://github.com/sidhwanisneha-droid/',
  linkedin: 'https://www.linkedin.com/in/sneha-sidhwani-297b51289/',
  leetcode: 'https://leetcode.com/u/sneha-sidhwani/',
};

const projects = [
  {
    id: 'documind', number: '01', name: 'DocuMind AI', category: 'Retrieval-augmented generation',
    intro: 'A document research workspace that turns dense PDFs into searchable, page-cited answers and study materials.',
    stack: ['Python', 'FastAPI', 'React', 'FAISS', 'BM25', 'Sentence Transformers', 'SQLite', 'Gemini API'],
    details: ['Hybrid retrieval with Reciprocal Rank Fusion', 'Page-level citations and extractive evidence fallback', 'Persistent vector storage and workspace-scoped documents'],
    screenshots: [
      { src: '/images/documind/workspace-dashboard.png', label: 'Workspace dashboard' },
      { src: '/images/documind/document-library.png', label: 'Document library' },
      { src: '/images/documind/document-chat.png', label: 'Document research chat' },
      { src: '/images/documind/smart-study-deck.png', label: 'Smart study deck' },
      { src: '/images/documind/document-summary.png', label: 'Document summary' },
      { src: '/images/documind/landing-page.png', label: 'Product landing page' },
    ],
  },
  {
    id: 'visualtrace', number: '02', name: 'VisualTrace', category: 'Visual search · Internship project',
    intro: 'An image search and face similarity system developed during my AI/ML internship, with vector similarity search and a visual-search workflow.',
    stack: ['Python', 'FastAPI', 'InsightFace', 'FAISS', 'ResNet-50'],
    details: ['512-dimensional face embeddings', 'FAISS cosine similarity with ResNet-50 fallback', 'Endpoints for indexing, searching, statistics, and health checks'],
    screenshots: [
      { src: '/images/visualtrace/landing-page.png', label: 'VisualTrace product page' },
      { src: '/images/visualtrace/image-search-workflow.png', label: 'Image search workflow' },
    ],
  },
  {
    id: 'expense-intelligence', number: '03', name: 'Expense Intelligence', category: 'Applied machine learning',
    intro: 'A personal finance analytics app for exploring transaction patterns, spotting spending leaks, and estimating overspending risk.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'SQLite', 'Streamlit'],
    details: ['Random Forest overspending-risk prediction', 'KMeans spending segmentation and expense leak detection', 'Automated insights, transaction analytics, and what-if simulation'],
    screenshots: [{ src: '/images/expense-intelligence/dashboard.png', label: 'Expense Intelligence dashboard' }],
  },
  {
    id: 'findback', number: '04', name: 'FindBack', category: 'Campus lost & found · Visual AI',
    intro: 'A campus network for reconnecting students with lost belongings through lightweight visual matching.',
    stack: ['React', 'TypeScript', 'MobileNetV3-Small', 'FAISS', 'Tailwind CSS'],
    details: ['Lost and found reports with photo and campus area', 'Visual similarity candidates from image and text signals', 'Private match messaging and campus reception handover'],
    screenshots: [{ src: '/images/projects/findback-homepage.webp', label: 'FindBack homepage' }],
  },
];

const skillGroups = [
  { label: 'Languages & data', items: ['Python', 'C++', 'SQL', 'Pandas', 'NumPy', 'SQLite', 'MySQL'] },
  { label: 'Machine learning', items: ['Random Forest', 'K-Means', 'PyTorch', 'Scikit-learn', 'InsightFace'] },
  { label: 'Search & systems', items: ['RAG', 'FAISS', 'BM25', 'Sentence Transformers', 'FastAPI'] },
];

const skills = skillGroups.flatMap((group) => group.items);
const activities = [
  { name: 'LinkPack', role: 'Event Management Lead', detail: 'Contributed to an event with 200+ registrations.', mark: 'LP', color: 'lilac' },
  { name: 'Edu4u', role: 'Event Management', detail: 'Supported events with 50+ registrations.', mark: 'E4', color: 'rose' },
  { name: 'BashCraft', role: 'Social Media & Content', detail: 'Social media and content contribution.', mark: 'BC', color: 'plum' },
  { name: 'ICreate', role: 'Design Team', detail: 'Designed posters and promotional creatives using Canva.', mark: 'IC', color: 'sand' },
  { name: 'EV Society', role: 'Technical Webinar Presentation', detail: 'Presented VisualTrace and its image similarity search workflow.', mark: 'EV', color: 'lilac', href: '#webinar' },
];

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        observer.unobserve(node);
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` }}>{children}</div>;
}

function ProjectCard({ project }) {
  const [active, setActive] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const current = project.screenshots[active];
  const step = (direction) => setActive((index) => (index + direction + project.screenshots.length) % project.screenshots.length);
  return (
    <article className="project-card" id={project.id}>
      <div className={`project-image-wrap project-image-wrap-${project.id}`}>
        {current ? <>
          <div className="project-image-top"><span><i /> Actual project screenshot</span><span>{String(active + 1).padStart(2, '0')} / {String(project.screenshots.length).padStart(2, '0')}</span></div>
          <img className={`project-image${project.id === 'findback' ? ' project-image-findback' : ''}`} src={current.src} alt={`${project.name}: ${current.label}`} loading="lazy" />
          {project.id === 'findback' && <button className="screenshot-expand" type="button" onClick={() => setPreviewOpen(true)} aria-label={`View full-size ${project.name} screenshot`}><Maximize2 size={15} /><span>VIEW FULL SCREENSHOT</span></button>}
          {project.screenshots.length > 1 && <>
            <div className="gallery-controls" aria-label={`${project.name} screenshot gallery`}>
              <span>{current.label}</span>
              <div>
                <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot"><ArrowLeft size={16} /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next screenshot"><ArrowRight size={16} /></button>
              </div>
            </div>
            <div className="gallery-dots" role="group" aria-label="Choose a screenshot">
              {project.screenshots.map((screenshot, index) => <button key={screenshot.src} className={index === active ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Show ${screenshot.label}`} aria-pressed={index === active} />)}
            </div>
          </>}
        </> : <div className="project-placeholder"><span>PROJECT VISUAL PENDING</span><strong>No FindBack screenshot<br />has been supplied yet.</strong><small>Add the actual screenshot to <code>public/images/projects/findback-homepage.webp</code></small><div aria-hidden="true"><i /><i /><i /></div></div>}
      </div>
      <div className="project-info">
        <div className="project-meta"><span>{project.number} / SELECTED WORK</span><span>{project.category}</span></div>
        <h3>{project.name}</h3>
        <p className="project-intro">{project.intro}</p>
        <ul>{project.details.map((detail) => <li key={detail}><span>↗</span>{detail}</li>)}</ul>
        <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
      {previewOpen && current && <div className="screenshot-lightbox" role="dialog" aria-modal="true" aria-label={`${project.name} screenshot preview`} onClick={(event) => { if (event.target === event.currentTarget) setPreviewOpen(false); }}><button className="screenshot-lightbox-close" type="button" onClick={() => setPreviewOpen(false)} aria-label="Close screenshot preview"><X size={20} /></button><img src={current.src} alt={`${project.name}: ${current.label}, full-size`} /></div>}
    </article>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.title = 'Sneha Sidhwani — AI/ML Engineer & Generative AI Developer';
    const countNodes = [...document.querySelectorAll('[data-count]')];
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      element.textContent = element.dataset.count;
      observer.unobserve(element);
    }), { threshold: 0.6 });
    countNodes.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return (
    <main className="portfolio">
      <header className="portfolio-nav">
        <a className="wordmark" href="#home" onClick={closeMenu}><span className="wordmark-symbol">s.</span><span>Sneha Sidhwani<small>AI / ML ENGINEER</small></span></a>
        <button className="mobile-menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {[['About', '#about'], ['Skills', '#skills'], ['Projects', '#work'], ['Journey', '#journey'], ['Contact', '#contact']].map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href={links.email} onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <Reveal><div className="eyebrow"><span className="status-dot" /> VIT · ARTIFICIAL INTELLIGENCE & MACHINE LEARNING</div></Reveal>
          <Reveal delay={70}><h1><span>SNEHA</span><em>SIDHWANI</em></h1></Reveal>
          <Reveal delay={130}><p className="hero-role">AI & ML ENGINEER <span>·</span> GENAI DEVELOPER</p></Reveal>
          <Reveal delay={180}><p className="hero-description">I build grounded AI systems for the way people search, learn, and make decisions — from cited document research to visual similarity and personal finance tools.</p></Reveal>
          <Reveal delay={240}><div className="hero-actions"><a className="button button-dark" href="#work">View projects <ArrowDownRight size={17} /></a><a className="button button-text" href="#contact">Contact me <ArrowUpRight size={17} /></a></div></Reveal>
          <Reveal delay={300}><div className="hero-footnote"><span>BASED IN INDIA</span><span>OPEN TO AI / ML OPPORTUNITIES</span></div></Reveal>
        </div>
        <Reveal className="hero-scene-panel" delay={120}><span className="scene-note">SYSTEMS / IN MOTION</span><ThreeScene mode="hero" label="Animated lavender and dusty-pink ribbons with subtle particles responding to pointer and scroll movement" /><span className="scene-caption">RETRIEVE <i /> REASON <i /> BUILD</span></Reveal>
        <Reveal className="portrait-reveal" delay={140}>
          <div className="portrait-frame"><img src="/images/profile/sneha-sidhwani-primary.png" alt="Sneha Sidhwani, AI/ML engineer" fetchPriority="high" /><span className="portrait-caption">SNEHA SIDHWANI <ArrowDown size={13} /></span></div>
          <div className="portrait-stamp" aria-hidden="true">AI / ML<br />IN PRACTICE<span>✳</span></div>
        </Reveal>
        <a className="scroll-cue" href="#about" aria-label="Scroll to about section"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
      </section>

      <section className="intro-section section-shell" id="about">
        <Reveal className="section-kicker"><span>01</span><span>PERSON / ENGINEER / BUILDER</span></Reveal>
        <div className="intro-grid">
          <Reveal className="intro-statement"><h2>Curiosity is where<br />good engineering <em>starts.</em></h2><p>Currently studying AI & ML at VIT, with a focus on building practical systems that connect research, models, and people.</p></Reveal>
          <div className="intro-side">
            <Reveal delay={80} className="intro-copy"><p>I’m pursuing a B.Tech in Artificial Intelligence and Machine Learning at VIT. I enjoy making complex information easier to search, understand, and act on.</p><p>Across document intelligence, visual search, and finance analytics, I bring a product mindset to the technical details: useful evidence, clear feedback, and interfaces people can trust.</p><a href={links.linkedin} target="_blank" rel="noreferrer" className="inline-link">A little more on LinkedIn <ArrowUpRight size={15} /></a></Reveal>
            <Reveal className="intro-portrait" delay={170}><img src="/images/profile/sneha-sidhwani-secondary.png" alt="Sneha Sidhwani wearing a grey saree in a garden" loading="lazy" /><span>OUTSIDE THE ALGORITHM</span></Reveal>
          </div>
        </div>
        <div className="facts-row">
          <Reveal className="fact"><span className="fact-value" data-count="8.39">0</span><span className="fact-label">CGPA · VIT</span></Reveal>
          <Reveal className="fact" delay={80}><span className="fact-value">2023—27</span><span className="fact-label">B.TECH · AI & ML</span></Reveal>
          <Reveal className="fact" delay={160}><span className="fact-value">AI × ML</span><span className="fact-label">AREAS OF FOCUS</span></Reveal>
        </div>
      </section>

      <section className="skills-section section-shell" id="skills">
        <Reveal className="section-kicker"><span>02</span><span>THE SKILL UNIVERSE</span></Reveal>
        <div className="skills-heading"><Reveal><h2>One connected<br /><em>technical universe.</em></h2></Reveal><Reveal delay={90}><p>Models, retrieval, data, and the systems that bring them together. Move across the scene to explore the orbit.</p></Reveal></div>
        <Reveal className="skills-universe" delay={100}>
          <div className="universe-visual"><ThreeScene mode="skills" label="Interactive rotating 3D technology universe" /><span className="universe-axis axis-one">LEARN</span><span className="universe-axis axis-two">RETRIEVE</span><span className="universe-axis axis-three">SHIP</span><span className="universe-core-label">AI <b>×</b> ML</span></div>
          <div className="universe-content"><div className="universe-intro"><span>TOOLS I BUILD WITH</span><strong>{String(skills.length).padStart(2, '0')} technologies</strong></div><div className="skill-chip-cloud">{skills.map((skill, index) => <span key={skill} style={{ '--chip-index': index }}>{skill}</span>)}</div><div className="universe-legend"><i /> Pointer-responsive · scroll-aware · reduced-motion friendly</div></div>
        </Reveal>
        <div className="skill-groups">{skillGroups.map((group, index) => <Reveal key={group.label} delay={index * 70} className="skill-group"><h3>{group.label}</h3><div>{group.items.map((item) => <span key={item}>{item}</span>)}</div></Reveal>)}</div>
      </section>

      <section className="work-section section-shell" id="work">
        <Reveal className="section-kicker"><span>03</span><span>SELECTED WORK</span></Reveal>
        <div className="work-heading"><Reveal><h2>Real problems.<br /><em>Built systems.</em></h2></Reveal><Reveal delay={90}><p>Four projects across document AI, visual search, finance, and campus community. Every preview uses a supplied product screenshot; FindBack is marked for its missing visual.</p></Reveal></div>
        <div className="project-list">{projects.map((project) => <Reveal key={project.id}><ProjectCard project={project} /></Reveal>)}</div>
      </section>

      <section className="webinar-section section-shell" id="webinar">
        <Reveal className="section-kicker"><span>04</span><span>TECHNICAL WEBINAR · EV SOCIETY</span></Reveal>
        <div className="webinar-feature">
          <Reveal className="webinar-visual" delay={90}>
            <div className="webinar-spotlight" />
            <div className="webinar-screen"><span>PROJECT WALKTHROUGH</span><strong>VISUAL<br /><em>TRACE</em></strong><i>IMAGE SIMILARITY · EMBEDDINGS · SEARCH</i></div>
            <div className="webinar-mic">LIVE<br />PRESENTATION</div>
            <div className="webinar-caption"><span>EV SOCIETY</span><span>TECHNICAL SESSION / VISUALTRACE</span></div>
          </Reveal>
          <Reveal className="webinar-copy" delay={150}>
            <span className="feature-label">SHARING THE WORK</span>
            <h2>From building<br />to <em>presenting.</em></h2>
            <p>Presented VisualTrace, demonstrating the project’s image similarity search workflow, face-based embeddings, visual search, and system functionality.</p>
            <div className="webinar-topics"><span>01 · FACE EMBEDDINGS</span><span>02 · VISUAL SEARCH</span><span>03 · SYSTEM WALKTHROUGH</span></div>
          </Reveal>
        </div>
      </section>

      <section className="beyond-section section-shell" id="journey">
        <Reveal className="section-kicker"><span>05</span><span>BEYOND THE CODE</span></Reveal>
        <div className="beyond-heading"><Reveal><h2>People make<br /><em>the work matter.</em></h2></Reveal><Reveal delay={80}><p>Teamwork, presentation, creativity, and getting a room full of people moving in the same direction.</p></Reveal></div>
        <div className="activity-grid">{activities.map((activity, index) => <Reveal key={activity.name} delay={index * 70} className={`activity-card activity-${activity.color}`}><span className="activity-mark">{activity.mark}</span><span className="activity-index">0{index + 1} / COMMUNITY</span><h3>{activity.name}</h3><p className="activity-role">{activity.role}</p><p className="activity-detail">{activity.detail}</p><ArrowUpRight size={18} className="activity-arrow" /></Reveal>)}</div>
        <Reveal className="soft-skills"><span>HOW I WORK WITH PEOPLE</span><div>{['Communication', 'Teamwork', 'Event coordination', 'Creativity', 'Presentation', 'Leadership'].map((skill) => <b key={skill}>{skill}</b>)}</div></Reveal>
      </section>

      <section className="experience-section section-shell" id="experience">
        <Reveal className="section-kicker"><span>06</span><span>EXPERIENCE & LEARNING</span></Reveal>
        <div className="experience-grid">
          <Reveal><h2>Learning by<br /><em>making things.</em></h2><p className="experience-lede">Applied AI, research workflows, and thoughtful product engineering.</p></Reveal>
          <div className="timeline">
            <Reveal className="timeline-item"><span className="timeline-date">2026 · INTERNSHIP</span><div><h3>AI/ML Intern</h3><p className="timeline-org">iTelematics Software Pvt. Ltd.</p><p>Worked on VisualTrace, an image search and face similarity system using InsightFace, FAISS, and a ResNet-50 fallback.</p></div><Code2 size={18} /></Reveal>
            <Reveal className="timeline-item" delay={90}><span className="timeline-date">2023 — 2027</span><div><h3>B.Tech · Artificial Intelligence & Machine Learning</h3><p className="timeline-org">Vellore Institute of Technology</p><p>CGPA 8.39</p></div><GraduationCap size={18} /></Reveal>
          </div>
        </div>
        <Reveal className="certification-band"><span>CERTIFICATIONS</span><div><b>Oracle AI Foundations</b><i /> <b>Coursera Applied ML</b><i /> <b>Infosys Pragati Path Cohort 9</b></div></Reveal>
      </section>

      <section className="contact-section section-shell" id="contact">
        <Reveal className="contact-overline"><span>07 / WHAT’S NEXT</span><span>HAVE A GOOD CHALLENGE?</span></Reveal>
        <Reveal><h2>Let’s build something<br /><em>that matters.</em></h2></Reveal>
        <Reveal delay={100}><a className="contact-email" href={links.email}>sidhwanisneha@gmail.com <ArrowUpRight size={20} /></a></Reveal>
        <Reveal delay={160} className="social-links">
          <a href={links.github} target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub <ExternalLink size={13} /></a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={13} /></a>
          <a href={links.leetcode} target="_blank" rel="noreferrer">LeetCode <ExternalLink size={13} /></a>
        </Reveal>
      </section>

      <footer className="portfolio-footer section-shell"><a href="#home" className="footer-mark">s.</a><span>Designed & built by Sneha Sidhwani</span><a href="#home">BACK TO TOP ↑</a><a className="product-link" href="/documind">Explore DocuMind AI <ArrowUpRight size={13} /></a><span>© {new Date().getFullYear()}</span></footer>
    </main>
  );
}
