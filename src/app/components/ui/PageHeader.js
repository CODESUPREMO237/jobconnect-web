import styles from './PageHeader.module.css';

export default function PageHeader({ badge, title, highlight, subtitle }) {
    return (
        <section className={styles.header}>
            <div className={styles.blob + ' ' + styles.blob1} />
            <div className={styles.blob + ' ' + styles.blob2} />
            <div className={styles.inner}>
                {badge && <div className={styles.badge}>{badge}</div>}
                <h1 className={styles.title}>
                    {title}{' '}
                    {highlight && <span className={styles.highlight}>{highlight}</span>}
                </h1>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>
        </section>
    );
}
