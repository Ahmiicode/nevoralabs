import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GlobalBackground from '@/components/GlobalBackground';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata = {
  metadataBase: new URL('https://www.nevoraalabs.com'),
  title: {
    default: 'Nevora Labs | Business Websites & AI Automation',
    template: '%s | Nevora Labs',
  },
  description: 'Nevora Labs designs business websites, ecommerce stores and practical AI automation systems for companies in the USA, UK and UAE.',
  keywords: ['business website design', 'custom website development', 'AI business automation', 'ecommerce development', 'website redesign'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Nevora Labs',
    title: 'Nevora Labs | Business Websites & AI Automation',
    description: 'Professional websites and automation systems that help businesses win enquiries, save time and grow.',
    images: [{ url: '/logo-full.png', width: 1200, height: 630, alt: 'Nevora Labs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nevora Labs | Business Websites & AI Automation',
    description: 'Professional websites and practical automation systems for growing businesses.',
    images: ['/logo-full.png'],
  },
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'googlebee9f88c43dcc220',
  },
  icons: {
    icon: [
      {
        url: '/logo.png',
        type: 'image/png',
      },
    ],
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="relative text-[#021024] dark:text-[#C1E8FF] antialiased transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                  {
                    '@type': 'Organization',
                    '@id': 'https://www.nevoraalabs.com/#organization',
                    name: 'Nevora Labs',
                    url: 'https://www.nevoraalabs.com',
                    email: 'info@nevoraalabs.com',
                    logo: 'https://www.nevoraalabs.com/logo-full.png',
                  },
                  {
                    '@type': 'WebSite',
                    '@id': 'https://www.nevoraalabs.com/#website',
                    url: 'https://www.nevoraalabs.com',
                    name: 'Nevora Labs',
                    publisher: { '@id': 'https://www.nevoraalabs.com/#organization' },
                  },
                ],
              }),
            }}
          />
          <GlobalBackground />

          <div 
            className="pointer-events-none fixed inset-0 z-[1] h-full w-full opacity-[0.03] dark:opacity-[0.05] mix-blend-overlay" 
            style={{ 
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
            }}
          />

          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}