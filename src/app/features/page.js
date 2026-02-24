import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Features' };

const ALL_FEATURES = [
    { icon: '🔍', title: 'Smart Job Search', desc: 'Advanced filters by location, salary, industry, and job type. AI-powered recommendations match you with the best opportunities across Cameroon.' },
    { icon: '🛍️', title: 'Marketplace', desc: 'Buy and sell products with integrated mobile money payments. Our verified seller program ensures safe, trustworthy transactions.' },
    { icon: '💰', title: 'Mobile Money Payments', desc: 'Seamless integration with MTN MoMo and Orange Money. Send and receive payments securely without needing a bank account.' },
    { icon: '💬', title: 'Real-time Chat', desc: 'Direct messaging with employers and sellers powered by Socket.IO. Share files, images, and negotiate deals in real-time.' },
    { icon: '👤', title: 'Profile & Wallet', desc: 'Build a professional profile with resume upload. Track earnings, manage payouts, and view transaction history in your wallet.' },
    { icon: '🎯', title: 'Smart Matching', desc: 'Our AI engine analyzes your skills, experience, and preferences to recommend the most relevant jobs and products.' },
    { icon: '🔔', title: 'Push Notifications', desc: 'Never miss an opportunity with instant push alerts for new job matches, messages, and marketplace activity.' },
    { icon: '📊', title: 'Analytics Dashboard', desc: 'Track your application status, profile views, marketplace performance, and engagement metrics at a glance.' },
    { icon: '🛡️', title: 'Verified Accounts', desc: 'Our verification process builds trust between buyers, sellers, and employers — reducing fraud and creating a safe community.' },
];

export default function FeaturesPage() {
    return (
        <>
            <PageHeader
                badge="✨ All Features"
                title="Everything You Need,"
                highlight="In One App"
                subtitle="JobConnect combines powerful job search, a secure marketplace, and real-time communication — purpose-built for Cameroon."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <div className={s.grid}>
                        {ALL_FEATURES.map((f, i) => (
                            <div key={i} className={`${s.card} reveal`}>
                                <span className={s.cardIcon}>{f.icon}</span>
                                <h3 className={s.cardTitle}>{f.title}</h3>
                                <p className={s.cardDesc}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className={`${s.pageCta} reveal`}>
                        <h3 className={s.pageCtaTitle}>Ready to get started?</h3>
                        <p className={s.pageCtaDesc}>Download JobConnect and experience all these features for free.</p>
                        <Link href="/download" className={s.pageCtaBtn}>Download Now →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
