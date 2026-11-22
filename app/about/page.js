import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WhatsAppFab from '../../components/WhatsAppFab';

const expertise = [
  {
    title: 'Brand Promoters & Sales Promoters',
    text: 'Our brand promoters represent your brand at product launches, retail activations, and mall campaigns across Mumbai. Sales promoters are trained for in-store pitching, footfall conversion, and product trials, while sampling teams execute society and street-level trial campaigns with supervised reporting.',
  },
  {
    title: 'Event Hostesses & Exhibition Staff',
    text: 'Professional hostesses, registration coordinators, and ushers handle guest flow at conferences, B2B expos, and corporate events in Mumbai and Thane. Exhibition staff support stall operations, lead capture, and visitor engagement throughout multi-day trade shows.',
  },
  {
    title: 'Field Supervisors & Team Leaders',
    text: 'Every deployment includes experienced supervisors who manage attendance, briefing, dress-code compliance, and campaign KPIs on-site — giving marketing managers a single point of accountability across multiple locations in Mumbai, Navi Mumbai, and Thane.',
  },
  {
    title: 'Retail Audits & Mystery Shopping',
    text: 'Discreet mystery shoppers and audit staff measure product placement, shelf compliance, and store pitch for retail chains and franchise owners. Standardised formats and photo evidence make it easy to compare performance across stores in the Mumbai region.',
  },
];

const steps = [
  { title: 'Requirement Intake', text: 'Clients submit campaign dates, location (Mumbai/Navi Mumbai/Thane), staff count, and profile specifications.' },
  { title: 'Promoter Shortlisting', text: 'We screen local candidates for communication skills, language fluency, and grooming standards.' },
  { title: 'Campaign Briefing', text: 'Staff undergo pre-event product briefing, pitch practice, and dress code verification.' },
  { title: 'On-Ground Deployment', text: 'Teams report on-site punctually with supervisor attendance checks and live reporting.' },
  { title: 'Field Supervision', text: 'Supervisors oversee on-ground performance, smooth guest interactions, and pitch adherence.' },
  { title: 'Campaign Closure', text: 'End-of-day attendance summary, sample distribution metrics, and operational reports delivered.' },
];

const clients = [
  'Brand Activation Agencies', 'BTL & Experiential Agencies', 'Event Management Firms',
  'FMCG & Beverage Brands', 'Consumer Electronics Companies', 'Retail Chains & Malls',
  'Exhibition & Trade Show Organizers', 'D2C & Fashion Brands', 'Corporate Event Planners',
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="ab-head">
          <div className="ab-head-in">
            <span className="why-tag">About Shree216events</span>
            <h1>Mumbai&apos;s Specialized Promotional<br />&amp; Event Staffing Partner</h1>
          </div>
        </section>

        <section className="ab-body">
          <article className="ab-card">
            <p className="ab-lead">
              Shree216events is a specialized B2B promotional manpower and event staffing agency based in Mumbai, supplying trained field personnel across Mumbai, Navi Mumbai, and Thane.
            </p>
            <p>
              We supply brand promoters, sales promoters, event hostesses, product sampling staff, registration teams, and field supervisors for marketing activations, exhibitions, mall campaigns, and corporate events.
            </p>
            <p>
              Founded to solve one practical problem — getting reliable, well-groomed staff to the right location on time — Shree216events has become a trusted B2B manpower partner for brands, marketing agencies, and event organisers across the Mumbai metropolitan region. Our teams work daily across Mumbai, Navi Mumbai, and Thane, covering shopping malls, corporate venues, exhibition centres, and high-street retail.
            </p>
            <p>
              Unlike a recruitment agency, we never place permanent employees. Every engagement is project-based: a product launch in BKC, a sampling drive in Thane, or a trade-show delegation at a Mumbai convention centre. That focus lets us maintain a deep, verified talent pool of promotional staff who are screened for communication skills, fluent in English, Hindi, and Marathi, briefed on your product script, and deployment-ready within 24 to 48 hours.
            </p>
            {/* next paragraphs / blocks go here */}
          </article>
        </section>

     <section className="abx abx-deploy">
        <div className="abx-in">
          <span className="why-tag">What We Deploy</span>
          <h2 className="abx-h">Promotional Staffing &amp; Event Staffing Expertise</h2>
          <div className="abx-grid2">
            {expertise.map((e) => (
              <article className="abx-card" key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="abx abx-steps abx-center">
        <div className="abx-in">
          <span className="why-tag">Operational Quality</span>
          <h2 className="abx-h">Our 6-Step Execution Standard</h2>
          <div className="abx-grid3">
            {steps.map((s, i) => (
              <article className="abx-card abx-step" key={s.title}>
                <span className="abx-no">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="abx abx-clients abx-center">
        <div className="abx-in">
          <span className="why-tag">Clientele</span>
          <h2 className="abx-h">Who We Partner With</h2>
          <div className="chips">
            {clients.map((c) => (
              <span className="chip" key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>
      </main>

      <Footer />
      <WhatsAppFab />
    </>
  );
}