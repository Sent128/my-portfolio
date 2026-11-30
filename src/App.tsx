import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Database,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Server,
  Smartphone,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  capabilities,
  clients,
  companyLabel,
  education,
  experiences,
  freelance,
  profile,
  projects,
  projectTypes,
  tagline,
  type CapabilityIcon,
  type CompanyId,
  type Experience as ExperienceItem,
  type Project,
  type ProjectType,
} from './data/portfolio';
import { siGithub, siLine } from 'simple-icons';
import { BrandIcon, TechIcon } from './components/TechIcon';
import profilePhoto from './assets/img/profile.jpg';

// ==================== Helpers ====================

/** Renders **bold** segments from the CV text. */
const RichText: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <React.Fragment key={i}>{part}</React.Fragment>,
    )}
  </>
);

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const projectCount = (company: CompanyId) => projects.filter((p) => p.company === company).length;

const typeLabel = (t: ProjectType) => projectTypes.find((x) => x.id === t)?.label ?? t;

/** Centered heading + one-line explanation, so every section says what it is for. */
const SectionHeading: React.FC<{ title: string; subtitle: string; light?: boolean }> = ({ title, subtitle, light }) => (
  <header className={`section-head${light ? ' section-head--light' : ''}`}>
    <h2>{title}</h2>
    <p>{subtitle}</p>
  </header>
);

/** A tech name with its logo. */
const TechChip: React.FC<{ name: string; main?: boolean }> = ({ name, main }) => (
  <li className={`chip${main ? ' chip--main' : ''}`}>
    <TechIcon name={name} />
    {name}
  </li>
);

const SOCIALS = [
  { label: 'GitHub', href: profile.github, icon: <BrandIcon icon={siGithub} /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <Linkedin size={20} aria-hidden /> },
  { label: 'LINE', href: `https://line.me/ti/p/~${profile.line}`, icon: <BrandIcon icon={siLine} /> },
  { label: 'Email', href: `mailto:${profile.email}`, icon: <Mail size={20} aria-hidden /> },
];

const SocialIcons: React.FC<{ className?: string }> = ({ className = '' }) => (
  <ul className={`socials ${className}`}>
    {SOCIALS.map((s) => (
      <li key={s.label}>
        <a
          href={s.href}
          aria-label={s.label}
          title={s.label}
          {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {s.icon}
        </a>
      </li>
    ))}
  </ul>
);

// ==================== Navbar ====================

const NAV = [
  { id: 'services', label: 'What I build' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/** Highlights the nav link for the section currently in view. */
const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
};

const NAV_IDS = NAV.map((n) => n.id);

const Navbar: React.FC = () => {
  const active = useActiveSection(NAV_IDS);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="container nav-inner">
        <button className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Sent<span>128</span>
        </button>
        <div className="nav-links">
          {NAV.map((item) => (
            <button
              key={item.id}
              className={active === item.id ? 'is-active' : ''}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={() => scrollToId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <a className="btn btn-primary btn-sm nav-cta" href={`mailto:${profile.email}`}>
          Hire me
        </a>
      </div>
    </nav>
  );
};

// ==================== Hero ====================

const Hero: React.FC = () => {
  const stats = [
    { value: '12+', label: 'Years experience' },
    { value: String(experiences.length), label: 'Companies' },
    { value: String(projects.length), label: 'Projects shown' },
  ];

  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-hello">Hi, I'm</p>
          <h1 className="hero-name">
            <span className="hero-first">{profile.firstName}</span>{' '}
            <span className="hero-last">{profile.lastName}</span>
          </h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-tagline">{tagline}</p>
          <div className="accent-bar" />
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollToId('portfolio')}>
              View my work <ArrowRight size={18} aria-hidden />
            </button>
            <button className="btn btn-outline" onClick={() => scrollToId('contact')}>
              Contact me
            </button>
            <SocialIcons className="socials--hero" />
          </div>
          <dl className="hero-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="hero-photo">
          <img src={profilePhoto} alt={`${profile.firstName} ${profile.lastName}`} width={720} height={960} />
        </figure>
      </div>
      <div className="clients">
        <div className="container">
          <p className="clients-label">Selected clients</p>
          <ul className="clients-list">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

// ==================== What I build ====================

const CAPABILITY_ICONS: Record<CapabilityIcon, LucideIcon> = {
  web: Monitor,
  server: Server,
  ai: Bot,
  mobile: Smartphone,
  database: Database,
  cms: Globe,
};

const Services: React.FC = () => (
  <section id="services" className="section section--tint">
    <div className="container">
      <SectionHeading title="What I Build" subtitle="Skills grouped by the kind of work, with the tools I reach for first." />
      <div className="services-grid">
        {capabilities.map((c) => {
          const Icon = CAPABILITY_ICONS[c.icon];
          return (
            <article key={c.title} className={`service-card${c.icon === 'ai' ? ' service-card--new' : ''}`}>
              <div className="service-icon" aria-hidden>
                <Icon size={26} strokeWidth={1.8} />
              </div>
              <h3>
                {c.title}
                {c.icon === 'ai' && <span className="badge">New</span>}
              </h3>
              <p className="service-desc">{c.description}</p>
              <div className="service-tech">
                <span className="service-tech-label">Main</span>
                <ul className="chips">
                  {c.main.map((t) => (
                    <TechChip key={t} name={t} main />
                  ))}
                </ul>
              </div>
              {c.other.length > 0 && (
                <div className="service-tech">
                  <span className="service-tech-label">Also</span>
                  <ul className="chips">
                    {c.other.map((t) => (
                      <TechChip key={t} name={t} />
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

// ==================== Portfolio ====================

/** Browse by kind of work; the experience timeline can also narrow it to one company. */
type Filter = { kind: 'all' } | { kind: 'type'; type: ProjectType } | { kind: 'company'; company: CompanyId };

const ALL: Filter = { kind: 'all' };

const Lightbox: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  const [index, setIndex] = useState(0);
  const total = project.images.length;
  const go = useCallback((delta: number) => setIndex((i) => (i + delta + total) % total), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [go, onClose]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <header className="lightbox-head">
          <div>
            <p className="lightbox-company">
              {companyLabel[project.company]} · {project.category}
            </p>
            <h3>{project.title}</h3>
            <p className="lightbox-desc">{project.description}</p>
          </div>
          {total > 1 && (
            <span className="lightbox-count">
              {index + 1} / {total}
            </span>
          )}
          <button className="lightbox-close" onClick={onClose} aria-label="Close">
            <X size={22} />
          </button>
        </header>
        <div className={`lightbox-stage${project.portrait ? ' lightbox-stage--portrait' : ''}`}>
          <img key={index} src={project.images[index]} alt={`${project.title} screenshot ${index + 1}`} />
        </div>
        {total > 1 && (
          <footer className="lightbox-foot">
            <button className="lightbox-arrow" onClick={() => go(-1)} aria-label="Previous screenshot">
              ‹
            </button>
            <div className="lightbox-thumbs">
              {project.images.map((src, i) => (
                <button
                  key={src}
                  className={i === index ? 'is-active' : ''}
                  onClick={() => setIndex(i)}
                  aria-label={`Screenshot ${i + 1}`}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <button className="lightbox-arrow" onClick={() => go(1)} aria-label="Next screenshot">
              ›
            </button>
          </footer>
        )}
      </div>
    </div>
  );
};

const Portfolio: React.FC<{ filter: Filter; setFilter: (f: Filter) => void }> = ({ filter, setFilter }) => {
  const [open, setOpen] = useState<Project | null>(null);
  const visible = useMemo(() => {
    if (filter.kind === 'type') return projects.filter((p) => p.type === filter.type);
    if (filter.kind === 'company') return projects.filter((p) => p.company === filter.company);
    return projects;
  }, [filter]);

  const tabs: { key: string; label: string; count: number; value: Filter }[] = [
    { key: 'all', label: 'All', count: projects.length, value: ALL },
    ...projectTypes.map((t) => ({
      key: t.id,
      label: t.label,
      count: projects.filter((p) => p.type === t.id).length,
      value: { kind: 'type', type: t.id } as Filter,
    })),
  ];
  const isActive = (f: Filter) =>
    f.kind === filter.kind && (f.kind !== 'type' || (filter.kind === 'type' && f.type === filter.type));

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <SectionHeading title="Portfolio" subtitle="Real projects with screenshots. Filter by the kind of work you need." />
        <div className="filters" role="tablist" aria-label="Filter projects">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={isActive(t.value)}
              className={isActive(t.value) ? 'is-active' : ''}
              onClick={() => setFilter(t.value)}
            >
              {t.label}
              <span>{t.count}</span>
            </button>
          ))}
        </div>
        {filter.kind === 'company' && (
          <p className="filter-note">
            Showing projects from <strong>{companyLabel[filter.company]}</strong>
            <button onClick={() => setFilter(ALL)}>
              <X size={14} aria-hidden /> Show all
            </button>
          </p>
        )}

        <div className="portfolio-grid">
          {visible.map((p) => (
            <article key={p.id} className="project-card">
              <button className="project-cover" onClick={() => setOpen(p)} aria-label={`Open ${p.title} screenshots`}>
                <img
                  src={p.images[0]}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  style={p.coverPosition ? { objectPosition: p.coverPosition } : undefined}
                />
                <span className="project-view">View screenshots</span>
                {p.images.length > 1 && <span className="project-shots">{p.images.length}</span>}
              </button>
              <div className="project-body">
                <p className="project-meta">
                  <span className={`project-type project-type--${p.type}`}>{typeLabel(p.type)}</span>
                  <span>{companyLabel[p.company]}</span>
                </p>
                <h3>{p.title}</h3>
                <p className="project-desc">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

// ==================== Experience ====================

const TimelineEntry: React.FC<{ exp: ExperienceItem; onShowProjects: (c: CompanyId) => void }> = ({
  exp,
  onShowProjects,
}) => {
  const count = projectCount(exp.id);
  return (
    <li className="tl-item">
      <span className="tl-dot" aria-hidden>
        <Briefcase size={16} />
      </span>
      {exp.period && (
        <span className="tl-date" aria-hidden>
          {exp.period}
        </span>
      )}
      <div className="tl-card">
        {exp.period && <span className="tl-period">{exp.period}</span>}
        <h3>{exp.company}</h3>
        <p className="tl-role">
          {exp.role}
          {exp.location && <span> · {exp.location}</span>}
        </p>
        <ul className="tl-bullets">
          {exp.highlights.map((h, i) => (
            <li key={i}>
              <RichText text={h} />
            </li>
          ))}
        </ul>
        {exp.tech.length > 0 && (
          <ul className="chips chips--sm" aria-label="Tech stack">
            {exp.tech.map((t) => (
              <TechChip key={t} name={t} />
            ))}
          </ul>
        )}
        {count > 0 && (
          <button className="tl-link" onClick={() => onShowProjects(exp.id)}>
            See {count} project{count > 1 ? 's' : ''} <ArrowRight size={16} aria-hidden />
          </button>
        )}
      </div>
    </li>
  );
};

const Experience: React.FC<{ onShowProjects: (c: CompanyId) => void }> = ({ onShowProjects }) => (
  <section id="experience" className="section section--tint">
    <div className="container">
      <SectionHeading title="Experience" subtitle="12 years of working life, newest first." />
      <ol className="timeline">
        {experiences.map((exp) => (
          <TimelineEntry key={exp.id} exp={exp} onShowProjects={onShowProjects} />
        ))}
        <TimelineEntry exp={freelance} onShowProjects={onShowProjects} />
        <li className="tl-item">
          <span className="tl-dot tl-dot--edu" aria-hidden>
            <GraduationCap size={16} />
          </span>
          <span className="tl-date" aria-hidden>
            {education.period}
          </span>
          <div className="tl-card">
            <span className="tl-period">{education.period}</span>
            <h3>{education.school}</h3>
            <p className="tl-role">
              {education.program} · {education.department}
            </p>
            <p className="tl-gpa">GPA {education.gpa}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
);

// ==================== Contact ====================

const Contact: React.FC = () => {
  const items: { icon: React.ReactNode; label: string; value: string; href?: string }[] = [
    { icon: <Mail size={22} />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone size={22} />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^\d+]/g, '')}` },
    {
      icon: <BrandIcon icon={siLine} size={22} />,
      label: 'LINE',
      value: profile.line,
      href: `https://line.me/ti/p/~${profile.line}`,
    },
    { icon: <MapPin size={22} />, label: 'Location', value: profile.location },
  ];

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          title="Let's Work Together"
          subtitle="Have a web app, back-office system or AI chatbot in mind? Send me a message and I'll get back to you."
          light
        />
        <div className="contact-cta">
          <a href={`mailto:${profile.email}`} className="btn btn-light">
            <Mail size={18} aria-hidden /> Email me
          </a>
        </div>
        <div className="contact-grid">
          {items.map(({ icon, label, value, href }) => {
            const body = (
              <>
                <span className="contact-icon" aria-hidden>
                  {icon}
                </span>
                <span className="contact-label">{label}</span>
                <span className="contact-value">{value}</span>
              </>
            );
            return href ? (
              <a
                key={label}
                className="contact-item"
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {body}
              </a>
            ) : (
              <div key={label} className="contact-item">
                {body}
              </div>
            );
          })}
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            <BrandIcon icon={siGithub} size={18} /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin size={18} aria-hidden /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <SocialIcons className="socials--footer" />
      © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
    </div>
  </footer>
);

// ==================== Main App ====================

const App: React.FC = () => {
  const [filter, setFilter] = useState<Filter>(ALL);

  const showProjects = (company: CompanyId) => {
    setFilter({ kind: 'company', company });
    scrollToId('portfolio');
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio filter={filter} setFilter={setFilter} />
        <Experience onShowProjects={showProjects} />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
