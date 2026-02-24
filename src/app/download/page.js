import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Download' };

const STORES = [
    {
        platform: 'iOS',
        title: 'Download for iPhone',
        subtitle: 'Requires iOS 14 or later',
        link: 'https://apps.apple.com',
        btnLabel: 'App Store',
        svg: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--text-primary)">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
        ),
    },
    {
        platform: 'Android',
        title: 'Download for Android',
        subtitle: 'Requires Android 8.0 or later',
        link: 'https://play.google.com',
        btnLabel: 'Google Play',
        svg: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--text-primary)">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.303 2.303-8.633-8.635z" />
            </svg>
        ),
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
                subtitle="Available on iOS and Android. Download now and join users across Cameroon."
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
                                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
                                    {store.svg}
                                </div>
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
