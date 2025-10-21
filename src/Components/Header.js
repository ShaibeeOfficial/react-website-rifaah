import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import styles from "../Page_Style/Header.module.css";
// import style from "../Page_Style/Header.module.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/products", label: "Products" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logoButton}>
      <div className={styles.logoSection}>
        <img
          src={require("../assets/rifaah_logo.png")}
          alt="RIFAAH"
          className={styles.logo}
        />
        <div className={styles.companyName}>RIFAAH CROP SCIENCES PVT. LTD</div>
      </div>
      </Link>

      {/* Desktop Navigation */}
      <nav className={`${styles.nav} ${styles.desktopNav}`}>
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Hamburger Icon */}
      <div className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        &#9776;
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className={`${styles.nav} ${styles.mobileNav}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
