import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Contact' };

const CONTACT_INFO = [
    { icon: '📧', title: 'Email', value: 'tchabeustephane2@gmail.com', href: 'mailto:tchabeustephane2@gmail.com' },
    { icon: '📞', title: 'Phone', value: '+237 679 398 551', href: 'tel:+237679398551' },
    { icon: '📍', title: 'Office', value: 'Tiko, South West Region, Cameroon', href: null },
    { icon: '🕐', title: 'Hours', value: 'Mon–Fri, 8AM–6PM WAT', href: null },
];

export default function ContactPage() {
    return (
        <>
            <PageHeader
                badge="✉️ Contact"
                title="Get in"
                highlight="Touch"
                subtitle="Have a question, partnership proposal, or feedback? We'd love to hear from you."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <div className={s.split}>
                        <div>
                            <h2 className={s.sectionTitle}>Send Us a Message</h2>
                            <p className={s.sectionDesc} style={{ marginBottom: 32 }}>Fill out the form and our team will get back to you within 24 hours.</p>
                            <form action="#" method="POST">
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                    <div className={s.formGroup}>
                                        <label className={s.formLabel}>First Name</label>
                                        <input type="text" className={s.formInput} placeholder="John" />
                                    </div>
                                    <div className={s.formGroup}>
                                        <label className={s.formLabel}>Last Name</label>
                                        <input type="text" className={s.formInput} placeholder="Doe" />
                                    </div>
                                </div>
                                <div className={s.formGroup}>
                                    <label className={s.formLabel}>Email</label>
                                    <input type="email" className={s.formInput} placeholder="john@example.com" />
                                </div>
                                <div className={s.formGroup}>
                                    <label className={s.formLabel}>Subject</label>
                                    <input type="text" className={s.formInput} placeholder="How can we help?" />
                                </div>
                                <div className={s.formGroup}>
                                    <label className={s.formLabel}>Message</label>
                                    <textarea className={s.formTextarea} placeholder="Tell us more..." />
                                </div>
                                <button type="submit" className={s.formBtn}>Send Message →</button>
                            </form>
                        </div>

                        <div>
                            <h2 className={s.sectionTitle}>Contact Information</h2>
                            <p className={s.sectionDesc} style={{ marginBottom: 32 }}>Reach us through any of these channels.</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                {CONTACT_INFO.map((info, i) => (
                                    <div key={i} className={`${s.card} reveal`} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                                        <span style={{ fontSize: '1.5rem' }}>{info.icon}</span>
                                        <div>
                                            <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>{info.title}</div>
                                            {info.href ? (
                                                <a href={info.href} style={{ color: 'var(--primary)', fontWeight: 500, textDecoration: 'none' }}>{info.value}</a>
                                            ) : (
                                                <div style={{ color: 'var(--text-secondary)' }}>{info.value}</div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className={`${s.card} reveal`} style={{ marginTop: 24, textAlign: 'center', background: 'linear-gradient(135deg, rgba(99,102,241,0.05), rgba(16,185,129,0.05))' }}>
                                <span className={s.cardIcon}>💼</span>
                                <h3 className={s.cardTitle}>Partnership Inquiries</h3>
                                <p className={s.cardDesc}>Interested in partnering with JobConnect? Let&apos;s talk.</p>
                                <a href="mailto:tchabeustephane2@gmail.com" style={{ display: 'inline-block', marginTop: 12, color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
                                    tchabeustephane2@gmail.com →
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
