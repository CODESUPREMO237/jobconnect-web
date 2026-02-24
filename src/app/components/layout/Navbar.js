'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/features' },
    { label: 'Jobs', href: '/jobs' },
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'About', href: '/about' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === '/';

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close menu on route change
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    const showTransparent = isHome && !scrolled;

    return (
        <nav className={`${styles.navbar} ${!showTransparent ? styles.scrolled : ''}`}>
            <div className={styles.navbarInner}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <img src="/app_icon.png" alt="JC" className={styles.logoIcon} />
                    <span>Job<span className={styles.logoGradient}>Connect</span></span>
                </Link>

                {/* Desktop Links */}
                <ul className={styles.navLinks}>
                    {NAV_ITEMS.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link href="/download" className={styles.navCta}>
                            Download App
                        </Link>
                    </li>
                </ul>

                {/* Mobile Toggle */}
                <button
                    className={`${styles.menuToggle} ${menuOpen ? styles.open : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={styles.menuBar} />
                    <span className={styles.menuBar} />
                    <span className={styles.menuBar} />
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
                {NAV_ITEMS.map((item) => (
                    <Link key={item.href} href={item.href} className={styles.mobileLink}>
                        {item.label}
                    </Link>
                ))}
                <Link href="/download" className={styles.mobileCta}>
                    Download App
                </Link>
            </div>
        </nav>
    );
}
