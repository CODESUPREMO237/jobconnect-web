import Link from 'next/link';
import styles from './Footer.module.css';

const PRODUCT_LINKS = [
    { label: 'Features', href: '/features' },
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'Jobs', href: '/jobs' },
    { label: 'Chat', href: '/chat' },
    { label: 'Payments', href: '/payments' },
];

const COMPANY_LINKS = [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'Download', href: '/download' },
];

const SUPPORT_LINKS = [
    { label: 'Help Center', href: '/help' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Community', href: '/contact' },
];

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.top}>
                    {/* Brand */}
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logoRow}>
                            <img src="/app_icon.png" alt="JC" className={styles.logoIcon} />
                            <span className={styles.logoText}>
                                Job<span className={styles.logoGradient}>Connect</span>
                            </span>
                        </Link>
                        <p className={styles.brandDesc}>
                            Cameroon&apos;s leading platform for jobs, marketplace, and real-time
                            connections. Powered by mobile money for seamless transactions.
                        </p>
                        <div className={styles.socials}>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Facebook">📘</a>
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Twitter">🐦</a>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Instagram">📸</a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">💼</a>
                        </div>
                    </div>

                    {/* Product */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Product</h4>
                        <ul className={styles.columnLinks}>
                            {PRODUCT_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={styles.columnLink}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Company</h4>
                        <ul className={styles.columnLinks}>
                            {COMPANY_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={styles.columnLink}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>Support</h4>
                        <ul className={styles.columnLinks}>
                            {SUPPORT_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={styles.columnLink}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {new Date().getFullYear()} JobConnect. All rights reserved.
                    </p>
                    <div className={styles.bottomLinks}>
                        <Link href="/privacy" className={styles.bottomLink}>Privacy Policy</Link>
                        <Link href="/terms" className={styles.bottomLink}>Terms of Service</Link>
                        <Link href="/help" className={styles.bottomLink}>Help Center</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
