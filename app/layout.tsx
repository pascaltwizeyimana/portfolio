import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Basketball Developer Portfolio',
  description: 'Next.js + TypeScript portfolio showcasing software development, cybersec basics, and basketball-inspired branding.',
  icons: [{ rel: 'icon', url: '/favicon.svg', type: 'image/svg+xml' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
