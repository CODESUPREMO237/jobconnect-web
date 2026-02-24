import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
    return (
        <>
            <PageHeader
                badge="🔒 Legal"
                title="Privacy"
                highlight="Policy"
                subtitle="Last updated: February 1, 2026"
            />
            <div className={s.legalContent}>
                <h2>1. Introduction</h2>
                <p>
                    JobConnect (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy.
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information
                    when you use our mobile application and website (collectively, the &quot;Platform&quot;).
                </p>

                <h2>2. Information We Collect</h2>
                <p>We collect information you provide directly to us, including:</p>
                <ul>
                    <li>Account information (name, email, phone number, password)</li>
                    <li>Profile information (skills, experience, resume, profile photo)</li>
                    <li>Transaction data (purchase history, payment methods, mobile money details)</li>
                    <li>Communication data (messages, chat history, support requests)</li>
                    <li>Device information (device type, operating system, unique identifiers)</li>
                    <li>Usage data (features used, pages visited, actions taken)</li>
                    <li>Location data (city, region — only with your permission)</li>
                </ul>

                <h2>3. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul>
                    <li>Provide, maintain, and improve our Platform</li>
                    <li>Match job seekers with relevant opportunities</li>
                    <li>Facilitate marketplace transactions and payments</li>
                    <li>Enable real-time chat and communication features</li>
                    <li>Send you notifications about jobs, messages, and marketplace activity</li>
                    <li>Prevent fraud and ensure platform safety</li>
                    <li>Analyze usage patterns to improve user experience</li>
                    <li>Comply with legal obligations</li>
                </ul>

                <h2>4. Mobile Money Payments</h2>
                <p>
                    We integrate with MTN Mobile Money and Orange Money for payment processing.
                    We do not store your complete mobile money credentials. Payment processing is
                    handled through secure, encrypted channels in partnership with licensed payment
                    service providers.
                </p>

                <h2>5. Data Sharing</h2>
                <p>We may share your information with:</p>
                <ul>
                    <li>Employers (when you apply for jobs — only your profile and application data)</li>
                    <li>Buyers/Sellers (limited contact info to facilitate marketplace transactions)</li>
                    <li>Payment providers (MTN, Orange — to process transactions)</li>
                    <li>Service providers (hosting, analytics, Firebase — to operate the Platform)</li>
                    <li>Law enforcement (when required by law or to protect rights and safety)</li>
                </ul>

                <h2>6. Data Security</h2>
                <p>
                    We implement appropriate technical and organizational measures to protect your
                    personal data against unauthorized access, alteration, disclosure, or destruction.
                    This includes encryption in transit and at rest, access controls, and regular
                    security assessments.
                </p>

                <h2>7. Your Rights</h2>
                <p>You have the right to:</p>
                <ul>
                    <li>Access and download your personal data</li>
                    <li>Correct or update your information</li>
                    <li>Delete your account and associated data</li>
                    <li>Opt out of marketing communications</li>
                    <li>Restrict processing of your data</li>
                </ul>

                <h2>8. Data Retention</h2>
                <p>
                    We retain your personal data for as long as your account is active or as needed
                    to provide services. After account deletion, we may retain anonymized data for
                    analytics purposes. Transaction records are kept for 7 years for legal compliance.
                </p>

                <h2>9. Children&apos;s Privacy</h2>
                <p>
                    Our Platform is not intended for children under 16. We do not knowingly collect
                    personal data from children. If we discover that a child has provided us with
                    personal information, we will delete it immediately.
                </p>

                <h2>10. Contact Us</h2>
                <p>
                    If you have questions about this Privacy Policy, please contact us at{' '}
                    <a href="mailto:privacy@jobconnect.cm" style={{ color: 'var(--primary)' }}>privacy@jobconnect.cm</a>.
                </p>
            </div>
        </>
    );
}
