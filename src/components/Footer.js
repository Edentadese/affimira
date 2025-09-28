import "./Footer.css";

export default function Footer(){
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">Afimira</div>
            <p className="mute">Created with real energy from 2025</p>
          </div>
          <div>
            <div className="f-title">Quick Links</div>
            <div className="f-links">
              <a href="#home">Home</a>
              <a href="#pricing">Pricing</a>
              <a href="#reviews">Reviews</a>
            </div>
          </div>
          <div>
            <div className="f-title">Get in touch</div>
            <form className="f-form">
              <input placeholder="Email address" />
              <button className="btn btn-outline">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="copy">© 2025 Afimira. All rights reserved.</div>
      </div>
    </footer>
  );
}
