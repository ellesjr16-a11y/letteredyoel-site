import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import Link from 'next/link';
import { settings } from '@/lib/content';
import GlobalNav from '@/components/GlobalNav';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://letteredyoel.com'),
  title: { default: 'Lettered Yoel · Joel Kwasi Asare-Apawu', template: '%s · Lettered Yoel' },
  description:
    'Joel Kwasi Asare-Apawu, thinking aloud. Founder, security operations, academic research and creative work, gathered in one home. Prague.',
};

export const viewport: Viewport = { themeColor: '#fbfbfd' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <a href="#main" className="vh">Skip to content</a>
        {settings.announcement.show && settings.announcement.text && (
          <div className="ribbon">
            <p>
              {settings.announcement.text}
              {settings.announcement.link && settings.announcement.linkText && (
                <>{' '}<Link href={settings.announcement.link}>{settings.announcement.linkText}</Link></>
              )}
            </p>
          </div>
        )}
        <GlobalNav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
