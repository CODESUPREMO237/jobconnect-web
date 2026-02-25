import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '../../components/ui/PageHeader';
import s from '../../components/ui/PageContent.module.css';

const POSTS = {
    'smart-job-matching': {
        title: 'Introducing Smart Job Matching',
        category: 'Product',
        date: 'Feb 20, 2026',
        content: [
            'Finding the right job shouldn\'t feel like searching for a needle in a haystack. That\'s why we\'re excited to announce Smart Job Matching — our new AI-powered engine that connects you with the most relevant opportunities based on your unique profile.',
            'Smart Job Matching analyzes your skills, experience, location preferences, and career goals to surface jobs that truly fit. No more scrolling through hundreds of irrelevant listings.',
            'Here\'s how it works: when you update your profile with your skills, work history, and preferences, our matching algorithm creates a personalized score for every new job posted on the platform. Jobs with the highest match scores appear first in your feed.',
            'We\'ve been testing this feature with a group of beta users in Douala and Yaoundé, and the results have been impressive — users are finding relevant jobs 3x faster than before.',
            'Smart Job Matching is now available to all HireNest users. Update your profile today to start seeing personalized job recommendations.',
        ],
    },
    'sell-safely': {
        title: 'How to Sell Safely on HireNest',
        category: 'Marketplace',
        date: 'Feb 15, 2026',
        content: [
            'The HireNest Marketplace is growing every day, and we want to make sure every transaction is safe and smooth for both buyers and sellers.',
            'Here are our top tips for selling safely on HireNest:',
            '1. Always use in-app payments. Our mobile money integration (MTN MoMo and Orange Money) protects both parties with transaction records and dispute resolution.',
            '2. Keep communications within the app. Our chat system logs conversations, which helps resolve any disagreements.',
            '3. Set fair prices. Research similar listings to price your items competitively. Overpriced items attract fewer genuine buyers.',
            '4. Use clear photos. Take well-lit pictures from multiple angles. Products with good photos sell faster.',
            '5. Be responsive. Reply to buyer inquiries quickly — sellers who respond within an hour are more likely to close a sale.',
            'We\'re committed to building a trusted marketplace for all Cameroonians. If you ever encounter suspicious activity, use the Report button or contact our support team.',
        ],
    },
    'realtime-chat': {
        title: 'Building Real-time Chat with Socket.IO',
        category: 'Engineering',
        date: 'Feb 10, 2026',
        content: [
            'One of the most requested features on HireNest has always been real-time messaging. Today, we want to share how we built our chat infrastructure from the ground up.',
            'We chose Socket.IO as our real-time communication layer because of its reliability, automatic reconnection, and broad browser support. On the backend, our Node.js server handles thousands of concurrent connections.',
            'Messages are stored in MongoDB, giving us flexible schema design for different message types — text, images, and system notifications. Each conversation is indexed for fast retrieval.',
            'One of the biggest challenges was handling offline messages. When a user is offline, messages are queued and delivered as soon as they reconnect. Push notifications alert users about new messages even when the app is closed.',
            'We also implemented read receipts, typing indicators, and message search. These small features make the chat feel polished and professional.',
            'The result? A chat system that connects job seekers with employers, and buyers with sellers, in real-time across Cameroon.',
        ],
    },
    'growing-user-base': {
        title: 'Growing Our User Base in Cameroon',
        category: 'Community',
        date: 'Feb 5, 2026',
        content: [
            'We started HireNest with a simple mission — give Cameroonians a single platform to find jobs, buy and sell products, and communicate in real-time.',
            'In just a few months, our community has grown across cities like Tiko, Douala, Yaoundé, and Bamenda. We\'re seeing incredible engagement from both job seekers and marketplace sellers.',
            'What drives our growth? We believe it\'s three things: mobile money integration that makes transactions easy, a local-first approach that understands Cameroonian needs, and a community that supports each other.',
            'We\'ve heard amazing stories from our users — a graphic designer in Tiko who found her first freelance client through our platform, a small business owner in Bamenda who doubled his sales by listing on the marketplace.',
            'As we continue to grow, we remain committed to building technology that serves real needs. Thank you to every user who has made HireNest their go-to platform.',
        ],
    },
    'resume-tips': {
        title: '5 Resume Tips to Land Your Dream Job',
        category: 'Tips',
        date: 'Jan 28, 2026',
        content: [
            'Your resume is often the first impression you make on a potential employer. Here are five expert tips to help your resume stand out in Cameroon\'s competitive job market.',
            '1. Lead with impact. Start each job description with your biggest achievement, not just your responsibilities. "Increased sales by 30%" is more powerful than "Responsible for sales."',
            '2. Tailor for each application. Customize your resume to match the job description. Use similar keywords and highlight relevant experience. Our Smart Job Matching feature can help you identify which skills employers are looking for.',
            '3. Keep it concise. For most roles, a one-page resume is ideal. Focus on your most recent and relevant experience. Recruiters spend an average of 6 seconds scanning a resume — make every word count.',
            '4. Include measurable results. Numbers tell a story. Instead of "managed a team," write "led a team of 8 to deliver a project 2 weeks ahead of schedule."',
            '5. Proofread thoroughly. Spelling and grammar errors signal carelessness. Have a friend review your resume before submitting. Many great candidates are passed over because of simple mistakes.',
            'Upload your polished resume to HireNest and start applying to jobs today. Our one-tap apply feature makes it easy to submit to multiple positions.',
        ],
    },
    'mobile-money-future': {
        title: 'Mobile Money: The Future of Commerce',
        category: 'Payments',
        date: 'Jan 20, 2026',
        content: [
            'In Cameroon, mobile money isn\'t just a payment method — it\'s a way of life. With over 10 million mobile money accounts in the country, services like MTN MoMo and Orange Money have become the backbone of daily commerce.',
            'At HireNest, we built our entire payment infrastructure around mobile money because we understand that most Cameroonians don\'t have traditional bank accounts. Our integration allows instant payments for marketplace purchases and job application fees.',
            'Here\'s why mobile money is transforming commerce in Cameroon:',
            'Accessibility. Anyone with a basic phone can send and receive money. No bank branch visits, no minimum balances, no hidden fees.',
            'Speed. Transactions complete in seconds. Sellers receive payments instantly, which builds trust and encourages more transactions.',
            'Security. Every transaction generates a digital receipt. Our platform adds an extra layer of protection with dispute resolution and buyer/seller verification.',
            'As mobile money adoption continues to grow across Africa, platforms like HireNest are positioned to drive the next wave of digital commerce. We\'re proud to be at the forefront of this transformation.',
        ],
    },
};

export async function generateStaticParams() {
    return Object.keys(POSTS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = POSTS[slug];
    if (!post) return { title: 'Post Not Found' };
    return { title: post.title };
}

export default async function BlogPostPage({ params }) {
    const { slug } = await params;
    const post = POSTS[slug];
    if (!post) notFound();

    return (
        <>
            <PageHeader
                badge={`📝 ${post.category}`}
                title={post.title}
                highlight=""
                subtitle={post.date}
            />
            <section className={s.pageBody}>
                <div className={s.pageInner}>
                    <article style={{ maxWidth: 740, margin: '0 auto' }}>
                        {post.content.map((paragraph, i) => (
                            <p key={i} style={{
                                fontSize: '1.05rem',
                                color: 'var(--text-secondary)',
                                lineHeight: 1.8,
                                marginBottom: 20,
                            }}>
                                {paragraph}
                            </p>
                        ))}
                    </article>

                    <div style={{ maxWidth: 740, margin: '48px auto 0', textAlign: 'center' }}>
                        <Link href="/blog" style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '12px 28px',
                            background: 'var(--primary)',
                            color: 'var(--white)',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: 700,
                            fontSize: '0.95rem',
                            textDecoration: 'none',
                        }}>
                            ← Back to Blog
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
