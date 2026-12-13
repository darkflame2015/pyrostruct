'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PricingCard } from '@/components/ui/pricing-card';
import styles from './page.module.css';

const initialCurrencies = [
  { code: 'INR', symbol: '₹', rate: 1, label: 'INR' },
  { code: 'USD', symbol: '$', rate: 1 / 83.5, label: 'US Dollar' },
  { code: 'EUR', symbol: '€', rate: 1 / 90.5, label: 'Euro' },
  { code: 'CAD', symbol: 'CA$', rate: 1 / 61.2, label: 'Canadian Dollar' },
];

const pricingTiers = [
  {
    tier: 'Starter',
    originalPrice: 18000,
    basePrice: 11999,
    period: '/project',
    description: 'Perfect for small businesses and personal portfolios needing a clean, professional online presence.',
    features: [
      { text: '1-2 pages vanilla stack', included: true },
      { text: 'Basic portfolio website', included: true },
      { text: 'Free .in domain included', included: true },
      { text: 'Mobile-first responsive design', included: true },
      { text: 'Contact form integration', included: true },
      { text: 'Custom mail & chatbot', included: false },
      { text: 'Premium animations', included: false },
      { text: 'E-commerce features', included: false },
    ],
  },
  {
    tier: 'Professional',
    originalPrice: 23000,
    basePrice: 18999,
    period: '/project',
    description: 'For growing brands that need a powerful, multi-page digital platform with better features.',
    features: [
      { text: 'Up to 5 page website', included: true },
      { text: 'Free .com domain support', included: true },
      { text: 'Own custom professional email', included: true },
      { text: 'Enhanced UI/UX features', included: true },
      { text: 'Advanced SEO setup', included: true },
      { text: 'Basic CMS integration', included: true },
      { text: 'Premium animations', included: false },
      { text: 'E-commerce features', included: false },
    ],
  },
  {
    tier: 'Premium',
    originalPrice: 32000,
    basePrice: 25999,
    period: '/project',
    description: 'High-quality site with premium animations, chatbot, and basic e-commerce capabilities.',
    popular: true,
    features: [
      { text: 'Quality site with premium animations', included: true },
      { text: 'AI Chatbot support included', included: true },
      { text: 'Basic E-commerce integration', included: true },
      { text: 'Free .com domain & custom mail', included: true },
      { text: 'Advanced CMS & Analytics', included: true },
      { text: 'Payment gateway setup', included: true },
      { text: 'Priority maintenance (3 months)', included: true },
      { text: 'Custom enterprise architecture', included: false },
    ],
  },
  {
    tier: 'Enterprise',
    originalPrice: 60000,
    basePrice: 44999,
    period: '+',
    description: 'Enterprise-grade architecture with custom add-ons for large businesses. Contact for precise pricing.',
    features: [
      { text: 'Enterprise-grade architecture', included: true },
      { text: 'Custom requirement add-ons', included: true },
      { text: 'Full-stack SaaS capabilities', included: true },
      { text: 'Dedicated server & cloud hosting', included: true },
      { text: 'Advanced security & compliance', included: true },
      { text: 'Unlimited pages & revisions', included: true },
      { text: 'Dedicated project manager', included: true },
      { text: '24/7 Priority support', included: true },
    ],
  },
];

const faqs = [
  {
    question: 'How long does a typical project take?',
    answer: 'Starter projects typically take 1-2 weeks, Professional projects 3-5 weeks, Premium 4-8 weeks, and Enterprise projects 8-16+ weeks depending on complexity. We provide detailed timelines during our initial consultation.',
  },
  {
    question: 'What technologies do you use?',
    answer: 'We work with modern frameworks including Next.js, React, TypeScript, GSAP for animations, Node.js, and various cloud platforms. Our tech stack is chosen based on your project\'s specific needs for optimal performance.',
  },
  {
    question: 'Do you offer ongoing maintenance?',
    answer: 'Yes! We offer maintenance plans starting at ₹5000/month that include security updates, performance monitoring, content updates, and priority bug fixes. This can be discussed after project delivery.',
  },
  {
    question: 'What\'s your payment structure?',
    answer: 'We typically work with a 50% upfront deposit and 50% upon project completion. For Enterprise projects, we can arrange milestone-based payments. We accept bank transfers and major international payment gateways.',
  },
  {
    question: 'Can I see examples of your work?',
    answer: 'Absolutely. Please check out our Services page for links to our recent projects, or contact us during our initial call for more relevant case studies.',
  },
  {
    question: 'What if I need changes after the project is delivered?',
    answer: 'Each plan includes revision rounds. Additional changes beyond the included rounds are billed at a competitive hourly rate. We also offer retainer agreements for ongoing collaboration.',
  },
];

export default function PricingPage() {
  const [activeCurrencyIndex, setActiveCurrencyIndex] = useState(0);
  const [currencies, setCurrencies] = useState(initialCurrencies);

  // INR is the base price. Only request rates when a visitor asks for a conversion.
  const [ratesRequested, setRatesRequested] = useState(false);
  async function selectCurrency(index: number) {
    setActiveCurrencyIndex(index);
    if (index === 0 || ratesRequested) return;
    setRatesRequested(true);
    try {
      const res = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.json');
      if (!res.ok) throw new Error('Rates unavailable');
      const rates = (await res.json()).inr;
      setCurrencies(initialCurrencies.map(currency => {
        const rate = rates?.[currency.code.toLowerCase()];
        return currency.code !== 'INR' && Number.isFinite(rate) && rate > 0
          ? { ...currency, rate }
          : currency;
      }));
    } catch {
      // Keep the fallback rates offline and allow a later retry.
      setRatesRequested(false);
    }
  }

  // Clean up body overflow if user leaves the page or uses the back button while Razorpay is open
  useEffect(() => {
    const handlePopState = () => {
      document.body.style.overflow = 'auto';
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const activeCurrency = currencies[activeCurrencyIndex];

  const handlePayment = async (tier: (typeof pricingTiers)[number], currentPrice: number) => {
    const { loadRazorpay } = await import('@/lib/razorpay');
    const res = await loadRazorpay();
    if (!res) {
      alert('Razorpay SDK failed to load. Are you online?');
      return;
    }

    const amount = Math.floor(currentPrice * activeCurrency.rate * 100);

    try {
      // 1. Create order on the backend securely
      const orderResponse = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amount,
          currency: activeCurrency.code,
        })
      });

      const contentType = orderResponse.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Server configuration error: Payment gateway might not be set up correctly.');
      }

      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      // 2. Initialize Razorpay with the Order ID
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'YOUR_KEY_ID',
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: 'PyroStruct',
        description: `${tier.tier} Plan`,
        image: '/2.png',
        order_id: orderData.order.id, // Required for live transactions
        handler: async function (response: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) {
          // 3. Verify payment signature on the backend
          try {
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyData.isAuthentic) {
              alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}. We will contact you shortly.`);
            } else {
              alert('Payment verification failed. If money was deducted, please contact support.');
            }
          } catch (err) {
            console.error('Verification error', err);
            alert('Payment processed, but automatic verification failed. We will manually verify and contact you.');
          }
        },
        prefill: {
          name: '',
          email: '',
          contact: ''
        },
        theme: {
          color: '#0a0a0a'
        },
        modal: {
          ondismiss: function() {
            document.body.style.overflow = 'auto';
          }
        }
      };

      const { Razorpay } = window as Window & {
        Razorpay?: new (settings: typeof options) => { open: () => void };
      };
      if (!Razorpay) throw new Error('Razorpay is unavailable. Please try again.');
      const paymentObject = new Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.error('Checkout error:', err);
      alert(err instanceof Error ? err.message : 'Something went wrong initiating the payment.');
    }
  };

  const formatPrice = (basePrice: number) => {
    const converted = basePrice * activeCurrency.rate;
    // Format with commas, no decimals for large numbers
    return `${activeCurrency.symbol}${converted.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  };

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <span className="section-label">Pricing</span>
          </div>
          <h1>Website &amp; SaaS plans</h1>
          <p className={styles.heroSubtitle}>
            Compare features and starting prices for a personal website, an online store or a custom application.
          </p>

          <div className={styles.currencyToggle}>
            {currencies.map((currency, idx) => (
              <button
                key={currency.code}
                className={`${styles.currencyBtn} ${idx === activeCurrencyIndex ? styles.currencyActive : ''}`}
                aria-pressed={idx === activeCurrencyIndex}
                onClick={() => selectCurrency(idx)}
              >
                {currency.code}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className={styles.pricingGrid}>
        <div className="container">
          <div className="grid-4">
            {pricingTiers.map((tier) => {
              const isEnterprise = tier.tier === 'Enterprise';
              const discount = Math.round(((tier.originalPrice - tier.basePrice) / tier.originalPrice) * 100);
              return (
                <PricingCard
                  key={tier.tier}
                  tier={tier.tier}
                  price={formatPrice(tier.basePrice)}
                  originalPrice={formatPrice(tier.originalPrice)}
                  discountPercentage={`${discount}% OFF`}
                  period={tier.period}
                  description={tier.description}
                  features={tier.features}
                  popular={tier.popular}
                  ctaText={isEnterprise ? 'Contact Us' : 'Pay'}
                  onCtaClick={!isEnterprise ? () => handlePayment(tier, tier.basePrice) : undefined}
                />
              );
            })}
          </div>

          <div className={styles.pricingNote}>
            Prices are estimates based on project scope. Currency conversions are approximate.
            <br />
            <Link href="/contact/" prefetch={false} className="text-link">
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`section ${styles.faqSection}`}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span className="section-label">FAQ</span>
            <h2>Common questions</h2>
          </div>
          <div className={styles.faqList}>
            {faqs.map(faq => (
              <details key={faq.question} name="pricing" className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  {faq.question}
                  <svg aria-hidden="true" className={styles.faqChevron} width="20" height="20"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className={styles.faqAnswer}><p>{faq.answer}</p></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`section ${styles.ctaSection}`}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Let’s discuss your project</h2>
          <p style={{ color: 'var(--fg-muted)', maxWidth: '500px', margin: '16px auto 32px' }}>
            Not sure which plan is right for you? Let&apos;s chat and find the perfect fit for your needs.
          </p>
          <Link href="/contact/" prefetch={false} className="btn btn-primary">
            Get in Touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
