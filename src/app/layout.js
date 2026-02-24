import './globals.css';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollReveal from './components/ui/ScrollReveal';

export const metadata = {
  title: {
    default: 'JobConnect — Jobs & Marketplace for Cameroon',
    template: '%s | JobConnect',
  },
  description: 'Find jobs, buy & sell products, and connect with employers and sellers across Cameroon. Download JobConnect today.',
  openGraph: {
    title: 'JobConnect — Jobs & Marketplace for Cameroon',
    description: 'Your career and marketplace in one app. Browse jobs, trade products, and chat in real-time.',
    type: 'website',
    siteName: 'JobConnect',
  },
  icons: {
    icon: '/app_icon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <ScrollReveal>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ScrollReveal>
      </body>
    </html>
  );
}
