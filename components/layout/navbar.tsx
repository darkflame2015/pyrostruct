'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './navbar.module.css';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/services/', label: 'Services' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/contact/', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const links = navLinks.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      prefetch={false}
      aria-current={pathname === href || pathname + '/' === href ? 'page' : undefined}
    >{label}</Link>
  ));

  return (
    <header className={styles.header}>
      <nav className={`container ${styles.nav}`} aria-label="Main">
        <Link href="/" prefetch={false}>
          <Image src="/wordmark.webp" alt="PyroStruct" width={184} height={74} className={styles.logo} preload />
        </Link>
        <div className={styles.links}>{links}</div>
        <Link href="/contact/" prefetch={false} className={`btn btn-outline ${styles.cta}`}>
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
        <details id="nav-menu" className={styles.mobile}>
          <summary aria-label="Toggle navigation"><span /><span /></summary>
          <div className={styles.mobileLinks}>{links}</div>
        </details>
      </nav>
    </header>
  );
}
