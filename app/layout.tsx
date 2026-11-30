import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Rojgar Alert — Your Job, Your New Beginning!',
  description: 'India\'s trusted job portal for government jobs, private jobs, work-from-home opportunities, admit cards, results, answer keys, syllabi, exam calendars, scholarships, and career guidance.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Rojgar Alert — Your Job, Your New Beginning!',
    description: 'India\'s trusted job portal for government jobs, private jobs, and career guidance.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Rojgar Alert',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen flex flex-col bg-white">
        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}