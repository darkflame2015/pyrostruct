import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(
  '/pricing/',
  'Website & SaaS Pricing in INR | PyroStruct',
  'Compare four PyroStruct website and SaaS plans, their features, project timelines and maintenance options. View prices in INR, USD, EUR or CAD.',
);

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
