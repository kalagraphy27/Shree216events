'use client';
import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WhatsAppFab from '../../components/WhatsAppFab';


const groups = [
  {
    title: 'Brand & Sales Promoters',
    text: 'Trained, well-groomed promoters for product launches, brand awareness campaigns, and sales conversions. Deployed at malls, retail chains, and high-street activations across Mumbai, Navi Mumbai, and Thane.',
    items: ['Brand Promoters', 'Sales Promoters', 'In-Store Promoters', 'Mall Promoters'],
    clients: 'FMCG, Consumer Electronics, and Retail Brands.',
  },
  {
    title: 'Product Sampling & Distribution',
    text: 'Energetic field staff for direct consumer sampling, leaflet distribution, and trial campaigns. Ideal for FMCG launches and society sampling drives across the Mumbai metropolitan region.',
    items: ['Product Sampling Staff', 'Flier Distribution Staff', 'Roadshow Staff'],
    clients: 'Beverage, Snacks, Beauty, and D2C Brands.',
  },
  {
    title: 'Event & Exhibition Staffing',
    text: 'Professional hostesses, registration executives, ushers, and exhibition staff for B2B expos. Supplied for conferences, trade shows, and corporate events throughout Mumbai and Thane.',
    items: ['Event Hostesses', 'Exhibition Staff', 'Registration Staff', ],
    clients: 'Event Organizers, Corporate Agencies, and Trade Shows.',
  },
  {
    title: 'Field Operations & Supervision',
    text: 'Experienced supervisors and team leaders to manage attendance, briefing, and campaign KPIs. A single point of accountability for multi-location campaigns across the tri-region.',
    items: ['Field Supervisors', 'Team Leaders'],
    clients: 'Marketing Agencies and Multi-Location Campaign Managers.',
  },
  // {
  //   title: 'Retail Compliance & Audits',
  //   text: 'Discreet mystery shoppers and audit staff to measure product placement, store pitch, and compliance. Standardised audit formats for retail chains operating in Mumbai, Navi Mumbai, and Thane.',
  //   items: ['Mystery Shoppers', 'Audit Staff'],
  //   clients: 'Franchise Owners, Retail Chains, and Quality Assurance Teams.',
  // },
];

const faqs = [
  {
    q: 'What promotional manpower services does Shree216events offer?',
    a: 'Shree216events provides 15 core services including Brand Promoters, Sales Promoters, Product Sampling Staff, Event Hostesses, Exhibition Staff, Registration Staff, Mall Promoters, Roadshow Staff, Ushering Staff, Flier Distribution Staff, Field Supervisors, Team Leaders, Mystery Shoppers, Audit Staff, and In-Store Promoters.',
  },
  {
    q: 'What areas do you serve?',
    a: 'Shree216events operates across Mumbai (Andheri, Bandra, BKC, Powai, Goregaon, Malad, Borivali, Lower Parel), Navi Mumbai (Vashi, Nerul, Airoli), and Thane West.',
  },
  {
    q: 'Do you supply permanent staff or security personnel?',
    a: 'No. Shree216events is exclusively a B2B Promotional Manpower & Event Staffing agency. We focus strictly on temporary, project-based promotional and event workforce deployment.',
  },
  {
    q: 'How are promoters screened and trained?',
    a: 'Our staff are screened for communication, language proficiency (English, Hindi, Marathi), grooming, and punctual reporting before being briefed on client-specific product scripts.',
  },
  {
    q: 'What is your lead time for deploying field teams?',
    a: 'We can fulfill requirements within 24 to 48 hours for standard campaign setups depending on headcount and location.',
  },
  {
    q: 'How can I request a quote for my campaign?',
    a: 'Fill out our online contact form or message our team directly via WhatsApp (+91 7355512496) with your dates, headcount, and location requirements.',
  },
];

export default function ServicesPage() {
     const [open, setOpen] = useState(0);
  return (
    <>
      <Navbar />

      <main>
        <section className="sp-head">
          <div className="sp-head-in">
            <span className="why-tag">Promotional Services</span>
            <h1>Promotional Manpower &amp;<br />Event Staffing Services in Mumbai</h1>
            <p>Shree216events provides trained field staff and event manpower for brand activations, trade expos, retail promotions, and product sampling across Mumbai, Navi Mumbai, and Thane.</p>
          </div>
        </section>

        <section className="sp-cov">
          <div className="sp-cov-in">
            <div className="sp-cov-l">
              <span className="why-tag">Coverage</span>
              <h2>Event Staffing Services in Mumbai, Navi Mumbai &amp; Thane</h2>
            </div>
            <div className="sp-cov-r">
              <p>Shree216events supplies promotional manpower and event staffing across the Mumbai metropolitan region. In Mumbai, our teams cover Andheri, Bandra, BKC, Powai, Lower Parel, Goregaon, Borivali, and Malad for mall activations, product launches, and exhibitions. In Navi Mumbai we operate across Vashi, Nerul, and Airoli, while Thane coverage focuses on Thane West and its retail corridors.</p>
              <p>Because we maintain local manpower pools in each region, brand promoters, sales promoters, event hostesses, registration teams, and field supervisors can be deployed within 24 to 48 hours — with local language fluency in English, Hindi, and Marathi and a Shree216events team leader supervising every on-ground campaign.</p>
            </div>
          </div>
        </section>

       <section className="core" id="core-services">
      <div className="core-in">
        <h2>Our Services</h2>
        <span className="core-sub">Strictly Focused Scope</span>

        <div className="core-grid">
          {groups.map((g) => (
            <article className="core-card" key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.text}</p>

              <div className="core-bottom">
                <span className="core-label">Services Included</span>
                <ul>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <div className="core-clients">
                  <span>Primary Clients:</span> {g.clients}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {/* <section className="acc" id="faq">
      <div className="acc-in">
        <span className="why-tag">FAQ</span>
        <h2>Frequently Asked Questions</h2>

        <div className="acc-list">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={`acc-item${isOpen ? ' open' : ''}`} key={f.q}>
                <button
                  className="acc-q"
                  id={`acc-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`acc-a-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <i className="acc-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </i>
                </button>
                <div className="acc-a" id={`acc-a-${i}`} role="region" aria-labelledby={`acc-q-${i}`}>
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section> */}
    </section>
        
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}