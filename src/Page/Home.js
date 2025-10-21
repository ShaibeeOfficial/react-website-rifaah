import React from "react";
import styles from "../Page_Style/Home.module.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.overlay}>
          <div className={styles.heroContent}>
            <div className={styles.logoSection}>
              <img
                src={require("../assets/rifaah_logo.png")}
                alt="TEZRO"
                className={styles.logo}
              />
              <div className={styles.companyName}>RIFAAH CROP SCIENCES PVT. LTD</div>
            </div>
            <p>
              Premium Hybrid and Field crop Seeds, Empowering Farmers for a Better Harvest.
            </p>
            <Link to="/products" className={styles.ctaButton}>
              Explore Seeds
            </Link>
          </div>
        </div>
      </section>

      {/* Product Overview Section */}
      <section className={styles.products}>
        <h2>Our Seeds</h2>
        <div className={styles.seedTypes}>
          <div className={styles.seedCard}>
            <h3>Hybrid Corn</h3>
            <p>High-yield, disease-resistant hybrid corn seeds.</p>
          </div>
          <div className={styles.seedCard}>
            <h3>Sunflower</h3>
            <p>Top-performing sunflower seeds for profitable harvests.</p>
          </div>
          <div className={styles.seedCard}>
            <h3>Wheat & Rice</h3>
            <p>Staple crop varieties with excellent adaptation and yield.</p>
          </div>
        </div>
      </section>


      {/* About Section */}
      <section className={styles.about}>
        <h2>About Us</h2>
        <p>
          At RIFAAH, we’re committed to delivering high-quality seeds tailored for local
          agricultural needs. With our experience and dedication, we help farmers maximize
          their yields and grow with confidence.
        </p>
      </section>

      
      {/* Why Tezro Section */}
      <section className={styles.whyTezro}>
        <h2>Why Choose RIFAAH?</h2>
        <ul>
          <li>🌱 Trusted by Farmers Across the Region</li>
          <li>🌾 Quality-Assured & Tested Seeds</li>
          <li>🤝 Personalized Support from Field Experts</li>
        </ul>
      </section>

      {/* Contact CTA Section */}
      <section className={styles.contactCta}>
        <h2>Need Help Choosing the Right Seeds?</h2>
        <p>Our support team is here to help you make the best decision for your farm.</p>
        <Link to="/contact" className={styles.ctaButton}>
          Contact Us
        </Link>
      </section>
    </div>
  );
};

export default Home;
