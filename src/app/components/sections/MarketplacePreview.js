import Link from 'next/link';
import styles from './MarketplacePreview.module.css';

const PRODUCTS = [
    { name: 'iPhone 15 Pro', price: '450,000 XAF', emoji: '📱', bg: '#EEF2FF', badge: 'New', badgeColor: 'var(--secondary)', location: 'Douala' },
    { name: 'MacBook Air M2', price: '680,000 XAF', emoji: '💻', bg: '#ECFDF5', badge: 'Hot', badgeColor: 'var(--error)', location: 'Yaoundé' },
    { name: 'Nike Air Max', price: '35,000 XAF', emoji: '👟', bg: '#FEF3C7', badge: 'Sale', badgeColor: 'var(--accent)', location: 'Bamenda' },
    { name: 'Gaming Chair', price: '95,000 XAF', emoji: '🪑', bg: '#F3E8FF', badge: 'Top', badgeColor: 'var(--cta)', location: 'Douala' },
];

const FEATURES = [
    { icon: '🔒', bg: 'rgba(var(--secondary-rgb), 0.1)', title: 'Secure Payments', desc: 'MTN MoMo & Orange Money' },
    { icon: '📦', bg: 'rgba(var(--primary-rgb), 0.1)', title: 'Verified Sellers', desc: 'Trusted marketplace community' },
    { icon: '💬', bg: 'rgba(var(--accent-rgb), 0.1)', title: 'Direct Chat', desc: 'Negotiate with sellers in real-time' },
];

export default function MarketplacePreview() {
    return (
        <section className={`section ${styles.marketplace}`} id="marketplace">
            <div className="section__inner">
                <div className={styles.content}>
                    {/* Left: Text */}
                    <div className={`${styles.text} reveal`}>
                        <span className="section__badge">🛍️ Marketplace</span>
                        <h2 className={styles.textTitle}>
                            Buy &amp; Sell with Confidence
                        </h2>
                        <p className={styles.textDesc}>
                            Our integrated marketplace lets you trade products securely using
                            mobile money. From electronics to fashion, find great deals from
                            sellers across Cameroon.
                        </p>

                        <div className={styles.features}>
                            {FEATURES.map((f, i) => (
                                <div key={i} className={styles.featureItem}>
                                    <div className={styles.featureIcon} style={{ background: f.bg }}>
                                        {f.icon}
                                    </div>
                                    <div className={styles.featureText}>
                                        <h4>{f.title}</h4>
                                        <p>{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link href="/marketplace" className={styles.learnMore}>
                            Explore Marketplace
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    {/* Right: Product Cards */}
                    <div className={`${styles.visual} reveal`} style={{ transitionDelay: '200ms' }}>
                        {PRODUCTS.map((p, i) => (
                            <div key={i} className={styles.productCard}>
                                <div className={styles.productImage} style={{ background: p.bg }}>
                                    {p.emoji}
                                    <span className={styles.productBadge} style={{ color: p.badgeColor }}>
                                        {p.badge}
                                    </span>
                                </div>
                                <div className={styles.productInfo}>
                                    <div className={styles.productName}>{p.name}</div>
                                    <div className={styles.productPrice}>{p.price}</div>
                                    <div className={styles.productLocation}>📍 {p.location}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
