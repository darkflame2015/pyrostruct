import Link from 'next/link';
import { pageMetadata } from '@/lib/site';
import { projects } from '@/lib/projects';
import styles from './page.module.css';

export const metadata = pageMetadata(
  '/',
  'PyroStruct | Web Developer & SaaS Architect Sagnik Datta',
  'Sagnik Datta builds fast websites, e-commerce stores and SaaS applications at PyroStruct. Explore recent projects, compare prices and discuss your brief.',
);

const WebIcon = () => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const SaasIcon = () => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
    <line x1="14" y1="4" x2="10" y2="20" />
  </svg>
);

const DesignIcon = () => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r="2.5" />
    <path d="M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5z" />
    <path d="M2 17l5-5 4 4 4-4 7 7" />
  </svg>
);

const PerfIcon = () => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);

const services = [
  {
    icon: WebIcon,
    title: 'Web development',
    description: 'Responsive portfolios, business websites and online stores built around your content.',
  },
  {
    icon: SaasIcon,
    title: 'SaaS applications',
    description: 'Custom dashboards, APIs and databases that connect the people using your product.',
  },
  {
    icon: DesignIcon,
    title: 'UI/UX design',
    description: 'Page layouts and reusable interface components that feel familiar across devices.',
  },
  {
    icon: PerfIcon,
    title: 'Performance audits',
    description: 'A review of load times, layout shifts and slow interactions, with fixes ranked by impact.',
  },
];

const testimonials = [
  {
    quote: "Working with Sagnik was an absolute game changer. He delivered a stunning website ahead of schedule with zero friction.",
    author: "Sayantan Sen",
    role: "Project Manager"
  },
  {
    quote: "Sagnik is a true professional. The UI is gorgeous, the performance is flawless, and his attention to detail is unmatched.",
    author: "James Cole",
    role: "Technical Lead"
  },
  {
    quote: "Sagnik delivered a highly sophisticated enterprise SaaS architecture with flawless precision. Happy with his provided service.",
    author: "David Park",
    role: "CEO, DataForge"
  },
];

export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.copy}>
            <span className="section-label">Design &amp; development</span>
            <h1>Websites &amp; SaaS <span>built for speed.</span></h1>
            <p>
              I’m Sagnik Datta, the developer behind PyroStruct. I design and build
              custom websites, online stores and SaaS products for clients worldwide.
            </p>
            <div className={styles.actions}>
              <Link href="/contact/" className="btn btn-primary" prefetch={false}>
                Start a project <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/services/" className="btn btn-outline" prefetch={false}>View my work</Link>
            </div>
          </div>
          <div aria-hidden="true" className={styles.flame} />
        </div>
        <div className="container">
          <nav className={styles.work} aria-label="Selected projects">
            <span>Selected work</span>
            {projects.map(project => (
              <a key={project.link} href={project.link} target="_blank" rel="noopener noreferrer">
                {project.title} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section id="services" className="section container">
        <span className="section-label">Services</span>
        <h2 className="section-title">What I build</h2>
        <div className={`grid-4 ${styles.services}`}>
          {services.map(({ title, description, icon: Icon }) => (
            <article key={title}>
              <Icon />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.about}>
        <div className={`container section ${styles.aboutInner}`}>
          <div>
            <span className="section-label">About PyroStruct</span>
            <h2>One developer, from design to launch.</h2>
          </div>
          <div>
            <p>
              You work directly with me on the layout, the code and the launch.
              I use React, Next.js and TypeScript, and I offer ongoing support for
              content updates, performance and maintenance.
            </p>
            <Link href="/about/" prefetch={false} className="text-link">More about me <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <span className="section-label">Testimonials</span>
        <h2 className="section-title">What clients say</h2>
        <div className={`grid-3 ${styles.quotes}`}>
          {testimonials.map(({ quote, author, role }) => (
            <figure key={author}>
              <blockquote>“{quote}”</blockquote>
              <figcaption>{author}<span>{role}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={`container ${styles.cta}`}>
        <h2>Have a project in mind?</h2>
        <div className={styles.actions}>
          <Link href="/contact/" className="btn btn-primary" prefetch={false}>Start a project <span aria-hidden="true">↗</span></Link>
          <Link href="/pricing/" className="btn btn-outline" prefetch={false}>See pricing</Link>
        </div>
      </section>
    </>
  );
}
