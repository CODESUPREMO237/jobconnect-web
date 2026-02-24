import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Help Center' };

const FAQS = [
    { q: 'How do I create an account?', a: 'Download JobConnect from the App Store or Google Play. Tap "Sign Up" and enter your phone number or email. You\'ll receive a verification code to confirm your account. The whole process takes under 60 seconds.' },
    { q: 'How do I search for jobs?', a: 'Go to the Jobs tab and use the search bar to find positions by title, company, or location. Use filters to narrow results by job type, salary range, experience level, and industry.' },
    { q: 'How do I list a product for sale?', a: 'Go to the Marketplace tab and tap the "+" button. Add photos, a title, description, price, and your location. Your listing will be live within minutes after a quick review.' },
    { q: 'How do payments work?', a: 'JobConnect supports MTN Mobile Money and Orange Money. When buying a product, choose your preferred payment method and confirm the transaction. Sellers receive payouts directly to their mobile money wallet.' },
    { q: 'Is my data safe?', a: 'Yes. We use bank-level encryption to protect your data. We never share your personal information with third parties without your consent. See our Privacy Policy for full details.' },
    { q: 'How do I report a problem?', a: 'You can report issues directly in the app by going to Settings > Help & Support > Report a Problem. You can also email us at support@jobconnect.cm.' },
    { q: 'Can I use JobConnect outside Cameroon?', a: 'JobConnect is currently optimized for users in Cameroon. While the app works globally, job listings, marketplace products, and mobile money features are focused on the Cameroonian market.' },
    { q: 'How do I delete my account?', a: 'Go to Settings > Account > Delete Account. You\'ll need to confirm your decision. Please note that account deletion is permanent and all your data will be removed within 30 days.' },
];

const CATEGORIES = [
    { icon: '📱', title: 'Getting Started', desc: 'Account creation, setup, and first-time user guides.', link: '/download' },
    { icon: '💼', title: 'Job Search Help', desc: 'How to search, apply, and track your job applications.', link: '/jobs' },
    { icon: '🛍️', title: 'Marketplace Guide', desc: 'Buying, selling, and managing your product listings.', link: '/marketplace' },
    { icon: '💳', title: 'Payments & Wallet', desc: 'Mobile money setup, transactions, and payout FAQs.', link: '/payments' },
];

export default function HelpPage() {
    return (
        <>
            <PageHeader
                badge="❓ Help Center"
                title="How Can We"
                highlight="Help?"
                subtitle="Find answers to common questions or reach out to our support team."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <h2 className={s.sectionTitle} style={{ textAlign: 'center' }}>Browse by Topic</h2>
                    <div className={`${s.grid} ${s.grid2}`} style={{ marginTop: 32 }}>
                        {CATEGORIES.map((cat, i) => (
                            <Link key={i} href={cat.link} className={`${s.card} reveal`} style={{ textDecoration: 'none' }}>
                                <span className={s.cardIcon}>{cat.icon}</span>
                                <h3 className={s.cardTitle}>{cat.title}</h3>
                                <p className={s.cardDesc}>{cat.desc}</p>
                            </Link>
                        ))}
                    </div>

                    <h2 className={s.sectionTitle} style={{ textAlign: 'center', marginTop: 80 }}>Frequently Asked Questions</h2>
                    <div className={s.faqList}>
                        {FAQS.map((faq, i) => (
                            <div key={i} className={`${s.faqItem} reveal`}>
                                <div className={s.faqQuestion}>{faq.q}</div>
                                <div className={s.faqAnswer}>{faq.a}</div>
                            </div>
                        ))}
                    </div>

                    <div className={`${s.pageCta} reveal`}>
                        <h3 className={s.pageCtaTitle}>Still Need Help?</h3>
                        <p className={s.pageCtaDesc}>Our support team is available Monday–Friday, 8AM–6PM WAT.</p>
                        <Link href="/contact" className={s.pageCtaBtn}>Contact Support →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
