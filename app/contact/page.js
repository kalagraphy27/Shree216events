import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WhatsAppFab from '../../components/WhatsAppFab';
import ContactForm from '../../components/ContactForm';



const Phone = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
const At = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" /><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  </svg>
);

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="sp-head">
          <div className="sp-head-in">
            <span className="why-tag">Contact Shree216events</span>
            <h1>Get a Promotional Staffing<br />&amp; Manpower Quote in Mumbai.</h1>
            <p>Share your campaign dates, location (Mumbai, Navi Mumbai, Thane), and headcount requirements. Our deployment team will provide a transparent proposal within 24 hours.</p>
          </div>
        </section>

        <section className="ct">
          <div className="ct-in">
            <aside className="ct-side">
              <div className="ct-card">
                <h3>Corporate &amp; Operations Office</h3>
                <address>
                  Off Juhu Circle, New Link Road,<br />
                  Opp. The Club, New D.N. Nagar,<br />
                  Andheri West, Mumbai,<br />
                  Maharashtra 400053, India
                </address>
                <a className="ct-row" href="tel:+917355512496"><Phone />+91 7355512496</a>
                <a className="ct-row" href="mailto:info@Shree216events.com"><At />xxxxx.com</a>
              </div>

              <div className="ct-card">
                <h3>Registered Head Office</h3>
                <address>
                  Near Mundipura Masjid, Ramganj Ward,<br />
                  Parshad Office, Ward No. 43,<br />
                  Khandwa, Madhya Pradesh 450001, India
                </address>
                <a className="ct-row" href="tel:+917355512496"><Phone />+91 7355512496</a>
              </div>

              <div className="ct-card">
                <h3>Direct Channels</h3>
                <div className="ct-links">
                  <a href="https://wa.me/917355512496" target="_blank" rel="noopener noreferrer">WhatsApp Direct →</a>
                  <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
                  <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
              </div>

              {/* next card goes here */}
            </aside>

            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}