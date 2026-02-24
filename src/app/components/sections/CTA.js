import Link from 'next/link';
import styles from './CTA.module.css';

export default function CTA() {
    return (
        <section className={`section ${styles.cta}`} id="download">
            <div className={styles.blob + ' ' + styles.blob1} />
            <div className={styles.blob + ' ' + styles.blob2} />

            <div className={`section__inner ${styles.inner}`}>
                <h2 className={`${styles.title} reveal`}>
                    Ready to <span className={styles.highlight}>Transform</span> Your Career?
                </h2>
                <p className={`${styles.subtitle} reveal`}>
                    Join thousands of Cameroonians already using JobConnect to find jobs,
                    sell products, and grow their network.
                </p>

                <div className={`${styles.buttons} reveal`}>
                    <Link href="/download" className={styles.btnPrimary}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.32-1.55 4.41-3.74 4.25z" />
                        </svg>
                        Download for iOS
                    </Link>
                    <Link href="/download" className={styles.btnSecondary}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3.18 23.54L14.29 12 3.18.46a1.49 1.49 0 0 0-.34.97v21.14c0 .36.12.69.34.97zm1.94 1.1L16.9 13.37l-2.84-2.84L5.12 24.64zm15.72-11.02l-3.45-1.97L14.29 12l3.1 3.1 3.45-1.97c.95-.54.95-1.88 0-2.51zM5.12-.64l8.94 14.11 2.84-2.84L5.12-.64z" />
                        </svg>
                        Download for Android
                    </Link>
                </div>

                <div className={`${styles.stats} reveal`}>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>10K+</div>
                        <div className={styles.statLabel}>Jobs Posted</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>5K+</div>
                        <div className={styles.statLabel}>Products Listed</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>50K+</div>
                        <div className={styles.statLabel}>Happy Users</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statNumber}>98%</div>
                        <div className={styles.statLabel}>Satisfaction</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
