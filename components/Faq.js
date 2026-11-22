const faqs = [
  {
    q: 'What regions in Mumbai do you cover for promotional staffing?',
    a: 'Deploymo covers all major areas across Mumbai (Andheri, Bandra, BKC, Powai, Goregaon, Malad, Borivali, Lower Parel), Navi Mumbai (Vashi, Nerul, Airoli), and Thane (Thane West).',
  },
  {
    q: 'How quickly can Deploymo deploy promoters or event hostesses?',
    a: 'We accommodate both planned marketing campaigns and urgent short-notice requirements. Standard turnaround for verified team allocation is 24 to 48 hours.',
  },
  {
    q: 'Do you supply staff for permanent corporate roles or security?',
    a: 'No. Deploymo is exclusively a B2B Promotional Manpower and Event Staffing agency. We focus strictly on short-term promotional staff, brand promoters, hostesses, and event execution personnel.',
  },
  {
    q: 'How do you ensure staff punctuality and grooming on-ground?',
    a: 'All deployed personnel undergo campaign-specific briefing, mandatory dress code checks, and are supervised on-site by assigned Deploymo Team Leaders with live check-ins.',
  },
  {
    q: 'How can I request a quote for an upcoming event or campaign?',
    a: 'You can submit an inquiry through our website contact form or directly message our team on WhatsApp at +91 8982652749 for immediate quotation.',
  },
];

const COLS = 5;
const ROWS = 4;

export default function Faq() {
  return (
    <section className="faq">
      <div className="faq-in">
        <div className="faq-pix" aria-hidden="true">
          {Array.from({ length: COLS * ROWS }).map((_, i) => {
            const c = i % COLS;
            const r = Math.floor(i / COLS);
            return <i key={i} style={{ animationDelay: `${((c * 5 + r * 3) % 11) * 0.16}s` }} />;
          })}
        </div>
        <span className="why-tag">Frequently Asked Questions</span>
        <h2>Event staffing FAQs for<br />Mumbai, Navi Mumbai &amp; Thane.</h2>

        <div className="faq-list">
          {faqs.map((f) => (
            <article className="faq-card" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>

        <a className="faq-btn" href="#contact">Read All FAQs →</a>
      </div>
    </section>
  );
}