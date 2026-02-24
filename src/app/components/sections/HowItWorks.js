import styles from './HowItWorks.module.css';

const STEPS = [
    {
        number: '1',
        icon: '📲',
        title: 'Download the App',
        desc: 'Get JobConnect from the App Store or Google Play. Setup takes less than a minute.',
    },
    {
        number: '2',
        icon: '👤',
        title: 'Create Your Profile',
        desc: 'Tell us about your skills, experience, and what you\'re looking for — jobs, marketplace, or both.',
    },
    {
        number: '3',
        icon: '🚀',
        title: 'Start Connecting',
        desc: 'Apply to jobs, browse the marketplace, chat with employers and sellers, and get paid via mobile money.',
    },
];

export default function HowItWorks() {
    return (
        <section className={`section ${styles.howItWorks}`} id="how-it-works">
            <div className="section__inner section__center">
                <span className="section__badge reveal">🛠 How It Works</span>
                <h2 className="section__title reveal">Get Started in 3 Simple Steps</h2>
                <p className="section__subtitle reveal">
                    From download to your first job application or product purchase in minutes.
                </p>

                <div className={styles.steps}>
                    {STEPS.map((s, i) => (
                        <div key={i} className={`${styles.step} reveal`} style={{ transitionDelay: `${i * 150}ms` }}>
                            <div className={styles.stepNumber}>
                                <span className={styles.stepIcon}>{s.icon}</span>
                            </div>
                            <div>
                                <h3 className={styles.stepTitle}>{s.title}</h3>
                                <p className={styles.stepDesc}>{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
