import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, width: "100%", zIndex: 1000,
      padding: "16px 40px",
      background: scrolled ? "rgba(10,10,15,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
      transition: "all 0.3s ease",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      boxSizing: "border-box"
    }}>
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <span style={{
            fontSize: "22px", fontWeight: "800",
            background: "linear-gradient(45deg,#4F46E5,#9333EA,#ec4899)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            {"Sheta Freya"}
          </span>
        </Link>
      </motion.div>

      {/* Desktop Links */}
      <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
        {navItems.map((item, i) => (
          <motion.div key={item.name}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link to={item.path} style={{
              textDecoration: "none",
              color: location.pathname === item.path ? "#818cf8" : "rgba(255,255,255,0.7)",
              fontSize: "15px", fontWeight: "500",
              borderBottom: location.pathname === item.path
                ? "2px solid #818cf8" : "2px solid transparent",
              paddingBottom: "4px",
              transition: "all 0.2s"
            }}>
              {item.name}
            </Link>
          </motion.div>
        ))}

        <motion.a
          href="/ShetaFreya.pdf" target="_blank"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            padding: "8px 20px", borderRadius: "25px",
            background: "linear-gradient(45deg,#4F46E5,#9333EA)",
            color: "white", textDecoration: "none",
            fontSize: "14px", fontWeight: "600"
          }}
        >
          Resume
        </motion.a>
      </div>
    </nav>
  );
};

export default Navbar;