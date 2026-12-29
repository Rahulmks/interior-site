// ============================================
// Footer Component - Spaciq Interiors
// Displays business info, service areas,
// contact details, legal links, and
// pricing disclaimer.
// ============================================

import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import { siteConfig } from "../constants/siteConfig";
import "../styles/footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        {/* Footer Grid */}
        <div className="footer-grid">
          {/* Business Info */}
          <div className="footer-section">
            <Link to="/" className="footer-logo" aria-label="Spaciq Interiors home">
              <BrandLogo variant="stacked" />
            </Link>
            <p>
              Transforming spaces with thoughtful interior design.
              Serving homes and offices across Chennai's IT corridor.
            </p>
          </div>

          {/* Service Areas */}
          <div className="footer-section">
            <h3>Service Areas</h3>
            <ul>
              {siteConfig.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={`tel:${siteConfig.phoneNumber}`}>
                  Phone: {siteConfig.phoneNumber}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="footer-section">
            <h3>Legal</h3>
            <ul>
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms &amp; Conditions</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} {siteConfig.businessName}. All rights
            reserved.
          </p>
          <p>{siteConfig.pricingDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
