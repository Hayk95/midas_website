import React from 'react';
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="ft">
      {/* Top accent line */}
      <div className="ft__accent" />

      <div className="ft__inner">
        {/* Col 1 — Brand */}
        <div className="ft__col ft__col--brand">
          <Link href="/" className="ft__logo-link">
            <img src="/logo.svg" alt="MidasWay Logistics" className="ft__logo" />
          </Link>
          <p className="ft__tagline">
            Reliable vehicle transport across all 50 states. Fast quotes, insured shipments, door-to-door delivery.
          </p>
          <div className="ft__badges">
            <div className="ft__badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <div>
                <span className="ft__badge-label">MC: 1698663</span>
                <span className="ft__badge-label">DOT: 4346042</span>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2 — Services */}
        <div className="ft__col">
          <h4 className="ft__heading">Services</h4>
          <ul className="ft__list">
            <li><Link href="/services">All services</Link></li>
            <li><Link href="/car-shipping">Car Shipping</Link></li>
            <li><Link href="/motorcycle-transport">Motorcycle Transport</Link></li>
            <li><Link href="/freight-shipping">Freight Shipping</Link></li>
            <li><Link href="/enclosed-transport">Enclosed Transport</Link></li>
            <li><Link href="/door-to-door">Door-to-Door</Link></li>
          </ul>
        </div>

        {/* Col 3 — Company */}
        <div className="ft__col">
          <h4 className="ft__heading">Company</h4>
          <ul className="ft__list">
            <li><Link href="/request-shipment-cost">Request Shipment Cost</Link></li>
            <li><Link href="/terms-and-conditions">Terms &amp; Conditions</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link href="/cookie-preferences">Cookie Preferences</Link></li>
          </ul>
        </div>

        {/* Col 4 — Contact */}
        <div className="ft__col">
          <h4 className="ft__heading">Get in Touch</h4>
          <div className="ft__contact">
            <a href="tel:+18005551234" className="ft__contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              <span>(747) 281-3174</span>
            </a>
            <a href="mailto:info@midaswaylogistics.com" className="ft__contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>
              <span>info@midaswaylogistics.com</span>
            </a>
          </div>
          <div className="ft__socials">
            <a href="https://www.facebook.com/share/18DnrpeYpt/?mibextid=wwXIfr" aria-label="Facebook" className="ft__social" target={'_blank'}>
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href="https://www.instagram.com/midasway.logistics?igsh=MWdyenBycWk2NzZ2eQ==" aria-label="Instagram" className="ft__social" target={'_blank'}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="ft__social">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z"/></svg>
            </a>
            <a href="#" aria-label="X" className="ft__social">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="ft__bottom">
        <p>&copy; {new Date().getFullYear()} Midas Way Logistics. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
