import { Inter, Syne, Cormorant_Garamond, Bebas_Neue, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { SearchModal } from '@/components/SearchModal';
import { AuthModal } from '@/components/AuthModal';
import { Metadata } from 'next';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  variable: '--font-bebas',
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'MAISON ARCHIVE | Premium Jackets Store',
    template: '%s | MAISON ARCHIVE'
  },
  description: 'An editorial project in brutalist luxury tailoring. Handcrafted shearling aviators, custom full-grain Italian leather overcoats, and 15oz Japanese selvedge denim jackets.',
  metadataBase: new URL('https://maison-archive.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'MAISON ARCHIVE | Premium Jackets Store',
    description: 'An editorial project in brutalist luxury tailoring. Handcrafted leather trenches, shearling aviators, and structured worker jackets.',
    url: 'https://maison-archive.com',
    siteName: 'MAISON ARCHIVE',
    images: [
      {
        url: '/images/shearling-aviator.png',
        width: 1200,
        height: 630,
        alt: 'MAISON ARCHIVE Premium Woolen Shearling Aviator',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAISON ARCHIVE | Premium Jackets Store',
    description: 'An editorial project in brutalist luxury tailoring.',
    images: ['/images/shearling-aviator.png'],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${cormorant.variable} ${bebasNeue.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink selection:bg-accent-red selection:text-paper">
        <CartProvider>
          <Header />
          <main className="flex-1 flex flex-col w-full">
            {children}
          </main>
          <Footer />
          
          {/* Overlays and Modals */}
          <CartDrawer />
          <WishlistDrawer />
          <SearchModal />
          <AuthModal />
        </CartProvider>
      </body>
    </html>
  );
}
