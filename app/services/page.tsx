import Link from 'next/link';
import { projects } from '@/lib/projects';
import { pageMetadata } from '@/lib/site';
import styles from './page.module.css';

export const metadata = pageMetadata(
  '/services/',
  'Web Development Services & Portfolio | PyroStruct',
  'Explore web development, UI/UX and SaaS projects by Sagnik Datta, from an e-commerce demo and B2B sourcing platform to a finance dashboard.',
);

export default function ServicesPage() {
  return (
    <>
      <section className={`container section ${styles.work}`}>
        <span className="section-label">Services &amp; portfolio</span>
        <h1>Selected work</h1>
        <p className={styles.intro}>
          I design and build online stores, websites and software for businesses.
          Explore these four projects, or <Link href="/#services" className="text-link" prefetch={false}>see all services</Link>.
        </p>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <a href={project.link} key={project.link} target="_blank" rel="noopener noreferrer" className={styles.card}>
              <span aria-hidden="true" className={styles.number}>0{index + 1}</span>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <span className="text-link">Visit website <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </section>
      <section className={`section ${styles.ctaSection}`}>
        <div className="container">
          <h2>What would you like to build?</h2>
          <Link href="/contact/" className="btn btn-primary" prefetch={false}>Start a project <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
