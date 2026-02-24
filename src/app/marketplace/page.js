import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Marketplace' };

const CATEGORIES = [
    { icon: '📱', title: 'Electronics', count: '1,200+', desc: 'Phones, laptops, tablets, and accessories from verified sellers.' },
    { icon: '👗', title: 'Fashion', count: '800+', desc: 'Clothing, shoes, and accessories for men, women, and kids.' },
    { icon: '🏠', title: 'Home & Living', count: '600+', desc: 'Furniture, kitchen appliances, and home decor.' },
    { icon: '🚗', title: 'Vehicles', count: '400+', desc: 'Cars, motorcycles, and spare parts from dealers across Cameroon.' },
    { icon: '📚', title: 'Books & Media', count: '350+', desc: 'Textbooks, novels, and educational materials at great prices.' },
    { icon: '🔧', title: 'Services', count: '500+', desc: 'Professional services — plumbing, tutoring, photography, and more.' },
];

const WHY_SELL = [
    { icon: '🚀', title: 'Free Listings', desc: 'List your products for free and reach thousands of potential buyers.' },
    { icon: '💳', title: 'Instant Payouts', desc: 'Receive payments directly to your mobile money wallet in seconds.' },
    { icon: '📊', title: 'Seller Insights', desc: 'Track views, inquiries and sales with built-in analytics.' },
    { icon: '🛡️', title: 'Seller Protection', desc: 'Our dispute resolution system protects you from fraudulent buyers.' },
];

export default function MarketplacePage() {
    return (
        <>
            <PageHeader
                badge="🛍️ Marketplace"
                title="Buy & Sell"
                highlight="Across Cameroon"
                subtitle="A trusted marketplace with secure mobile money payments. Browse thousands of products or start selling today."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <h2 className={s.sectionTitle}>Shop by Category</h2>
                    <p className={s.sectionDesc}>Find what you need from trusted sellers in your city.</p>
                    <div className={s.grid}>
                        {CATEGORIES.map((c, i) => (
                            <div key={i} className={`${s.card} reveal`}>
                                <span className={s.cardIcon}>{c.icon}</span>
                                <h3 className={s.cardTitle}>{c.title}</h3>
                                <p className={s.cardDesc}>{c.desc}</p>
                                <p style={{ marginTop: 12, fontWeight: 700, color: 'var(--secondary)' }}>{c.count} listings</p>
                            </div>
                        ))}
                    </div>

                    <div className={s.split} style={{ marginTop: 80 }}>
                        <div className={`${s.splitVisual} reveal`}>🛒</div>
                        <div className={s.splitText}>
                            <h2 className={s.sectionTitle}>Why Sell on JobConnect?</h2>
                            <div className={s.featureList}>
                                {WHY_SELL.map((f, i) => (
                                    <div key={i} className={`${s.featureItem} reveal`}>
                                        <div className={s.featureItemIcon}>{f.icon}</div>
                                        <div>
                                            <div className={s.featureItemTitle}>{f.title}</div>
                                            <div className={s.featureItemDesc}>{f.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className={`${s.pageCta} reveal`}>
                        <h3 className={s.pageCtaTitle}>Start Selling for Free</h3>
                        <p className={s.pageCtaDesc}>Join 5,000+ sellers already growing their business on JobConnect.</p>
                        <Link href="/download" className={s.pageCtaBtn}>Open Your Shop →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
