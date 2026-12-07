'use client';
import Header from '../common/Header';
import Footer from '../common/Footer';

const EFFECTIVE_DATE = 'December 7, 2026';
const COMPANY = 'Soltec Engineering Limited';
const CONTACT_EMAIL = 'info@solteceng.com';
const CONTACT_PHONE = '+234 803 981 4257';
const CONTACT_ADDRESS = '#27 Billy Okoye Boulevard, Agu-Awka, Anambra State, Nigeria';

const sections = [
  { id: 'who-we-are', title: '1. Who We Are' },
  { id: 'information-we-collect', title: '2. Information We Collect' },
  { id: 'how-we-use', title: '3. How We Use Your Information' },
  { id: 'legal-basis', title: '4. Legal Basis for Processing' },
  { id: 'sharing', title: '5. How We Share Your Information' },
  { id: 'app-permissions', title: '6. Mobile App Permissions' },
  { id: 'cookies', title: '7. Cookies and Similar Technologies' },
  { id: 'retention', title: '8. Data Retention' },
  { id: 'account-deletion', title: '9. Account and Data Deletion' },
  { id: 'security', title: '10. Data Security' },
  { id: 'your-rights', title: '11. Your Rights and Choices' },
  { id: 'children', title: "12. Children's Privacy" },
  { id: 'international', title: '13. International Data Transfers' },
  { id: 'third-party-links', title: '14. Third-Party Links and Services' },
  { id: 'changes', title: '15. Changes to This Policy' },
  { id: 'contact', title: '16. Contact Us' },
];

const Section = ({ id, title, children }) => (
  <section id={id} className='scroll-mt-24 flex flex-col gap-4'>
    <h2 className='text-2xl md:text-[28px] font-bold text-gray-900'>{title}</h2>
    <div className='flex flex-col gap-4 text-gray-700 text-base leading-7'>{children}</div>
  </section>
);

const List = ({ items }) => (
  <ul className='list-disc pl-6 flex flex-col gap-2'>
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);

const PrivacyPolicy = () => {
  return (
    <div className='min-h-screen w-full bg-gradient-to-b from-gray-50 to-gray-200'>
      <Header />

      <main className='flex flex-col items-center px-4 pt-12 md:pt-16 pb-20'>
        <div className='flex flex-col gap-3 items-center justify-center mb-10'>
          <h1 className='font-bold text-4xl md:text-5xl text-gray-900 tracking-tight text-center'>
            Privacy Policy
          </h1>
          <p className='text-gray-500 text-center'>Effective date: {EFFECTIVE_DATE}</p>
          <div className='w-16 h-1.5 rounded-full bg-yellow-400 mt-2' />
        </div>

        <article className='bg-white/80 shadow-xl border border-white/50 w-full max-w-4xl rounded-3xl px-6 py-10 md:p-12 flex flex-col gap-12'>
          <div className='flex flex-col gap-4 text-gray-700 text-base leading-7'>
            <p>
              This Privacy Policy explains how {COMPANY} (&quot;Soltec&quot;, &quot;we&quot;,
              &quot;us&quot; or &quot;our&quot;) collects, uses, shares and protects personal
              information when you visit our website (solteceng.com), use Soltec Academy, use any of
              our mobile applications on Android or iOS (together, the &quot;Apps&quot;), or
              otherwise engage with our engineering, technology and training services (together,
              the &quot;Services&quot;).
            </p>
            <p>
              By using our Services, you acknowledge that you have read and understood this Policy.
              If you do not agree with it, please do not use the Services.
            </p>
          </div>

          {/* Table of contents */}
          <nav aria-label='Table of contents' className='bg-gray-50 border border-gray-200 rounded-2xl p-6'>
            <h2 className='text-sm text-gray-500 font-semibold uppercase tracking-wider mb-4'>
              Contents
            </h2>
            <ol className='grid grid-cols-1 mdl:grid-cols-2 gap-2'>
              {sections.map(s => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className='text-gray-800 hover:text-yellow-600 transition-colors'>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <Section id='who-we-are' title='1. Who We Are'>
            <p>
              {COMPANY} is an engineering and technology company registered in Nigeria, providing
              power and energy, smart security, software development, building and construction,
              robotics and automation services, and technical training. {COMPANY} is the data
              controller responsible for your personal information under this Policy.
            </p>
            <p>
              Registered address: {CONTACT_ADDRESS}. Email: {CONTACT_EMAIL}.
            </p>
          </Section>

          <Section id='information-we-collect' title='2. Information We Collect'>
            <p>We collect only the information we need to provide and improve our Services.</p>

            <h3 className='text-lg font-semibold text-gray-900'>a. Information you give us</h3>
            <List
              items={[
                <><strong>Contact details</strong> — your name, email address and phone number when you contact us, request a quote, subscribe to our newsletter, or create an account.</>,
                <><strong>Account information</strong> — login credentials and profile details (such as name, photo and course preferences) if you register on Soltec Academy or our Apps. Passwords are stored in encrypted (hashed) form.</>,
                <><strong>Project information</strong> — project descriptions, categories and any documents, drawings or images you upload when requesting a quotation.</>,
                <><strong>Messages and support</strong> — the content of messages, enquiries and feedback you send us.</>,
                <><strong>Payment information</strong> — when you pay for a course or service, payments are processed by licensed third-party payment processors. We receive confirmation of the transaction (such as amount, date and reference) but we do not collect or store your full card details.</>,
              ]}
            />

            <h3 className='text-lg font-semibold text-gray-900'>b. Information collected automatically</h3>
            <List
              items={[
                <><strong>Device and usage data</strong> — device type, operating system and version, app version, browser type, IP address, language settings, pages or screens viewed, and the date and time of access.</>,
                <><strong>Diagnostics</strong> — crash logs and performance data used to keep the Apps stable.</>,
                <><strong>Cookies and similar technologies</strong> — see Section 7.</>,
              ]}
            />

            <h3 className='text-lg font-semibold text-gray-900'>c. Information from third parties</h3>
            <p>
              If you choose to sign in with a third-party service (for example, Google or Apple), we
              receive basic profile information that you authorise that service to share, such as
              your name and email address. With &quot;Sign in with Apple&quot;, you may choose to
              hide your email address, in which case we receive a private relay address.
            </p>

            <p>
              We do <strong>not</strong> knowingly collect sensitive personal data (such as health,
              biometric, religious or financial account data) and we do <strong>not</strong> sell
              your personal information.
            </p>
          </Section>

          <Section id='how-we-use' title='3. How We Use Your Information'>
            <List
              items={[
                'To provide, operate and maintain the Services, including your account and course access.',
                'To respond to enquiries, prepare quotations and deliver the engineering services you request.',
                'To process payments and send receipts and transaction-related messages.',
                'To send service notices, such as security alerts, updates and changes to our terms.',
                'To send newsletters and promotional messages where you have opted in. You can unsubscribe at any time.',
                'To monitor, troubleshoot and improve the performance, security and usability of the Services.',
                'To detect and prevent fraud, abuse and security incidents.',
                'To comply with legal obligations and enforce our terms.',
              ]}
            />
            <p>
              We do not use your personal information for automated decision-making that produces
              legal or similarly significant effects on you, and we do not track you across apps or
              websites owned by other companies for advertising purposes.
            </p>
          </Section>

          <Section id='legal-basis' title='4. Legal Basis for Processing'>
            <p>
              Where the Nigeria Data Protection Act 2023 (NDPA), the EU/UK General Data Protection
              Regulation (GDPR) or similar laws apply, we process your personal information on the
              following bases:
            </p>
            <List
              items={[
                <><strong>Contract</strong> — to provide the Services you request.</>,
                <><strong>Consent</strong> — for marketing messages and optional device permissions. You may withdraw consent at any time.</>,
                <><strong>Legitimate interests</strong> — to secure and improve our Services, where those interests are not overridden by your rights.</>,
                <><strong>Legal obligation</strong> — to comply with tax, accounting and other legal requirements.</>,
              ]}
            />
          </Section>

          <Section id='sharing' title='5. How We Share Your Information'>
            <p>We share personal information only as described below:</p>
            <List
              items={[
                <><strong>Service providers</strong> — trusted vendors who help us operate the Services, such as cloud hosting, email delivery, payment processing, analytics and crash reporting. They may only use your data to perform services for us and must protect it.</>,
                <><strong>Legal and safety</strong> — when required by law, court order or a government authority, or to protect the rights, property or safety of Soltec, our users or the public.</>,
                <><strong>Business transfers</strong> — in connection with a merger, acquisition or sale of assets, subject to this Policy.</>,
                <><strong>With your consent</strong> — in any other case where you have asked or agreed for us to share it.</>,
              ]}
            />
            <p>We do not sell, rent or trade your personal information to third parties.</p>
          </Section>

          <Section id='app-permissions' title='6. Mobile App Permissions'>
            <p>
              Our Apps may ask for access to certain device features. Each permission is requested
              only when the related feature is used, and you can grant or revoke it at any time in
              your device settings. Refusing a permission will only limit the related feature.
            </p>
            <List
              items={[
                <><strong>Camera and photos/media</strong> — to let you take or upload a profile picture or project documents.</>,
                <><strong>Notifications</strong> — to send course updates, reminders and service alerts.</>,
                <><strong>Internet / network access</strong> — to connect to our servers and deliver content.</>,
                <><strong>Location (if requested)</strong> — only to show site or service information relevant to your area; we do not track your location in the background.</>,
              ]}
            />
          </Section>

          <Section id='cookies' title='7. Cookies and Similar Technologies'>
            <p>
              Our website uses cookies and similar technologies to keep you signed in, remember your
              preferences and understand how the site is used. Essential cookies are needed for the
              site to work. You can block or delete cookies through your browser settings, though
              some features may then not work properly.
            </p>
          </Section>

          <Section id='retention' title='8. Data Retention'>
            <p>
              We keep personal information only for as long as necessary for the purposes described
              in this Policy:
            </p>
            <List
              items={[
                'Account data is kept while your account is active and deleted within 30 days of a deletion request, unless we must keep it longer by law.',
                'Enquiry and quotation records are kept for up to 3 years to manage our business relationship with you.',
                'Transaction records are kept for as long as required by applicable tax and accounting laws (generally up to 6 years).',
                'Newsletter data is kept until you unsubscribe.',
              ]}
            />
            <p>When data is no longer needed, we securely delete or anonymise it.</p>
          </Section>

          <Section id='account-deletion' title='9. Account and Data Deletion'>
            <p>You can request deletion of your account and associated personal data at any time:</p>
            <List
              items={[
                <><strong>In the App</strong> — go to <em>Profile → Settings → Delete Account</em> and confirm.</>,
                <><strong>By email</strong> — send a request from your registered email address to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}?subject=Account%20Deletion%20Request`} className='text-yellow-600 underline'>{CONTACT_EMAIL}</a>{' '}
                  with the subject &quot;Account Deletion Request&quot;. You do not need to have the App installed.</>,
              ]}
            />
            <p>
              We will confirm your request and delete your account and personal data within 30 days.
              Some information may be retained where required by law (for example, payment records
              for tax purposes) or to resolve disputes and prevent fraud; this retained data is kept
              securely and is not used for any other purpose. Deleting the App from your device does
              not delete your account.
            </p>
          </Section>

          <Section id='security' title='10. Data Security'>
            <p>
              We use appropriate technical and organisational measures to protect your information,
              including encryption of data in transit (HTTPS/TLS), hashed passwords, access controls
              and secure hosting. However, no method of transmission or storage is completely
              secure, and we cannot guarantee absolute security. If we become aware of a breach that
              affects your personal data, we will notify you and the relevant authorities as
              required by law.
            </p>
          </Section>

          <Section id='your-rights' title='11. Your Rights and Choices'>
            <p>Depending on where you live, you may have the right to:</p>
            <List
              items={[
                'Access the personal information we hold about you and receive a copy.',
                'Correct inaccurate or incomplete information.',
                'Request deletion of your information.',
                'Object to or restrict certain processing.',
                'Request a portable copy of your data.',
                'Withdraw consent at any time, without affecting earlier processing.',
                'Opt out of marketing messages using the unsubscribe link or by contacting us.',
                'Lodge a complaint with a data protection authority, such as the Nigeria Data Protection Commission (NDPC).',
              ]}
            />
            <p>
              To exercise any of these rights, contact us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className='text-yellow-600 underline'>{CONTACT_EMAIL}</a>.
              We may need to verify your identity before responding, and we will respond within the
              time required by applicable law (generally within 30 days).
            </p>
          </Section>

          <Section id='children' title="12. Children's Privacy">
            <p>
              Our Services are not directed to children under 13 years of age, and we do not
              knowingly collect personal information from them. Where our training programmes admit
              learners under 18, registration must be completed by, or with the consent of, a parent
              or guardian. If you believe a child has provided us with personal information without
              such consent, please contact us and we will delete it promptly.
            </p>
          </Section>

          <Section id='international' title='13. International Data Transfers'>
            <p>
              Our servers and service providers may be located outside your country, including
              outside Nigeria. When we transfer personal information internationally, we take steps
              to ensure it receives an adequate level of protection as required by applicable law,
              such as using contractual safeguards with our providers.
            </p>
          </Section>

          <Section id='third-party-links' title='14. Third-Party Links and Services'>
            <p>
              Our Services may contain links to third-party websites and services, such as social
              media platforms and payment providers. We are not responsible for their privacy
              practices, and we encourage you to read their privacy policies.
            </p>
          </Section>

          <Section id='changes' title='15. Changes to This Policy'>
            <p>
              We may update this Privacy Policy from time to time. When we do, we will revise the
              effective date at the top of this page and, for significant changes, notify you
              through the Services or by email. Your continued use of the Services after an update
              means you accept the revised Policy.
            </p>
          </Section>

          <Section id='contact' title='16. Contact Us'>
            <p>If you have any questions or requests about this Privacy Policy, please contact us:</p>
            <div className='bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col gap-2'>
              <span className='font-semibold text-gray-900'>{COMPANY}</span>
              <span>{CONTACT_ADDRESS}</span>
              <span>
                Email:{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className='text-yellow-600 underline'>{CONTACT_EMAIL}</a>
              </span>
              <span>Phone: {CONTACT_PHONE}</span>
            </div>
          </Section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
