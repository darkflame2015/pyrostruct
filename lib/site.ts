import type { Metadata } from 'next';

export const siteUrl = 'https://pyrostruct.in';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteUrl + path;
  const image = { url: siteUrl + '/1.png', width: 500, height: 200, alt: 'PyroStruct Software Solutions' };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'PyroStruct',
      title,
      description,
      url,
      images: [image],
    },
    twitter: { card: 'summary', title, description, images: [siteUrl + '/2.png'] },
  };
}

// Keep the public business details in sync with the footer and About page.
export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': siteUrl + '/#website',
      name: 'PyroStruct',
      url: siteUrl + '/',
      publisher: { '@id': siteUrl + '/#studio' },
    },
    {
      '@type': 'Organization',
      '@id': siteUrl + '/#studio',
      name: 'PyroStruct',
      url: siteUrl + '/',
      logo: siteUrl + '/1.png',
      email: 'sagnik@pyrostruct.in',
      telephone: '+919080930713',
      sameAs: ['https://www.instagram.com/pyrostruct/'],
      member: { '@id': siteUrl + '/about/#sagnik' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Design and development services',
        itemListElement: [
          'Web development', 'SaaS development', 'UI/UX design', 'Website performance audits',
        ].map(name => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name, provider: { '@id': siteUrl + '/#studio' } },
        })),
      },
    },
    {
      '@type': 'Person',
      '@id': siteUrl + '/about/#sagnik',
      name: 'Sagnik Datta',
      jobTitle: 'Web developer and SaaS architect',
      url: siteUrl + '/about/',
      sameAs: ['https://www.linkedin.com/in/sagnikdatta07', 'https://github.com/darkflame2015'],
    },
  ],
};
