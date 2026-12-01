const footerLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Shop', href: '#celebration' },
  { label: 'Gifting', href: '#gifting-banner' },
  { label: 'About Us', href: '#experience' },
  { label: 'Contact', href: '#enquiry' },
  { label: 'Diwali Special', href: '#diwali-special' },
  { label: 'Diwali Catalogue', href: '#specials-grid' },
];

const serviceLinks = [
  { label: 'Custom Gifting', href: '#enquiry' },
  { label: 'Dry Fruits', href: '#traditions' },
  { label: 'Milk Sweets', href: '#celebration' },
  { label: 'Home Delivery', href: '#categories' },
  { label: 'Thanjavur Deliveries', href: '#categories' },
  { label: 'Signature Sweets', href: '#traditions' },
];

function Footer() {
  return (
    <footer className="site-footer">
      <img
        src="/assets/img_86aade1b8453ba3ad08008e82864c54b7b7d6a0c.png"
        alt=""
        className="footer-diya-decor"
        width="180"
        height="180"
      />
      <div
        className="footer-top-border"
        style={{ backgroundImage: "url('/assets/img_8f82a9d183e5f732d8dd3b54d902900811e57787.png')" }}
      ></div>
      <div
        className="footer-main"
        style={{ backgroundImage: "url('/assets/img_1b4347c99c1601db5eef0fb230df65aec1efdf28.png')" }}
      >
        <div className="footer-grid">
          <div className="footer-brand-col">
            <img
              src="/assets/img_67c3adfb5f929c019881295ddeed2bfcce9747a5.png"
              alt="Bombay Sweets India"
              className="footer-logo"
              width="150"
              height="92"
            />
            <h2 className="footer-assist-heading gold-foil-heading">We'd be happy to assist you</h2>
            <a href="mailto:info@bombaysweets.co.in" className="footer-contact-line">
              info@bombaysweets.co.in
            </a>
            <p className="footer-contact-line">Monday - Sunday</p>
            <p className="footer-contact-line">09:00 AM - 10:00 PM</p>
          </div>
          <div className="footer-col">
            <h3 className="footer-col-title">Order From Us</h3>
            <ul className="footer-links">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="footer-col-title">Service</h3>
            <ul className="footer-links">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="footer-col-title">Legal</h3>
            <ul className="footer-links">
              <li>
                <a href="#top">Shipping Policy</a>
              </li>
              <li>
                <a href="#top">Terms &amp; Conditions</a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3 className="footer-col-title">Follow Us</h3>
            <div className="social-links">
              <a href="#top" aria-label="Facebook">
                <img src="/assets/icon_facebook.svg" alt="Facebook" width="16" height="16" />
              </a>
              <a href="#top" aria-label="Instagram">
                <img src="/assets/icon_instagram.svg" alt="Instagram" width="16" height="16" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright-bar">
        <p>
          All rights reserved | © 2025 BEEM SINGH GURUDHAYAL SHARMA SUBRAMANI | Maintained By YOGA'S IT Solutions
        </p>
      </div>
    </footer>
  );
}

export default Footer;
