import type { Metadata, Viewport } from 'next';
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'PAUSEPOINT — Spot the Manipulation. Break the Pressure. Protect the Person.',
    template: '%s | PAUSEPOINT',
  },
  description:
    'AI-powered scam intelligence platform. Analyze suspicious messages for manipulation tactics, get context-specific Pause Protocol guidance, and access Indian cyber safety resources.',
  keywords: [
    'scam detection',
    'fraud prevention',
    'cyber security',
    'digital arrest',
    'voice cloning',
    'phishing',
    'India',
    'cybercrime',
    'CERT-In',
  ],
  authors: [{ name: 'Shridhar' }],
  creator: 'Shridhar',
  publisher: 'PAUSEPOINT',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://pausepoint.vercel.app',
    siteName: 'PAUSEPOINT',
    title: 'PAUSEPOINT — Spot the Manipulation. Break the Pressure. Protect the Person.',
    description:
      'AI-powered scam intelligence for India. Analyze messages, learn manipulation tactics, follow the Pause Protocol.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PAUSEPOINT — Spot the Manipulation',
    description: 'AI-powered scam intelligence for India.',
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-screen bg-background text-foreground flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
