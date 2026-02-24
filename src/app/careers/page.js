import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Careers' };

const POSITIONS = [
    { title: 'Senior Backend Developer', dept: 'Engineering', location: 'Douala', type: 'Full-time', desc: 'Build scalable APIs and microservices powering JobConnect\'s marketplace and job platform.' },
    { title: 'Mobile Developer (Flutter)', dept: 'Engineering', location: 'Remote', type: 'Full-time', desc: 'Shape the mobile experience for 50,000+ users across Cameroon and Africa.' },
    { title: 'Product Designer', dept: 'Design', location: 'Yaoundé', type: 'Full-time', desc: 'Design intuitive user experiences for our mobile and web platforms.' },
    { title: 'Community Manager', dept: 'Marketing', location: 'Douala', type: 'Full-time', desc: 'Grow and engage our vibrant community of users, sellers, and employers.' },
    { title: 'Data Analyst', dept: 'Data', location: 'Remote', type: 'Contract', desc: 'Analyze user behavior and marketplace trends to drive product decisions.' },
    { title: 'Customer Support Lead', dept: 'Support', location: 'Yaoundé', type: 'Full-time', desc: 'Lead our support team and ensure every user gets world-class assistance.' },
];

const PERKS = [
    { icon: '🏠', title: 'Remote Flexibility', desc: 'Work from anywhere in Cameroon with flexible hours.' },
    { icon: '📈', title: 'Growth Opportunities', desc: 'Fast-growing startup with clear career advancement paths.' },
    { icon: '💰', title: 'Competitive Pay', desc: 'Top-of-market salaries paid via mobile money.' },
    { icon: '🎓', title: 'Learning Budget', desc: 'Annual budget for courses, conferences, and professional development.' },
];

export default function CareersPage() {
    return (
        <>
            <PageHeader
                badge="🚀 Careers"
                title="Build the Future"
                highlight="With Us"
                subtitle="Join a passionate team working to transform how Cameroon connects, works, and trades."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <h2 className={s.sectionTitle}>Open Positions</h2>
                    <p className={s.sectionDesc}>We&apos;re hiring across engineering, design, marketing, and more.</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 32 }}>
                        {POSITIONS.map((pos, i) => (
                            <div key={i} className={`${s.card} reveal`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                                <div style={{ flex: 1, minWidth: 260 }}>
                                    <h3 className={s.cardTitle}>{pos.title}</h3>
                                    <p className={s.cardDesc}>{pos.desc}</p>
                                </div>
                                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                                    <span style={{ padding: '6px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(99,102,241,0.08)', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>{pos.dept}</span>
                                    <span style={{ padding: '6px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(16,185,129,0.08)', color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 600 }}>{pos.location}</span>
                                    <span style={{ padding: '6px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(245,158,11,0.08)', color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600 }}>{pos.type}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <h2 className={s.sectionTitle} style={{ marginTop: 80 }}>Why JobConnect?</h2>
                    <div className={`${s.grid} ${s.grid2}`}>
                        {PERKS.map((p, i) => (
                            <div key={i} className={`${s.card} reveal`}>
                                <span className={s.cardIcon}>{p.icon}</span>
                                <h3 className={s.cardTitle}>{p.title}</h3>
                                <p className={s.cardDesc}>{p.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className={`${s.pageCta} reveal`}>
                        <h3 className={s.pageCtaTitle}>Don&apos;t See Your Role?</h3>
                        <p className={s.pageCtaDesc}>We&apos;re always looking for talented people. Send us your CV anyway!</p>
                        <Link href="/contact" className={s.pageCtaBtn}>Get in Touch →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
