import styles from './Features.module.css';

const FEATURES = [
    {
        icon: '🔍',
        bg: 'rgba(99,102,241,0.1)',
        title: 'Smart Job Search',
        description: 'Browse thousands of job opportunities from top companies across Cameroon with advanced filters for location, salary, and job type.',
    },
    {
        icon: '🛒',
        bg: 'rgba(16,185,129,0.1)',
        title: 'Marketplace',
        description: 'Buy and sell products with ease. From electronics to fashion — our trusted marketplace connects buyers and sellers securely.',
    },
    {
        icon: '💸',
        bg: 'rgba(245,158,11,0.1)',
        title: 'Mobile Money Payments',
        description: 'Pay securely with MTN Mobile Money or Orange Money. Instant transactions, real-time status updates, and payout management.',
    },
    {
        icon: '💬',
        bg: 'rgba(139,92,246,0.1)',
        title: 'Real-time Chat',
        description: 'Message employers and sellers instantly with typing indicators, read receipts, and online presence — powered by Socket.IO.',
    },
    {
        icon: '👤',
        bg: 'rgba(59,130,246,0.1)',
        title: 'Profile & Wallet',
        description: 'Manage your professional profile, track your balance, request payouts, and monitor transaction history all in one place.',
    },
    {
        icon: '🎯',
        bg: 'rgba(236,72,153,0.1)',
        title: 'Smart Matching',
        description: 'Get personalized job recommendations based on your skills, experience, and preferences. Never miss a perfect opportunity.',
    },
];

export default function Features() {
    return (
        <section className={`section ${styles.features}`} id="features">
            <div className="section__inner section__center">
                <span className="section__badge reveal">✨ Features</span>
                <h2 className="section__title reveal">Everything You Need, One App</h2>
                <p className="section__subtitle reveal">
                    JobConnect combines job searching, marketplace, chat, and mobile money
                    payments into a single seamless experience.
                </p>

                <div className={styles.grid}>
                    {FEATURES.map((f, i) => (
                        <div
                            key={i}
                            className={`${styles.card} reveal`}
                            style={{ transitionDelay: `${i * 80}ms` }}
                        >
                            <div className={styles.iconWrap} style={{ background: f.bg }}>
                                {f.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{f.title}</h3>
                            <p className={styles.cardDesc}>{f.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
