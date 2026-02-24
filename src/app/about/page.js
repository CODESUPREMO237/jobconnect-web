import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'About Us' };

const VALUES = [
    { icon: '🌍', title: 'Local First', desc: 'Built by Cameroonians, for Cameroonians. We understand the unique challenges and opportunities of our market.' },
    { icon: '🤝', title: 'Community Driven', desc: 'Every feature is shaped by feedback from our users — job seekers, employers, buyers, and sellers.' },
    { icon: '🔒', title: 'Trust & Safety', desc: 'We verify accounts, moderate listings, and protect payments to keep our marketplace secure.' },
    { icon: '💡', title: 'Innovation', desc: 'We blend cutting-edge technology with mobile money to create solutions that actually work for Africa.' },
];

const STATS = [
    { number: '1,000+', label: 'Active Users' },
    { number: '500+', label: 'Jobs Posted' },
    { number: '300+', label: 'Products Listed' },
    { number: '10', label: 'Regions Covered' },
];

export default function AboutPage() {
    return (
        <>
            <PageHeader
                badge="🏢 About"
                title="Our Mission to"
                highlight="Empower Cameroon"
                subtitle="We're building the digital infrastructure that connects talent with opportunity and commerce with community."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <div className={s.split}>
                        <div className={s.splitText}>
                            <h2 className={s.sectionTitle}>Our Story</h2>
                            <p className={s.sectionDesc} style={{ maxWidth: '100%' }}>
                                JobConnect was born from a simple observation: Cameroonians needed a single
                                platform that combines job search, buying & selling, and real-time communication —
                                all powered by mobile money, the backbone of daily transactions.
                            </p>
                            <p className={s.sectionDesc} style={{ marginTop: 16, maxWidth: '100%' }}>
                                We launched with a mission to eliminate the friction between opportunity and action.
                                Whether you&apos;re a fresh graduate looking for your first job, a small business owner
                                selling products, or an employer searching for talent — JobConnect brings everyone
                                together on one powerful platform.
                            </p>
                        </div>
                        <div className={`${s.splitVisual} reveal`}>🇨🇲</div>
                    </div>

                    <h2 className={s.sectionTitle} style={{ marginTop: 80, textAlign: 'center' }}>Our Values</h2>
                    <div className={`${s.grid} ${s.grid2}`}>
                        {VALUES.map((v, i) => (
                            <div key={i} className={`${s.card} reveal`}>
                                <span className={s.cardIcon}>{v.icon}</span>
                                <h3 className={s.cardTitle}>{v.title}</h3>
                                <p className={s.cardDesc}>{v.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className={`${s.pageCta} reveal`} style={{ marginTop: 64 }}>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap', marginBottom: 32 }}>
                            {STATS.map((stat, i) => (
                                <div key={i} style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--white)' }}>{stat.number}</div>
                                    <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)' }}>{stat.label}</div>
                                </div>
                            ))}
                        </div>
                        <h3 className={s.pageCtaTitle}>Join Our Journey</h3>
                        <p className={s.pageCtaDesc}>Be part of the movement transforming how Cameroon works and trades.</p>
                        <Link href="/download" className={s.pageCtaBtn}>Get the App →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
