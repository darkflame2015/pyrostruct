import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata(
  '/contact/',
  'Contact Sagnik Datta | PyroStruct',
  'Discuss a website, store or SaaS application with Sagnik Datta. Contact PyroStruct by email or phone, or request a free 15-minute call.',
);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
