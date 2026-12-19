import { Link } from "react-router-dom";
import "./Header.css";

function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          Suviner
        </Link>

        <nav className="header-nav">
          <Link to="/">Bosh sahifa</Link>
          <Link to="/catalog">Katalog</Link>
          <Link to="/about">Biz haqimizda</Link>
          <Link to="/contact">Aloqa</Link>
        </nav>

        <Link to="/cart" className="header-cart">
          Savatcha ({cartCount})
        </Link>
      </div>
    </header>
  );
}

export default Header;
