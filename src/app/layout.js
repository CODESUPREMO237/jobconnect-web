import './globals.css';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollReveal from './components/ui/ScrollReveal';

export const metadata = {
  title: {
    default: 'HireNest — Jobs & Marketplace Platform',
    template: '%s | HireNest',
  },
  description: 'Find jobs, buy & sell products, and connect with employers and sellers. Download HireNest today.',
  openGraph: {
    title: 'HireNest — Jobs & Marketplace Platform',
    description: 'Your career and marketplace in one app. Browse jobs, trade products, and chat in real-time.',
    type: 'website',
    siteName: 'HireNest',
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
