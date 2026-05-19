const Footer = () => {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <h3>HungerRelief</h3>
          <p>Delivering happiness, one meal at a time.</p>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <a href="#" id="footer-about">About Us</a>
          <a href="#" id="footer-careers">Careers</a>
        </div>
        <div className="footer-col">
          <h4>Partners</h4>
          <a href="#" id="footer-partner">Partner with Us</a>
          <a href="#" id="footer-riders">Riders</a>
        </div>
        <div className="footer-col">
          <h4>Legal</h4>
          <a href="#" id="footer-terms">Terms &amp; Conditions</a>
          <a href="#" id="footer-privacy">Privacy Policy</a>
        </div>
        <div className="footer-col">
          <h4>Stay Updated</h4>
          <a href="#" id="footer-newsletter">Newsletter</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 HungerRelief. All flavors reserved.</p>
        <div className="footer-icons">
          <span id="footer-globe">🌐</span>
          <span id="footer-settings">⚙️</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
