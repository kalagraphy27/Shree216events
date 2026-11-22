'use client';
import { useState } from 'react';

const categories = [
  'Brand & Sales Promoters',
  'Product Sampling & Distribution',
  'Event & Exhibition Staffing',
  'Field Operations & Supervision',
  'Retail Compliance & Audits',
];
const regions = ['Mumbai', 'Navi Mumbai', 'Thane', 'Multiple Regions'];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const msg = [
      'New Quote Request — Deploymo',
      `Name: ${d.name}`,
      `Company: ${d.company || '-'}`,
      `Email: ${d.email || '-'}`,
      `Phone: ${d.phone}`,
      `Category: ${d.category}`,
      `Staff Count: ${d.count || '-'}`,
      `Location: ${d.location}`,
      `Dates: ${d.dates || '-'}`,
      `Brief: ${d.brief || '-'}`,
    ].join('\n');
    window.open(`https://wa.me/918982652749?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setSent(true);
  }

  return (
    <form className="cf" onSubmit={onSubmit}>
      <h2 className="cf-title">Campaign Staffing Quote Request</h2>

      <div className="cf-grid">
        <label className="cf-f">
          <span>Your Name</span>
          <input name="name" type="text" placeholder="Rajesh Sharma" required autoComplete="name" />
        </label>
        <label className="cf-f">
          <span>Company / Agency Name</span>
          <input name="company" type="text" placeholder="Brand Activations Pvt Ltd" autoComplete="organization" />
        </label>

        <label className="cf-f">
          <span>Work Email</span>
          <input name="email" type="email" placeholder="rajesh@agency.com" autoComplete="email" />
        </label>
        <label className="cf-f">
          <span>Phone / Mobile</span>
          <input name="phone" type="tel" placeholder="+91 98200 00000" required autoComplete="tel" />
        </label>

        <label className="cf-f">
          <span>Primary Manpower Category</span>
          <select name="category" required defaultValue="">
            <option value="" disabled>Select category...</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="cf-f">
          <span>Staff Count Required</span>
          <input name="count" type="text" placeholder="e.g. 5 Promoters, 1 Supervisor" />
        </label>

        <label className="cf-f">
          <span>Location(s)</span>
          <select name="location" required defaultValue="">
            <option value="" disabled>Select region...</option>
            {regions.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        <label className="cf-f">
          <span>Campaign Duration / Dates</span>
          <input name="dates" type="text" placeholder="e.g. 3 Days (Oct 15 - Oct 17)" />
        </label>

        <label className="cf-f cf-full">
          <span>Campaign Brief &amp; Requirements</span>
          <textarea name="brief" rows={3} placeholder="Describe the activation, target pitch, working hours, and profile requirements..." />
        </label>
      </div>

      <button className="cf-btn" type="submit">Submit Quote Request</button>
      {sent && <p className="cf-note" role="status">Opening WhatsApp with your request. Our team will reply within 24 hours.</p>}
    </form>
  );
}