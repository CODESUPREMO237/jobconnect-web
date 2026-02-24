import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Download' };

const STORES = [
    {
        platform: 'iOS',
        icon: '🍎',
        title: 'Download for iPhone',
        subtitle: 'Requires iOS 14 or later',
        link: 'https://apps.apple.com',
        btnLabel: 'App Store',
    },
    {
        platform: 'Android',
        icon: '🤖',
        title: 'Download for Android',
        subtitle: 'Requires Android 8.0 or later',
        link: 'https://play.google.com',
        btnLabel: 'Google Play',
    },
];

const STEPS = [
    { step: '1', title: 'Download the App', desc: 'Get JobConnect from App Store or Google Play. It\'s free!' },
    { step: '2', title: 'Create Your Account', desc: 'Sign up with your phone number or email in under 60 seconds.' },
    { step: '3', title: 'Build Your Profile', desc: 'Add your skills, experience, or list your first product for sale.' },
    { step: '4', title: 'Start Connecting', desc: 'Search jobs, browse the marketplace, and chat with opportunities.' },
];

export default function DownloadPage() {
    return (
        <>
            <PageHeader
                badge="📲 Download"
                title="Get JobConnect"
                highlight="for Free"
                subtitle="Available on iOS and Android. Download now and join 50,000+ users across Cameroon."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <div className={`${s.grid} ${s.grid2}`} style={{ maxWidth: 700, margin: '0 auto' }}>
                        {STORES.map((store, i) => (
                            <a
                                key={i}
                                href={store.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${s.card} reveal`}
                                style={{ textAlign: 'center', textDecoration: 'none', cursor: 'pointer' }}
                            >
                                <span className={s.cardIcon}>{store.icon}</span>
                                <h3 className={s.cardTitle}>{store.title}</h3>
                                <p className={s.cardDesc}>{store.subtitle}</p>
                                <div style={{
                                    marginTop: 20,
                                    display: 'inline-block',
                                    padding: '12px 28px',
                                    background: 'var(--primary)',
                                    color: 'var(--white)',
                                    borderRadius: 'var(--radius-md)',
                                    fontWeight: 700,
                                    fontSize: '0.95rem',
                                }}>
                                    {store.btnLabel} →
                                </div>
                            </a>
                        ))}
                    </div>

                    <h2 className={s.sectionTitle} style={{ textAlign: 'center', marginTop: 80 }}>How It Works</h2>
                    <p className={s.sectionDesc} style={{ textAlign: 'center', margin: '0 auto 40px' }}>Get started in four easy steps.</p>
                    <div className={s.grid} style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                        {STEPS.map((step, i) => (
                            <div key={i} className={`${s.card} reveal`} style={{ textAlign: 'center' }}>
                                <div style={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: '50%',
                                    background: 'var(--primary)',
                                    color: 'var(--white)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 800,
                                    fontSize: '1.2rem',
                                    margin: '0 auto 16px',
                                }}>{step.step}</div>
                                <h3 className={s.cardTitle}>{step.title}</h3>
                                <p className={s.cardDesc}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
