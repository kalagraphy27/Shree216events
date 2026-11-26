export default function Footer() {
  return (
    <>
      <section className="cta" id="contact-cta">
        <div className="cta-bg" aria-hidden="true" />
        <div className="cta-in">
          <h2>Need Promotional<br />Manpower?<br />Let&apos;s Discuss Your Campaign.</h2>
          <p>Deploy trained brand promoters, sales promoters, hostesses, registration staff and exhibition staff across Mumbai, Navi Mumbai, and Thane quickly for your next marketing activation or event.</p>
          <div className="cta-btns">
            <a className="b b2" href="https://wa.me/919307983192" target="_blank" rel="noopener noreferrer">
              WhatsApp Us
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 4h6v6" /><path d="M20 4 10 14" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="foot-in">
          <div className="foot-grid">
            <div className="foot-brand">
              <div className="foot-logo">
                {/* <span className="mark">D<i>m</i></span> */}
                <span className="brand">shree216events</span>
              </div>
              <p>B2B Promotional Manpower &amp; Event Staffing Agency serving Mumbai, Navi Mumbai, and Thane.</p>
                 <div className="foot-addr">
                <h4>Registered Head Office</h4>
                <address>
                  Ground Floor, Indraprasth Complex,<br />
                  Near Chintamani Hall, Navali Railway Crossing<br />
                  Palgarh, Maharashtra 401404
                </address>
              </div>
            </div>

            <div className="foot-col">
              <h4>Pages</h4>
              <a href="#">Home</a>
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
              {/* <a href="#faq">FAQ</a>
              <a href="#">Blog</a> */}
            </div>

            <div className="foot-col">
              <h4>Service Areas</h4>
              <span>Mumbai (Andheri, Bandra, BKC, Powai, Goregaon, Borivali, Malad)</span>
              <span>Navi Mumbai (Vashi, Nerul, Airoli)</span>
              <span>Thane (Thane West)</span>
            </div>

            <div className="foot-col" id="footer-contact">
              <h4>Direct Enquiry</h4>
              <a href="https://wa.me/919307983192" target="_blank" rel="noopener noreferrer">WhatsApp Us →</a>
              <a href="mailto:shree216events@gmail.com">shree216events@gmail.com</a>
              <a href="tel:+919307983192">+919307983192</a>
            </div>
          </div>

          <div className="foot-bar">
            <span>© 2026 shree216events. All rights reserved. </span>
            <div>
              <a href="#about">About Us</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}