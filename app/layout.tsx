import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Client-Finding AI Assistant (Free Tools Version)',
  description: 'Simulated search and lead generation for digital product and social media niches.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
