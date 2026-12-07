import type { Metadata } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://prodraincleaning.ca';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'Frozen Pipes & Drains in Winnipeg: How to Thaw Safely',
  description:
    'Frozen pipe or frozen drain in Winnipeg? How to thaw water pipes and shower, sink or floor drains safely, what never to use, and when to call a pro 24/7.',
  alternates: {
    canonical: `${baseUrl}/blog/frozen-pipes-winnipeg-how-to-thaw-safely`,
  },
  openGraph: {
    title: 'Frozen Pipes & Drains in Winnipeg: How to Thaw Safely',
    description:
      'Frozen pipe or frozen drain in Winnipeg? How to thaw water pipes and shower, sink or floor drains safely, what never to use, and when to call a pro 24/7.',
    url: `${baseUrl}/blog/frozen-pipes-winnipeg-how-to-thaw-safely`,
    type: 'article',
    images: [{ url: '/assets/images/og/og-default.jpg', width: 1200, height: 630, alt: 'Pro Drain Cleaning — 24/7 drain and sewer service in Winnipeg' }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
