import styles from './Testimonials.module.css';

const TESTIMONIALS = [
    {
        text: 'I found my dream job as a software developer in Douala within 2 weeks of using HireNest. The real-time chat made interviews so smooth!',
        name: 'Acha Ndi',
        role: 'Software Developer',
        avatar: 'AN',
        bg: 'linear-gradient(135deg, var(--primary-light), var(--primary))',
    },
    {
        text: 'As a small business owner, the marketplace has been incredible. I sell electronics and get paid instantly via MTN MoMo. Game changer!',
        name: 'Fotso Marcel',
        role: 'Tech Store Owner',
        avatar: 'FM',
        bg: 'linear-gradient(135deg, var(--secondary-light), var(--secondary))',
    },
    {
        text: 'The best platform for employers in Cameroon. I posted a job and received 50+ qualified applications in just 3 days. Highly recommend!',
        name: 'Ngon Marie',
        role: 'HR Manager, TechCorp',
        avatar: 'NM',
        bg: 'linear-gradient(135deg, var(--accent-light), var(--accent))',
    },
];

export default function Testimonials() {
    return (
        <section className={`section ${styles.testimonials}`} id="testimonials">
            <div className="section__inner section__center">
                <span className="section__badge reveal">💬 Testimonials</span>
                <h2 className="section__title reveal">Loved by Thousands</h2>
                <p className="section__subtitle reveal">
                    See what our users across Cameroon have to say about their experience
                    with HireNest.
                </p>

                <div className={styles.grid}>
                    {TESTIMONIALS.map((t, i) => (
                        <div
                            key={i}
                            className={`${styles.card} reveal`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                        >
                            <div className={styles.quote}>&ldquo;</div>
                            <div className={styles.stars}>
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <span key={s} className={styles.star}>★</span>
                                ))}
                            </div>
                            <p className={styles.text}>{t.text}</p>
                            <div className={styles.author}>
                                <div className={styles.avatar} style={{ background: t.bg }}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className={styles.authorName}>{t.name}</div>
                                    <div className={styles.authorRole}>{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
