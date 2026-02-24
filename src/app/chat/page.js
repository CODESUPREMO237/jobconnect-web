import Link from 'next/link';
import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Chat' };

const CHAT_FEATURES = [
    { icon: '⚡', title: 'Real-time Messaging', desc: 'Powered by Socket.IO for instant, reliable message delivery with typing indicators and read receipts.' },
    { icon: '📎', title: 'File & Media Sharing', desc: 'Share images, documents, and files directly in chat. Perfect for sharing CVs, product photos, and contracts.' },
    { icon: '🔒', title: 'End-to-End Privacy', desc: 'Your conversations are private and secure. We never read or share your personal messages.' },
    { icon: '🔔', title: 'Push Notifications', desc: 'Never miss a message — get instant push alerts even when the app is closed.' },
    { icon: '📌', title: 'Chat Organization', desc: 'Separate conversations for jobs and marketplace. Pin important chats and search message history.' },
    { icon: '🚫', title: 'Block & Report', desc: 'Stay safe with easy-to-use blocking and reporting tools. Our moderation team reviews reports promptly.' },
];

export default function ChatPage() {
    return (
        <>
            <PageHeader
                badge="💬 Chat"
                title="Connect"
                highlight="in Real-Time"
                subtitle="Message employers, sellers, and buyers directly. Negotiate deals, schedule interviews, and close opportunities faster."
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <div className={s.grid}>
                        {CHAT_FEATURES.map((f, i) => (
                            <div key={i} className={`${s.card} reveal`}>
                                <span className={s.cardIcon}>{f.icon}</span>
                                <h3 className={s.cardTitle}>{f.title}</h3>
                                <p className={s.cardDesc}>{f.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className={s.split} style={{ marginTop: 80 }}>
                        <div className={s.splitText}>
                            <h2 className={s.sectionTitle}>Chat That Works for You</h2>
                            <p className={s.sectionDesc}>
                                Whether you&apos;re negotiating a product price or discussing interview details
                                with a potential employer, JobConnect&apos;s chat keeps everything organized.
                            </p>
                            <div className={s.featureList}>
                                <div className={`${s.featureItem} reveal`}>
                                    <div className={s.featureItemIcon}>💼</div>
                                    <div>
                                        <div className={s.featureItemTitle}>Job Conversations</div>
                                        <div className={s.featureItemDesc}>Chat with employers, share your CV, and schedule interviews — all in-app.</div>
                                    </div>
                                </div>
                                <div className={`${s.featureItem} reveal`}>
                                    <div className={s.featureItemIcon}>🛍️</div>
                                    <div>
                                        <div className={s.featureItemTitle}>Marketplace Deals</div>
                                        <div className={s.featureItemDesc}>Negotiate prices, ask for product details, and arrange secure payments.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={`${s.splitVisual} reveal`}>💬</div>
                    </div>

                    <div className={`${s.pageCta} reveal`}>
                        <h3 className={s.pageCtaTitle}>Start Connecting Today</h3>
                        <p className={s.pageCtaDesc}>Download JobConnect and chat with employers and sellers instantly.</p>
                        <Link href="/download" className={s.pageCtaBtn}>Get Started →</Link>
                    </div>
                </div>
            </section>
        </>
    );
}
