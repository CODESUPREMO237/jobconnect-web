import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Jobs' };

const JOB_CATEGORIES = [
    { icon: '💻', title: 'Technology', count: '2,400+', desc: 'Software, IT support, networks, data science and more.' },
    { icon: '📈', title: 'Business & Finance', count: '1,800+', desc: 'Accounting, banking, consulting, and management roles.' },
    { icon: '🏥', title: 'Healthcare', count: '1,200+', desc: 'Nursing, pharmacy, lab technicians, and medical positions.' },
    { icon: '🎨', title: 'Creative & Design', count: '900+', desc: 'Graphic design, video editing, writing, and media.' },
    { icon: '🔧', title: 'Engineering', count: '1,500+', desc: 'Civil, mechanical, electrical, and construction jobs.' },
    { icon: '📚', title: 'Education', count: '800+', desc: 'Teaching, tutoring, and academic positions across Cameroon.' },
];

const JOB_FEATURES = [
    { icon: '🔍', title: 'Smart Filters', desc: 'Filter by location, salary range, job type, experience level, and industry.' },
    { icon: '🔔', title: 'Instant Alerts', desc: 'Get notified the moment new jobs matching your profile are posted.' },
    { icon: '📄', title: 'Easy Apply', desc: 'Upload your CV once and apply to multiple positions with one tap.' },
    { icon: '📊', title: 'Track Applications', desc: 'Monitor the status of every application — submitted, reviewed, shortlisted.' },
];

export default function JobsPage() {
    return (
        <>
            <PageHeader
                badge="💼 Jobs"
                title="Find Your Dream Job"
                highlight="in Cameroon"
                subtitle="Browse thousands of opportunities from top employers in Douala, Yaoundé, Bamenda, and cities across Cameroon."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <h2 className={s.sectionTitle}>Browse by Category</h2>
                    <p className={s.sectionDesc}>Explore open positions across the most popular industries.</p>
                    <div className={s.grid}>
                        {JOB_CATEGORIES.map((c, i) => (
                            <div key={i} className={`${s.card} reveal`}>
                                <span className={s.cardIcon}>{c.icon}</span>
                                <h3 className={s.cardTitle}>{c.title}</h3>
                                <p className={s.cardDesc}>{c.desc}</p>
                                <p style={{ marginTop: 12, fontWeight: 700, color: 'var(--primary)' }}>{c.count} jobs</p>
                            </div>
                        ))}
                    </div>

                    <div className={s.split} style={{ marginTop: 80 }}>
                        <div className={s.splitText}>
                            <h2 className={s.sectionTitle}>How Job Search Works</h2>
                            <div className={s.featureList}>
                                {JOB_FEATURES.map((f, i) => (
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
                        <div className={`${s.splitVisual} reveal`}>💼</div>
                    </div>

                    <div className={`${s.pageCta} reveal`}>
                        <h3 className={s.pageCtaTitle}>Start Your Job Search Today</h3>
                        <p className={s.pageCtaDesc}>Thousands of employers are waiting for someone like you.</p>
                        <Link href="/download" className={s.pageCtaBtn}>Get the App →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
