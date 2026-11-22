'use client';
import Faq from '../components/Faq';
import Footer from '../components/footer';
import LiveOps from '../components/LiveOps';
import Navbar from '../components/Navbar';
import { useEffect, useRef, useState } from 'react';
import WhatsAppFab from '../components/WhatsAppFab';

const icon = (d) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);

const cards = [
  {
    title: 'Managed Field Manpower',
    text: 'Every promoter, hostess, and field executive is screened for communication skills, grooming, and campaign readiness. Supervised on-ground execution for total operational peace of mind.',
    wide: true,
    svg: icon(<><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.700 6 6" /><path d="M16 4.500a3.200 3.200 0 0 1 0 6" /><path d="M18 14.500c1.800.800 3 2.600 3 5.500" /></>),
  },
  {
    title: 'Rapid Deployment',
    text: 'Turnkey staffing fulfillment within 24 to 48 hours for urgent marketing activations and corporate events.',
    svg: icon(<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />),
  },
  {
    title: 'Tri-Region Coverage',
    text: 'Dedicated local manpower pools across Mumbai, Navi Mumbai, and Thane West for seamless logistics.',
    svg: icon(<><path d="M12 21s7-6.100 7-11.500A7 7 0 0 0 5 9.500C5 14.900 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></>),
  },
  {
    title: 'Supervised Quality',
    text: 'Experienced Team Leaders monitor dress code compliance, pitch accuracy, and daily attendance logs.',
    svg: icon(<path d="M12 3 4.500 6v5.500c0 4.600 3.100 8.200 7.500 9.500 4.400-1.300 7.500-4.900 7.500-9.500V6L12 3Z" />),
  },
];

const items = [
  {
    tag: 'Brand Promoters',
    title: 'Brand Promoters & Ambassadors',
    text: 'Articulate, trained brand ambassadors and promoters who represent your brand vision during activations, product launches, and high-visibility campaigns.',
    meta: [['Mumbai Wide', 'Coverage'], ['Short / Long Term', 'Contracts']],
    img: '/img1.jpeg',
  },
  {
    tag: 'Sales & Retail Promoters',
    title: 'In-Store & Retail Promoters',
    text: 'Active sales promoters deployed across modern trade, retail outlets, and malls to drive footfall conversion and boost product trials.',
    meta: [['Trained', 'Pitching'], ['High Impact', 'Conversions']],
    img: '/img2.jpeg',
  },
  {
    tag: 'Sampling & Field Exec',
    title: 'Product Sampling & Field Staff',
    text: 'Dynamic teams for product sampling, society activations, mall promotions, and roadshows targeting key consumer segments.',
    meta: [['Rapid', 'Deployment'], ['Supervised', 'Execution']],
    img: '/img3.jpeg',
  },
  {
    tag: 'Event & Exhibition',
    title: 'Hostesses, Registration & Event Staff',
    text: 'Professional hostesses, registration coordinators, ushers, exhibition promoters, and team leaders for corporate events and trade shows.',
    meta: [['Professional', 'Grooming'], ['Turnkey', 'Coordination']],
    img: '/img4.jpeg',
  },
];

const steps = [
  {
    title: 'Share Brief',
    text: 'Submit project dates, location (Mumbai/Navi Mumbai/Thane), headcount required, and profile specs.',
    img: '/img10.jpg',
  },
  {
    title: 'Staff Shortlisting',
    text: 'We screen and select appropriate promoters, hostesses, or field staff from our verified database.',
    img: '/img7.jpg',
  },
  {
    title: 'Briefing & Check',
    text: 'Staff are briefed on product messaging, dress codes, and operational targets prior to deployment.',
    img: '/img8.jpg',
  },
  {
    title: 'Field Execution',
    text: 'Supervised on-ground deployment with real-time reporting and attendance verification.',
    img: '/img9.jpg',
  },
];

const glass = [
  { n: 5, k: 'drain', d: 0 },
  { n: 3, k: 'drain', d: 0.35 },
  { n: 1, k: 'drain', d: 0.7 },
  { n: 1, k: 'fill', d: 1.0 },
  { n: 3, k: 'fill', d: 0.7 },
  { n: 5, k: 'fill', d: 0.4 },
];

const services = [
  'Brand Promoters', 'Sales Promoters', 'Product Sampling Staff', 'Event Hostesses', 'Exhibition Staff',
  'Registration Staff', 'Mall Promoters', 'Roadshow Staff', 'Ushering Staff', 'Flier Distribution Staff',
  'Field Supervisors', 'Team Leaders', 'Mystery Shoppers', 'Audit Staff', 'In-Store Promoters',
];

const COLS = 9;
const ROWS = 6;



const FlawlessSteps = [
  {
    title: 'Requirement Intake',
    sub: 'Define campaign scope & headcount',
    file: 'CAMPAIGN_BRIEF.JSON',
    lines: [
      [['m', '// Project Requirement Matrix']],
      [['g', '$ '], ['t', 'shree216events Intake Protocol v2.4']],
      [],
      [['k', 'location'], ['t', ': '], ['s', "'Mumbai, Navi Mumbai, Thane'"], ['t', ',']],
      [['k', 'manpowerType'], ['t', ': '], ['s', "'Brand Promoters & Hostesses'"], ['t', ',']],
      [['k', 'campaignType'], ['t', ': '], ['s', "'Product Launch & Retail Activation'"], ['t', ',']],
      [],
      [['m', '✓ Requirement Verified']],
      [['m', '✓ Scope & Timeline Confirmed']],
    ],
  },
  {
    title: 'Staff Screening',
    sub: 'Verification, grooming & briefing',
    file: 'MANPOWER_ALLOCATION.TS',
    lines: [
      [['m', '// Screening & Grooming Verification']],
      [['p', 'import'], ['t', ' { ScreenedStaff } '], ['p', 'from'], ['s', " '@shree216events/manpower'"]],
      [],
      [['p', 'const'], ['t', ' promoterTeam = '], ['p', 'new'], ['o', ' ManpowerPool'], ['t', '({']],
      [['k', 'languageFluency'], ['t', ': '], ['s', "'English, Hindi, Marathi'"], ['t', ',']],
      [['k', 'trainingStatus'], ['t', ': '], ['s', "'Briefed on Product Pitch'"], ['t', ',']],
      [['k', 'dressCodeCompliance'], ['t', ': '], ['s', "'Verified'"], ['t', ',']],
      [['t', '});']],
    ],
  },
  {
    title: 'Field Deployment',
    sub: 'Punctual reporting & supervision',
    file: 'ONGROUND_OPERATIONS.TS',
    lines: [
      [['m', '// Real-Time Attendance & Location Tracking']],
      [['p', 'import'], ['t', ' { FieldSupervisor } '], ['p', 'from'], ['s', " '@shree216events/ops'"]],
      [],
      [['p', 'const'], ['t', ' executionUnit = '], ['p', 'new'], ['o', ' FieldSupervisor'], ['t', '({']],
      [['k', 'onTimeReporting'], ['t', ': '], ['s', "'100% Punctuality Guaranteed'"], ['t', ',']],
      [['k', 'teamLeadersAssigned'], ['t', ': '], ['s', "'Active Team Lead On-Site'"], ['t', ',']],
      [['t', '});']],
    ],
  },
  {
    title: 'Daily Reporting',
    sub: 'Footfall metrics & campaign data',
    file: 'CAMPAIGN_SUMMARY.JSON',
    lines: [
      [['m', '// End of Day Campaign Dashboard']],
      [['g', '$ '], ['t', 'Execution Insights Delivered']],
      [],
      [['m', 'Consolidating customer interactions...']],
      [['m', 'Verifying attendance logs...']],
      [],
      [['gb', '✓ Daily Campaign Summary Delivered']],
      [['link', '→ Direct Reporting to Brand Manager']],
    ],
  },
];

const INTERVAL = 5000;

const supportServices = [
  'Brand Promoters', 'Event Hostesses', 'Product Sampling', 'Exhibition Staff', 'Registration Teams',
  'Ushering Staff', 'Mall Activations', 'Roadshows', 'Field Supervisors', 'Sales Promoters',
];

const areas = [
  'Navi Mumbai', 'Thane West', 'BKC Bandra', 'Andheri West', 'Powai',
  'Lower Parel', 'Goregaon East', 'Vashi', 'Malad Mindspace', 'Mumbai Metro',
];

function Row({ items, dir, tone }) {
  // list is rendered twice so the loop is seamless
  const loop = [...items, ...items];
  return (
    <div className={`mq-row ${tone}`}>
      <div className={`mq-track ${dir}`}>
        {loop.map((t, i) => (
          <span className="mq-item" key={i} aria-hidden={i >= items.length}>
            <i />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}


export default function Home() {
   const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % steps.length), INTERVAL);
    return () => clearTimeout(id);
  }, [active, seen]);

  const cur = FlawlessSteps[active];
  return (
    <>
      <Navbar />

      <main className="hero" id="contact">
        <div className="photo" role="img" aria-label="shree216events promotional staff team" />
        <div className="in">
          <span className="tag">B2B Promotional Manpower &amp; Event Staffing</span>
          <h1>
            Mumbai Promotional<br />Staffing Agency.<br />Deployed Across Mumbai.
          </h1>
          <p className="lead">
            Shree216events supplies trained brand promoters, sales promoters, hostesses, product sampling staff, and event manpower for corporate activations, exhibitions, and retail campaigns in Mumbai, Navi Mumbai, and Thane.
          </p>
          <div className="hero-cta">
            <a className="b b1" href="#contact">Get a Quote</a>
            <a className="b b2" href="https://wa.me/917355512496" target="_blank" rel="noopener noreferrer">
              WhatsApp Direct <span>→</span>
            </a>
          </div>
          <div className="stats">
            <div><b>10K+</b><span>Field staff deployed</span></div>
            <div><b>100%</b><span>Punctuality guarantee</span></div>
            <div><b>3 Regions</b><span>Mumbai · Navi Mumbai · Thane</span></div>
          </div>
        </div>
      </main>

   <WhatsAppFab />
     


 <section className="why " id="about">
      <div className="why-in">
        <div className="pix" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${((i * 7) % 16) * 0.12}s` }} />
          ))}
        </div>
        <span className="why-tag">Why Shree216events</span>
        <h2>Professional event staffing<br />&amp; promotional manpower.</h2>

        <div className="why-grid">
          {cards.map((c) => (
            <article key={c.title} className={`card${c.wide ? ' wide' : ''}`}>
              <div className="ico">{c.svg}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="cats" id="services">
      <div className="cats-in">
        <div className="walk" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <i key={i} style={{ animationDelay: `${i * 0.1}s` }} />
          ))}
        </div>
        <span className="why-tag">Manpower Categories</span>

        <div className="cats-head">
          <h2>Promotional staff for<br />every marketing campaign.</h2>
          <p>From corporate exhibitions to retail sampling campaigns, we match trained staff to your exact brand tone.</p>
        </div>

        <div className="cats-list">
          {items.map((it) => (
            <article className="cat" key={it.title}>
              <div className="cat-img" style={{ backgroundImage: `url(${it.img})` }} role="img" aria-label={it.title} />
              <div className="cat-body">
                <span className="cat-tag">{it.tag}</span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                <div className="cat-meta">
                  {it.meta.map(([v, l]) => (
                    <div key={l}><b>{v}</b><span>{l}</span></div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="proc" id="process">
      <div className="proc-in">
        <div className="glass" aria-hidden="true">
          {glass.map((r, i) => (
            <div className="grow" key={i}>
              {Array.from({ length: r.n }).map((_, j) => (
                <i key={j} className={r.k} style={{ animationDelay: `${r.d + j * 0.04}s` }} />
              ))}
            </div>
          ))}
        </div>
        <span className="why-tag">Process</span>
        <h2>From campaign brief<br />to on-ground execution.</h2>

        <div className="proc-grid">
          {steps.map((s, i) => (
            <article className="step" key={s.title}>
              <div className="step-img" style={{ backgroundImage: `url(${s.img})` }} role="img" aria-label={s.title}>
                <span className="step-no">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="step-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="scope">
      <div className="scope-in">
        <div className="mosaic" aria-hidden="true">
          {Array.from({ length: COLS * ROWS }).map((_, i) => {
            const c = i % COLS;
            const r = Math.floor(i / COLS);
            return <i key={i} style={{ animationDelay: `${(c + r) * 0.12}s` }} />;
          })}
        </div>
        <span className="why-tag">Service Scope</span>
        <h2>15 specialized promotional<br />&amp; event staffing services.</h2>
        <p className="scope-lead">
          Our key service categories cover the full campaign lifecycle: brand promoters and sales promoters for product launches and retail activations, product sampling staff for trial campaigns, and event hostesses, registration teams and exhibition staff for conferences and trade shows. Every service below is delivered across Mumbai, Navi Mumbai, and Thane by supervised, deployment-ready field teams.
        </p>

        <div className="scope-grid">
          {services.map((s, i) => (
            <div className="svc" key={s}>
              <span>0{i + 1}</span>
              <b>{s}</b>
            </div>
          ))}
        </div>

        <div className="policy">
          <div>
            <span className="pol-tag">Strict Agency Scope Policy</span>
            <h3>Promotional &amp; Event Manpower Specialist Agency</h3>
            <p>Shree216events exclusively provides short-term promotional staff, brand promoters, event hostesses, sampling teams, and field execution personnel. We do NOT provide permanent HR recruitment, corporate office staffing, or security services.</p>
          </div>
          <a className="pol-btn" href="#services">View Full Services →</a>
        </div>
      </div>
    </section>
     <section className="exc" ref={ref}>
      <div className="exc-in">
        <span className="why-tag">Operational Excellence</span>
        <h2>Structured Execution.<br />Flawless On-Ground Delivery.</h2>

        <div className="exc-grid">
          <div className="exc-tabs" role="tablist">
            {FlawlessSteps.map((s, i) => (
              <button
                key={s.title}
                role="tab"
                aria-selected={i === active}
                className={`tab${i === active ? ' on' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="tab-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="tab-tx">
                  <b>{s.title}</b>
                  <em>{s.sub}</em>
                </span>
              </button>
            ))}
          </div>

          <div className="exc-panel">
            <div className="panel-top">
              <span>{cur.file}</span>
              <div className="dots">
                {FlawlessSteps.map((_, i) => (
                  <button key={i} aria-label={`Show step ${i + 1}`} className={i === active ? 'on' : ''} onClick={() => setActive(i)} />
                ))}
              </div>
            </div>
            <div className="code" key={active}>
              {cur.lines.map((ln, i) => (
                <div className="ln" key={i} style={{ animationDelay: `${i * 0.07}s` }}>
                  {ln.length === 0 ? '\u00A0' : ln.map(([c, t], j) => <span key={j} className={`c-${c}`}>{t}</span>)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
      <section className="mq" aria-label="Services and areas we cover">
      <Row items={supportServices} dir="to-left" tone="dark" />
      <Row items={areas} dir="to-right" tone="light" />
    </section>
    <LiveOps />
    <Faq />
    <Footer />
    </>
  );
}
