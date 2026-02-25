import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero} id="hero">
            <div className={styles.blob + ' ' + styles.blob1} />
            <div className={styles.blob + ' ' + styles.blob2} />
            <div className={styles.blob + ' ' + styles.blob3} />
            <div className={styles.gridOverlay} />

            <div className={styles.heroInner}>
                <div className={styles.heroContent}>
                    <div className={styles.heroBadge}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                        </svg>
                        Cameroon&apos;s #1 Job &amp; Marketplace App
                    </div>

                    <h1 className={styles.heroTitle}>
                        Your Career &amp; Marketplace{' '}
                        <span className={styles.heroHighlight}>in One App</span>
                    </h1>

                    <p className={styles.heroDescription}>
                        Find your dream job, buy &amp; sell products, and connect with employers
                        and sellers across Cameroon — all powered by mobile money.
                    </p>

                    <div className={styles.heroButtons}>
                        <Link href="/download" className={styles.heroBtnPrimary}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.32-1.55 4.41-3.74 4.25z" />
                            </svg>
                            App Store
                        </Link>
                        <Link href="/download" className={styles.heroBtnSecondary}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M3.18 23.54L14.29 12 3.18.46a1.49 1.49 0 0 0-.34.97v21.14c0 .36.12.69.34.97zm1.94 1.1L16.9 13.37l-2.84-2.84L5.12 24.64zm15.72-11.02l-3.45-1.97L14.29 12l3.1 3.1 3.45-1.97c.95-.54.95-1.88 0-2.51zM5.12-.64l8.94 14.11 2.84-2.84L5.12-.64z" />
                            </svg>
                            Google Play
                        </Link>
                    </div>

                    <div className={styles.heroStats}>
                        <div className={styles.stat}>
                            <div className={styles.statNumber}>500+</div>
                            <div className={styles.statLabel}>Active Jobs</div>
                        </div>
                        <div className={styles.stat}>
                            <div className={styles.statNumber}>300+</div>
                            <div className={styles.statLabel}>Products</div>
                        </div>
                        <div className={styles.stat}>
                            <div className={styles.statNumber}>1K+</div>
                            <div className={styles.statLabel}>Users</div>
                        </div>
                    </div>
                </div>

                <div className={styles.heroVisual}>
                    <div className={styles.phoneMockup}>
                        <div className={styles.phoneNotch} />
                        <div className={styles.phoneScreen}>
                            <div className={styles.screenHeader}>
                                <div className={styles.screenHeaderTitle}>Welcome Back</div>
                                <div className={styles.screenHeaderMain}>HireNest</div>
                            </div>
                            <div className={styles.screenCards}>
                                <div className={styles.screenCard}>
                                    <div className={styles.screenCardIcon} style={{ background: 'rgba(99,102,241,0.15)' }}>💼</div>
                                    <div className={styles.screenCardContent}>
                                        <div className={styles.screenCardTitle}>UI/UX Designer</div>
                                        <div className={styles.screenCardSub}>TechCorp • Douala</div>
                                    </div>
                                    <span className={styles.screenCardBadge} style={{ background: 'rgba(var(--secondary-rgb), 0.15)', color: 'var(--secondary)' }}>New</span>
                                </div>
                                <div className={styles.screenCard}>
                                    <div className={styles.screenCardIcon} style={{ background: 'rgba(245,158,11,0.15)' }}>📱</div>
                                    <div className={styles.screenCardContent}>
                                        <div className={styles.screenCardTitle}>iPhone 14 Pro</div>
                                        <div className={styles.screenCardSub}>350,000 XAF • Yaoundé</div>
                                    </div>
                                    <span className={styles.screenCardBadge} style={{ background: 'rgba(var(--primary-rgb), 0.15)', color: 'var(--primary)' }}>Hot</span>
                                </div>
                                <div className={styles.screenCard}>
                                    <div className={styles.screenCardIcon} style={{ background: 'rgba(16,185,129,0.15)' }}>💬</div>
                                    <div className={styles.screenCardContent}>
                                        <div className={styles.screenCardTitle}>New Message</div>
                                        <div className={styles.screenCardSub}>From: Employer ABC</div>
                                    </div>
                                    <span className={styles.screenCardBadge} style={{ background: 'rgba(var(--error-rgb), 0.15)', color: 'var(--error)' }}>3</span>
                                </div>
                                <div className={styles.screenCard}>
                                    <div className={styles.screenCardIcon} style={{ background: 'rgba(139,92,246,0.15)' }}>📊</div>
                                    <div className={styles.screenCardContent}>
                                        <div className={styles.screenCardTitle}>Application Update</div>
                                        <div className={styles.screenCardSub}>Shortlisted for review</div>
                                    </div>
                                    <span className={styles.screenCardBadge} style={{ background: 'rgba(var(--secondary-rgb), 0.15)', color: 'var(--secondary)' }}>✓</span>
                                </div>
                            </div>
                            <div className={styles.screenNav}>
                                <div className={`${styles.screenNavItem} ${styles.active}`}>
                                    <span className={styles.screenNavDot}>🏠</span>Home
                                </div>
                                <div className={styles.screenNavItem}><span className={styles.screenNavDot}>💼</span>Jobs</div>
                                <div className={styles.screenNavItem}><span className={styles.screenNavDot}>🛒</span>Shop</div>
                                <div className={styles.screenNavItem}><span className={styles.screenNavDot}>💬</span>Chat</div>
                                <div className={styles.screenNavItem}><span className={styles.screenNavDot}>👤</span>Profile</div>
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.floatingBadge} ${styles.badge1}`}>
                        <div className={styles.badgeIcon} style={{ background: 'rgba(var(--secondary-rgb), 0.2)' }}>✅</div>Payment Received!
                    </div>
                    <div className={`${styles.floatingBadge} ${styles.badge2}`}>
                        <div className={styles.badgeIcon} style={{ background: 'rgba(var(--accent-rgb), 0.2)' }}>📱</div>MTN MoMo
                    </div>
                    <div className={`${styles.floatingBadge} ${styles.badge3}`}>
                        <div className={styles.badgeIcon} style={{ background: 'rgba(var(--primary-rgb), 0.2)' }}>🎯</div>Job Match 95%
                    </div>
                </div>
            </div>
        </section>
    );
}
