import { Fraunces, Work_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import Header from '../components/Header';
import PublicOnly from '../components/PublicOnly';
import Footer from '../components/Footer';
import { getSettings } from '../lib/store';

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap', axes: ['opsz'] });
const workSans = Work_Sans({ subsets: ['latin'], variable: '--font-work-sans', display: 'swap' });
// Logo lettering: Merriweather Bold (Open Font License), cut down to the letters of "BuildSoftTech".
const logoFont = localFont({ src: './fonts/logo.woff2', weight: '700', variable: '--font-logo', display: 'swap', adjustFontFallback: 'Times New Roman' });

export const metadata = {
  metadataBase: new URL('https://buildsofttechin.vercel.app'),
  title: {
    default: 'BuildSoftTech: Software Training, Research & Patent Support, Pune',
    template: '%s | BuildSoftTech',
  },
  description: 'Software training, internships, research publication assistance, patent services and academic book publishing in Pune.',
  openGraph: {
    type: 'website',
    title: 'BuildSoftTech: Software Training, Research & Patent Support, Pune',
    description: 'Build skills. Advance research. Protect innovation.',
    images: ['/images/home.jpg'],
  },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: '#163056', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }) {
  const { contact, social, topbar } = await getSettings();
  return (
    <html lang="en" className={`${fraunces.variable} ${workSans.variable} ${logoFont.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <PublicOnly>
            <Header topbar={topbar} />
          </PublicOnly>
          <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
          <PublicOnly><Footer contact={contact} social={social} /></PublicOnly>
        </div>
      </body>
    </html>
  );
}
