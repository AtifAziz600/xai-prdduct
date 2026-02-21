import { socialImgs } from "../../assets/constants";
import { motion } from "framer-motion";

const footerLinks = {
  product: [
    { name: "Features", link: "#features" },
    { name: "Integrations", link: "#integrations" },
    { name: "Pricing", link: "#pricing" },
    { name: "Changelog", link: "#changelog" },
  ],
  company: [
    { name: "About", link: "#about" },
    { name: "Blog", link: "#blog" },
    { name: "Careers", link: "#careers" },
    { name: "Contact", link: "#contact" },
  ],
  legal: [
    { name: "Privacy Policy", link: "#privacy" },
    { name: "Terms of Service", link: "#terms" },
    { name: "Cookie Policy", link: "#cookies" },
  ],
};

const Footer = () => {
  return (
    <footer className="footer">
      {/* Gradient top border */}
      <div className="footer-gradient-top" />
      
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-brand">
          <a href="#hero" className="logo">
            <span className="logo-icon">✦</span>
            <span className="logo-text">Xai</span>
          </a>
          <p className="brand-desc">
            Transform your data into actionable intelligence with AI-powered insights.
          </p>
          <div className="socials">
            {socialImgs.map((socialImg, index) => (
              <motion.a
                key={index}
                href="#"
                className="icon"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <img src={socialImg.imgPath} alt={socialImg.name} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Product Links */}
        <div className="footer-column">
          <h4>Product</h4>
          <ul>
            {footerLinks.product.map((link) => (
              <li key={link.name}>
                <a href={link.link}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Links */}
        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            {footerLinks.company.map((link) => (
              <li key={link.name}>
                <a href={link.link}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Links */}
        <div className="footer-column">
          <h4>Legal</h4>
          <ul>
            {footerLinks.legal.map((link) => (
              <li key={link.name}>
                <a href={link.link}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Md Aitf Aziz. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
