'use client';

import Link from 'next/link';
import styles from './pricing-card.module.css';

interface PricingFeature {
  text: string;
  included: boolean;
}

interface PricingCardProps {
  tier: string;
  price: string;
  originalPrice?: string;
  discountPercentage?: string;
  period?: string;
  description: string;
  features: PricingFeature[];
  popular?: boolean;
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export function PricingCard({
  tier,
  price,
  originalPrice,
  discountPercentage,
  period = '/project',
  description,
  features,
  popular = false,
  ctaText = 'Pay',
  ctaHref = '/contact/',
  onCtaClick,
}: PricingCardProps) {
  return (
    <article className={`${styles.card} ${popular ? styles.popular : ''}`}>
      {popular && (
        <div className={styles.badge}>Most Popular</div>
      )}

      <div className={styles.header}>
        <h2 className={styles.tier}>{tier}</h2>
        <p className={styles.desc}>{description}</p>
      </div>

      {originalPrice && discountPercentage && (
        <div className={styles.saleWrap}>
          <span className={styles.originalPrice}>{originalPrice}</span>
          <span className={styles.discountBadge}>{discountPercentage}</span>
        </div>
      )}

      <div className={styles.priceWrap}>
        <span className={styles.price}>{price}</span>
        <span className={styles.period}>{period}</span>
      </div>

      <ul className={styles.features}>
        {features.map((feature, i) => (
          <li key={i} className={`${styles.feature} ${!feature.included ? styles.excluded : ''}`}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              {feature.included ? (
                <polyline points="20 6 9 17 4 12" />
              ) : (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              )}
            </svg>
            <span>
              <span className={styles.srOnly}>{feature.included ? 'Included' : 'Not included'} — </span>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      {onCtaClick ? (
        <button
          aria-label={`Pay for ${tier}`}
          onClick={onCtaClick}
          className={`${styles.cta} ${popular ? styles.ctaPrimary : ''}`}
          style={{ width: '100%', cursor: 'pointer', appearance: 'none' }}
        >
          {ctaText}
        </button>
      ) : (
        <Link
          prefetch={false}
          href={ctaHref}
          className={`${styles.cta} ${popular ? styles.ctaPrimary : ''}`}
        >
          {ctaText}
        </Link>
      )}
    </article>
  );
}
