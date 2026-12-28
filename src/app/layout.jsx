import { Fraunces, Merriweather, Work_Sans } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SmoothScroll from '../components/motion/SmoothScroll';
import Animations from '../components/motion/Animations';
import { getSettings } from '../lib/store';
import { getSession } from '../lib/session';

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap', axes: ['opsz'] });
const workSans = Work_Sans({ subsets: ['latin'], variable: '--font-work-sans', display: 'swap' });
// Logo lettering only.
const merriweather = Merriweather({ subsets: ['latin'], weight: '700', variable: '--font-logo', display: 'swap' });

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

export const dynamic = 'force-dynamic';

export const viewport = { themeColor: '#163056', width: 'device-width', initialScale: 1 };

export default async function RootLayout({ children }) {
  const [{ contact, social, topbar }, session] = await Promise.all([getSettings(), getSession()]);
  return (
    <html lang="en" className={`${fraunces.variable} ${workSans.variable} ${merriweather.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <Header
            contact={contact}
            topbar={topbar}
            user={session.user ? { email: session.user.email } : null}
            profile={session.profile ? { full_name: session.profile.full_name, role: session.profile.role } : null}
          />
          <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
          <Footer contact={contact} social={social} />
          <SmoothScroll />
          <Animations />
        </div>
      </body>
    </html>
  );
}
