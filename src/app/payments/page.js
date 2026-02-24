import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Payments' };

const PAYMENT_METHODS = [
    {
        title: 'MTN Mobile Money',
        desc: 'Send and receive payments instantly using MTN MoMo — Cameroon\'s most popular mobile wallet.',
        color: '#FBBF24',
        svg: (
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect width="48" height="48" rx="12" fill="#FBBF24" />
                <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#000" fontWeight="900" fontSize="14" fontFamily="Inter, sans-serif">MTN</text>
            </svg>
        ),
    },
    {
        title: 'Orange Money',
        desc: 'Full support for Orange Money payments, transfers, and merchant payouts across Cameroon.',
        color: '#F97316',
        svg: (
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect width="48" height="48" rx="12" fill="#F97316" />
                <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="#FFF" fontWeight="800" fontSize="10" fontFamily="Inter, sans-serif">Orange</text>
            </svg>
        ),
    },
];

const BENEFITS = [
    { icon: '⚡', title: 'Instant Transfers', desc: 'Payments are processed in seconds — no waiting for bank transfers or manual verification.' },
    { icon: '🔒', title: 'Secure & Encrypted', desc: 'Bank-level encryption protects every transaction. All payment data is fully secured.' },
    { icon: '📊', title: 'Transaction History', desc: 'View complete payment history, receipts, and track all your earnings in one place.' },
    { icon: '💸', title: 'Low Fees', desc: 'Competitive transaction fees — keep more of what you earn. No hidden charges or surprises.' },
    { icon: '🌍', title: 'Nationwide Coverage', desc: 'Works wherever MTN and Orange have coverage — reach buyers and sellers across all of Cameroon.' },
    { icon: '🧾', title: 'Automatic Receipts', desc: 'Every transaction generates a digital receipt for your records and peace of mind.' },
];

export default function PaymentsPage() {
    return (
        <>
            <PageHeader
                badge="💰 Payments"
                title="Mobile Money"
                highlight="Made Simple"
                subtitle="Fast, secure payments via MTN MoMo and Orange Money. No bank account needed."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <div className={`${s.grid} ${s.grid2}`}>
                        {PAYMENT_METHODS.map((p, i) => (
                            <div key={i} className={`${s.card} reveal`} style={{ borderTop: `3px solid ${p.color}` }}>
                                <div style={{ marginBottom: 16 }}>{p.svg}</div>
                                <h3 className={s.cardTitle}>{p.title}</h3>
                                <p className={s.cardDesc}>{p.desc}</p>
                            </div>
                        ))}
                    </div>

                    <h2 className={s.sectionTitle} style={{ marginTop: 80 }}>Why Our Payment System</h2>
                    <p className={s.sectionDesc}>Built specifically for the Cameroonian market where mobile money is king.</p>
                    <div className={s.grid}>
                        {BENEFITS.map((b, i) => (
                            <div key={i} className={`${s.card} reveal`}>
                                <span className={s.cardIcon}>{b.icon}</span>
                                <h3 className={s.cardTitle}>{b.title}</h3>
                                <p className={s.cardDesc}>{b.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className={`${s.pageCta} reveal`}>
                        <h3 className={s.pageCtaTitle}>Pay the Way You Know</h3>
                        <p className={s.pageCtaDesc}>No bank account? No problem. Use MTN MoMo or Orange Money.</p>
                        <Link href="/download" className={s.pageCtaBtn}>Download & Pay →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
