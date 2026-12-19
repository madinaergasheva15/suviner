import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>Suviner</h3>
          <p>
            O'zbekiston milliy hunarmandchiligi va zamonaviy qo'l mehnati
            sovg'alari.
          </p>
        </div>

        <div className="footer-links">
          <h4>Sahifalar</h4>
          <Link to="/">Bosh sahifa</Link>
          <Link to="/catalog">Katalog</Link>
          <Link to="/about">Biz haqimizda</Link>
          <Link to="/contact">Aloqa</Link>
        </div>

        <div className="footer-contact">
          <h4>Aloqa</h4>
          <p>Tel: +998 90 123 45 67</p>
          <p>Manzil: Toshkent shahri</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Suviner. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
}

export default Footer;
