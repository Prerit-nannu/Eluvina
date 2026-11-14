import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Eluvina Aesthetics Centre Dehradun',
  description: 'Official Privacy Policy for Eluvina Aesthetics website and mobile application. Learn how we collect, protect, and handle your consultation and personal data.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="page-header">
        <span className="section-tag">Legal & Compliance</span>
        <h1>Privacy <span className="highlight">Policy</span></h1>
        <p style={{ maxWidth: '650px', margin: '0 auto' }}>
          Last Updated: November 14, 2026 • Effective Date: November 14, 2026
        </p>
      </div>

      <section className="page-section" style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px 80px' }}>
        <div style={{ background: 'var(--gradient-card)', padding: '40px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', lineHeight: '1.8', color: 'var(--secondary)' }}>
          
          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '1.6rem' }}>1. Introduction</h2>
          <p style={{ marginBottom: '20px' }}>
            Welcome to <strong>Eluvina Aesthetics</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), operating from <strong>Safegate Medical Centre</strong>, 83 Araghar Chowk, Model Colony, Dalanwala, Dehradun, Uttarakhand 248001. We are committed to safeguarding the privacy and confidentiality of our patients, clients, and visitors across our website (<a href="https://aesthetics.eluvina.com" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>https://aesthetics.eluvina.com</a>) and our <strong>Eluvina Aesthetics Android Mobile Application</strong>.
          </p>
          <p style={{ marginBottom: '24px' }}>
            This Privacy Policy describes how we collect, use, process, and protect your personal and consultation information when you use our website, mobile application, and related clinic services.
          </p>

          <hr style={{ border: 'none', borderTop: '1px solid var(--primary-light)', margin: '30px 0' }} />

          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '1.6rem' }}>2. Information We Collect</h2>
          <p style={{ marginBottom: '12px' }}>We collect information that you voluntarily provide to us when interacting with our clinic:</p>
          <ul style={{ paddingLeft: '24px', marginBottom: '20px' }}>
            <li style={{ marginBottom: '8px' }}><strong>Contact & Identity Details:</strong> Full name, telephone/mobile number, email address, and city or locality.</li>
            <li style={{ marginBottom: '8px' }}><strong>Consultation & Appointment Requests:</strong> Selected aesthetic procedures (e.g. FUE Hair Transplant, PRP Therapy, HydraFacial, Lasers, Dermal Fillers), preferred dates/time slots, and voluntarily submitted notes or skin concerns.</li>
            <li style={{ marginBottom: '8px' }}><strong>Referral & Cash Rewards Data:</strong> UPI-linked mobile number, name, and referral code if you participate in our referral partner program.</li>
            <li style={{ marginBottom: '8px' }}><strong>Order Inquiries:</strong> Selected skincare and haircare products, quantities, and delivery details requested via WhatsApp or phone inquiry.</li>
            <li style={{ marginBottom: '8px' }}><strong>Technical & Usage Data:</strong> Device model, operating system version, and anonymous crash/analytics metrics collected to ensure mobile app performance and security.</li>
          </ul>

          <hr style={{ border: 'none', borderTop: '1px solid var(--primary-light)', margin: '30px 0' }} />

          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '1.6rem' }}>3. How We Use Your Information</h2>
          <p style={{ marginBottom: '12px' }}>We use the collected information solely for legitimate clinical and operational purposes, including:</p>
          <ul style={{ paddingLeft: '24px', marginBottom: '20px' }}>
            <li style={{ marginBottom: '8px' }}>Scheduling, confirming, and managing your clinic consultations and treatments.</li>
            <li style={{ marginBottom: '8px' }}>Sending pre-procedure instructions, appointment reminders, and post-treatment aftercare guidance.</li>
            <li style={{ marginBottom: '8px' }}>Responding to your medical queries and customer support messages via WhatsApp or phone.</li>
            <li style={{ marginBottom: '8px' }}>Fulfilling clinical product orders and verifying referral reward disbursements.</li>
            <li style={{ marginBottom: '8px' }}>Maintaining legal, statutory, and medical record-keeping requirements under applicable healthcare guidelines.</li>
          </ul>
          <div style={{ background: '#FAF6F0', borderLeft: '4px solid var(--primary)', padding: '14px 18px', borderRadius: '4px', marginBottom: '24px' }}>
            <strong>Our Commitment:</strong> We do <em>not</em> sell, rent, monetize, or trade your personal or health data to any third-party advertisers or data brokers.
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--primary-light)', margin: '30px 0' }} />

          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '1.6rem' }}>4. Data Sharing & Third-Party Integrations</h2>
          <p style={{ marginBottom: '12px' }}>We share your information only in the limited circumstances outlined below:</p>
          <ul style={{ paddingLeft: '24px', marginBottom: '20px' }}>
            <li style={{ marginBottom: '8px' }}><strong>Authorized Medical Staff:</strong> Doctors, trichologists, and clinic care managers directly involved in your care.</li>
            <li style={{ marginBottom: '8px' }}><strong>Communication Platforms (WhatsApp/Meta):</strong> When you choose to initiate a chat or booking via WhatsApp, your message is transmitted through WhatsApp&apos;s encrypted platform subject to their terms and privacy policy.</li>
            <li style={{ marginBottom: '8px' }}><strong>Cloud & Database Hosting:</strong> Secure database and cloud server providers that process data using industry-standard encryption protocols.</li>
            <li style={{ marginBottom: '8px' }}><strong>Legal Obligations:</strong> When required by applicable Indian law, judicial summons, or government healthcare authorities.</li>
          </ul>

          <hr style={{ border: 'none', borderTop: '1px solid var(--primary-light)', margin: '30px 0' }} />

          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '1.6rem' }}>5. Data Security & Storage</h2>
          <p style={{ marginBottom: '20px' }}>
            We implement robust technical and organizational security measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. All data transmitted between your device and our systems utilizes modern HTTPS / TLS encryption. Access to patient records is strictly restricted to authorized clinic personnel on a need-to-know basis.
          </p>

          <hr style={{ border: 'none', borderTop: '1px solid var(--primary-light)', margin: '30px 0' }} />

          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '1.6rem' }}>6. Your Rights & Data Deletion Requests</h2>
          <p style={{ marginBottom: '12px' }}>In compliance with Google Play Developer Policies and data protection regulations, you have the right to:</p>
          <ul style={{ paddingLeft: '24px', marginBottom: '20px' }}>
            <li style={{ marginBottom: '8px' }}>Request a copy of the personal data we hold about you.</li>
            <li style={{ marginBottom: '8px' }}>Request correction of inaccurate or incomplete contact details.</li>
            <li style={{ marginBottom: '8px' }}><strong>Request Permanent Data Deletion:</strong> You may request the complete deletion of your account, contact information, and referral profile by contacting us at <a href="mailto:aesthetics@eluvina.com" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>aesthetics@eluvina.com</a> or messaging <a href="https://wa.me/919286577083" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>+91 92865 77083</a>. We will process and confirm your deletion request within 15 business days.</li>
          </ul>

          <hr style={{ border: 'none', borderTop: '1px solid var(--primary-light)', margin: '30px 0' }} />

          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '1.6rem' }}>7. Children&apos;s Privacy</h2>
          <p style={{ marginBottom: '20px' }}>
            Our website, mobile app, and medical aesthetic services are intended exclusively for individuals aged 18 and older. We do not knowingly solicit or collect personal information from minors under 18 years of age without explicit parental or legal guardian consent for pediatric dermatological care.
          </p>

          <hr style={{ border: 'none', borderTop: '1px solid var(--primary-light)', margin: '30px 0' }} />

          <h2 style={{ color: 'var(--primary)', marginBottom: '16px', fontSize: '1.6rem' }}>8. Contact Us & Grievance Redressal</h2>
          <p style={{ marginBottom: '16px' }}>
            If you have any questions, concerns, or requests regarding this Privacy Policy or your data, please contact our Data & Grievance Officer:
          </p>
          <div style={{ background: '#FFFFFF', border: '1px solid #EBE5DC', padding: '20px 24px', borderRadius: 'var(--radius-sm)', lineHeight: '1.7' }}>
            <strong>Eluvina Aesthetics Centre</strong><br />
            Safegate Medical Centre, 83 Araghar Chowk, Model Colony<br />
            Dalanwala, Dehradun, Uttarakhand 248001, India<br />
            <strong>Telephone:</strong> +91 92865 77083<br />
            <strong>Email:</strong> aesthetics@eluvina.com<br />
            <strong>Official Website:</strong> <a href="https://aesthetics.eluvina.com" style={{ color: 'var(--primary)' }}>https://aesthetics.eluvina.com</a>
          </div>

          <div style={{ marginTop: '30px', textAlign: 'center' }}>
            <Link href="/" className="btn-secondary" style={{ display: 'inline-block' }}>
              ← Return to Homepage
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}
