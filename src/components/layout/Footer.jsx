import { Link } from 'react-router-dom';

export default function Footer({ categories = [] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__logo">Aurelia Fine Jewelry</p>
          <p className="footer__tagline">Exquisite handcrafted jewelry, ethically sourced diamonds, and timeless custom designs.</p>
        </div>

        <div>
          <h3>Shop Collection</h3>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <Link to={`/category/${category.id}`}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Support</h3>
          <ul>
            <li><Link to="/">Contact us</Link></li>
            <li><Link to="/">Shipping &amp; returns</Link></li>
            <li><Link to="/">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3>Company</h3>
          <ul>
            <li><Link to="/">About Us</Link></li>
            <li><Link to="/">Careers</Link></li>
            <li><Link to="/">Privacy policy</Link></li>
          </ul>
        </div>
      </div>

      <p className="footer__copyright">© {year} Aurelia Fine Jewelry. All rights reserved.</p>
    </footer>
  );
}
