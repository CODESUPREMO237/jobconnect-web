import PageHeader from '../components/ui/PageHeader';
import s from '../components/ui/PageContent.module.css';

export const metadata = { title: 'Terms of Service' };

export default function TermsPage() {
    return (
        <>
            <PageHeader
                badge="📜 Legal"
                title="Terms of"
                highlight="Service"
                subtitle="Last updated: February 1, 2026"
            />
            <div className={s.legalContent}>
                <h2>1. Acceptance of Terms</h2>
                <p>
                    By accessing or using the JobConnect platform (&quot;Platform&quot;), including our mobile
                    application and website, you agree to be bound by these Terms of Service. If you
                    do not agree to these terms, please do not use our Platform.
                </p>

                <h2>2. Eligibility</h2>
                <p>
                    You must be at least 16 years old to create an account. By using JobConnect,
                    you represent that you meet this age requirement and that all registration
                    information you provide is accurate and truthful.
                </p>

                <h2>3. Account Responsibilities</h2>
                <p>
                    You are responsible for maintaining the confidentiality of your account credentials
                    and for all activities that occur under your account. You agree to:
                </p>
                <ul>
                    <li>Provide accurate and complete information during registration</li>
                    <li>Keep your account credentials secure and not share them</li>
                    <li>Notify us immediately of any unauthorized use of your account</li>
                    <li>Accept responsibility for all activities under your account</li>
                </ul>

                <h2>4. Job Listings</h2>
                <p>
                    Employers are solely responsible for the accuracy of job listings posted on JobConnect.
                    We do not guarantee the authenticity of any job listing and recommend that users
                    exercise due diligence. JobConnect is not an employer and does not provide jobs directly.
                </p>

                <h2>5. Marketplace</h2>
                <p>
                    JobConnect acts as a platform to connect buyers and sellers. We are not a party to
                    any transaction between users. Sellers are responsible for the accuracy of product
                    descriptions, pricing, and fulfillment. Buyers should verify products before purchase.
                </p>
                <ul>
                    <li>All product listings must be legal and comply with Cameroonian law</li>
                    <li>Prohibited items include counterfeit goods, weapons, and illegal substances</li>
                    <li>Sellers must honor prices and descriptions listed on the Platform</li>
                    <li>Disputes are subject to our dispute resolution process</li>
                </ul>

                <h2>6. Payments</h2>
                <p>
                    Payments on JobConnect are processed through MTN Mobile Money and Orange Money.
                    By using our payment features, you agree to the terms and conditions of the
                    respective mobile money provider. Transaction fees may apply as displayed
                    before each transaction.
                </p>

                <h2>7. Prohibited Conduct</h2>
                <p>You agree not to:</p>
                <ul>
                    <li>Post false, misleading, or fraudulent content</li>
                    <li>Harass, threaten, or intimidate other users</li>
                    <li>Use the Platform for any illegal purpose</li>
                    <li>Spam, scrape, or attempt to extract data from the Platform</li>
                    <li>Impersonate any person or entity</li>
                    <li>Interfere with the proper functioning of the Platform</li>
                    <li>Create multiple accounts for deceptive purposes</li>
                </ul>

                <h2>8. Intellectual Property</h2>
                <p>
                    The JobConnect name, logo, and all related trademarks, service marks, and content
                    are the property of JobConnect and are protected by intellectual property laws.
                    You may not use our branding without prior written consent.
                </p>

                <h2>9. Termination</h2>
                <p>
                    We reserve the right to suspend or terminate your account at our discretion if
                    you violate these Terms of Service. You may delete your account at any time
                    through the app settings.
                </p>

                <h2>10. Limitation of Liability</h2>
                <p>
                    JobConnect is provided &quot;as is&quot; without warranties of any kind. We are not liable
                    for any damages arising from your use of the Platform, including but not limited to
                    losses from marketplace transactions, job applications, or service interruptions.
                </p>

                <h2>11. Governing Law</h2>
                <p>
                    These Terms are governed by and construed in accordance with the laws of the
                    Republic of Cameroon. Any disputes shall be resolved in the courts of Douala, Cameroon.
                </p>

                <h2>12. Contact</h2>
                <p>
                    For questions about these Terms, please contact us at{' '}
                    <a href="mailto:legal@jobconnect.cm" style={{ color: 'var(--primary)' }}>legal@jobconnect.cm</a>.
                </p>
            </div>
        </>
    );
}
