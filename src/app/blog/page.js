import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Blog' };

const POSTS = [
    { date: 'Feb 20, 2026', category: 'Product', title: 'Introducing Smart Job Matching', desc: 'Our new AI-powered matching engine analyzes your profile to recommend the most relevant job opportunities.', slug: 'smart-job-matching' },
    { date: 'Feb 15, 2026', category: 'Marketplace', title: 'How to Sell Safely on JobConnect', desc: 'Top tips for verifying buyers, setting fair prices, and using secure mobile money payments.', slug: 'sell-safely' },
    { date: 'Feb 10, 2026', category: 'Engineering', title: 'Building Real-time Chat with Socket.IO', desc: 'A behind-the-scenes look at how we built our real-time chat infrastructure for reliability at scale.', slug: 'realtime-chat' },
    { date: 'Feb 5, 2026', category: 'Community', title: 'Growing Our User Base in Cameroon', desc: 'How we\'re building a thriving community of job seekers, employers, and marketplace sellers.', slug: 'growing-user-base' },
    { date: 'Jan 28, 2026', category: 'Tips', title: '5 Resume Tips to Land Your Dream Job', desc: 'Expert advice on crafting a standout resume that gets you noticed by Cameroon\'s top employers.', slug: 'resume-tips' },
    { date: 'Jan 20, 2026', category: 'Payments', title: 'Mobile Money: The Future of Commerce', desc: 'Why MTN MoMo and Orange Money are transforming how Cameroonians buy, sell, and earn.', slug: 'mobile-money-future' },
];

const CATEGORY_COLORS = {
    Product: 'var(--primary)',
    Marketplace: 'var(--secondary)',
    Engineering: '#8B5CF6',
    Community: 'var(--accent)',
    Tips: '#EC4899',
    Payments: '#14B8A6',
};

export default function BlogPage() {
    return (
        <>
            <PageHeader
                badge="📝 Blog"
                title="Latest News &"
                highlight="Insights"
                subtitle="Product updates, marketplace tips, engineering stories, and community highlights."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <div className={s.grid}>
                        {POSTS.map((post, i) => (
                            <Link key={i} href={`/blog/${post.slug}`} className={`${s.card} reveal`} style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                    <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-sm)', background: `${CATEGORY_COLORS[post.category]}15`, color: CATEGORY_COLORS[post.category], fontSize: '0.8rem', fontWeight: 600 }}>
                                        {post.category}
                                    </span>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{post.date}</span>
                                </div>
                                <h3 className={s.cardTitle}>{post.title}</h3>
                                <p className={s.cardDesc} style={{ flex: 1 }}>{post.desc}</p>
                                <div style={{ marginTop: 16 }}>
                                    <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>Read more →</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
