import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { navLinks } from '../../assets/constants';

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <motion.header 
      className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="inner">
        <a href="#hero" className="logo">
          <span className="logo-icon">✦</span>
          <span className="logo-text">Xai</span>
        </a>

        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }, index) => (
              <motion.li 
                key={name} 
                className="group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1), duration: 0.5 }}
              >
                <a href={link}>
                  <span className="nav-text">{name}</span>
                  <span className="underline" />
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>

        <motion.div 
          className="nav-actions"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <a href="#login" className="login-btn">
            Log in
          </a>
          <a href="#contact" className="cta-btn">
            <span>Get Started</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </motion.div>
      </div>
      
      {/* Gradient orb follower */}
      <div 
        className="gradient-orb"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
      />
    </motion.header>
  );
}

export default NavBar;