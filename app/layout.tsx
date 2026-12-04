import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'আমার চৌগাছা Admin | CMS & Management Dashboard',
  description: 'Amar Chougachha Admin Dashboard — Manage Unions, Villages, Schools, Hospitals, Attractions, News, Gallery, Emergency Contacts, Banners, Users & SEO.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
