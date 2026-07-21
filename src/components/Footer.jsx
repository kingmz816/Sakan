export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="app-shell">
        <div className="footer-brand">sakan<span>.bh</span></div>
        <p className="footer-tagline">
          Real flats. Real owners. No agents. Bahrain's listing site for renting directly from verified flat owners.
        </p>
        <a
          className="footer-contact"
          href="https://wa.me/97300000000"
          target="_blank"
          rel="noreferrer"
        >
          Contact us on WhatsApp
        </a>
        <div className="footer-copyright">© {new Date().getFullYear()} sakan.bh. All rights reserved.</div>
      </div>
    </footer>
  );
}

export { Footer };
