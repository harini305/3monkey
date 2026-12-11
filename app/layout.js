import localFont from 'next/font/local';
import './globals.css';
import { brand } from '@/data/content';

// Font 1: Josefin Sans, the open-licence match for the logo's geometric caps (splayed M).
const display = localFont({
  src: './fonts/JosefinSans-var.woff2',
  weight: '100 700',
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: 'Arial',
});
// Font 2: Manrope, the body face already used on the original site.
const body = localFont({
  src: './fonts/Manrope-var.woff2',
  weight: '200 800',
  variable: '--font-body',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

export const metadata = {
  metadataBase: new URL('https://3monkeyslembongan.com'),
  title: '3 Monkeys Lembongan | Island Life, Fitness & Surf Resort',
  description:
    'Beachfront studios, a surf lodge, the Sunset Bar and Beach Club Cafe, a rooftop gym with sauna and ice bath, and surf trips in Jungutbatu, Nusa Lembongan.',
  openGraph: {
    title: '3 Monkeys Lembongan',
    description: 'Island life, fitness and surf on the beach at Jungutbatu, Nusa Lembongan.',
    images: ['/images/hero-courtyard-day.webp'],
    type: 'website',
  },
};

export const viewport = { themeColor: '#0B1F22' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Resort',
  name: brand.name,
  telephone: brand.phone,
  email: brand.email,
  image: 'https://3monkeyslembongan.com/images/hero-courtyard-day.webp',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Jl. Jungutbatu',
    addressLocality: 'Lembongan Island, Nusa Penida',
    addressRegion: 'Bali',
    postalCode: '80235',
    addressCountry: 'ID',
  },
  geo: { '@type': 'GeoCoordinates', latitude: -8.6656466, longitude: 115.4496793 },
  sameAs: [brand.instagram, brand.facebook],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#about" className="skip">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
