import React from "react";
import styles from "../Page_Style/Footer.module.css";
import { FaFacebookF, FaWhatsapp, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.topSection}>
        <div className={styles.about}>
          <div className={styles.logoSection}>
            <img
              src={require("../assets/rifaah_logo.png")}
              alt="RIFAAH"
              className={styles.logo}
            />
            <h2>RIFAAH CROP SCIENCES PVT. LTD</h2>
          </div>
          <p>
            RIFAAH is a reliable source of premium hybrid and field crop seeds,
            supporting farmers with high-yield, quality-assured products. With
            RIFAAH, every seed counts toward a successful harvest.
          </p>
          <div className={styles.socials}>
            <a href="https://www.facebook.com/TezroGroup/" target="_blank" rel="noreferrer">
              <FaFacebookF />
            </a>
            <a href="https://whatsapp.com/channel/0029Vb60rFm9MF9AYtxXhg0N" target="_blank" rel="noreferrer">
              <FaWhatsapp />
            </a>
            <a href="https://www.youtube.com/@TezroGroup" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className={styles.links}>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/products">Seed</a></li>
            <li><a href="/products">Shop</a></li>
          </ul>
        </div>

        <div className={styles.contact}>
          <h3>Get In Touch</h3>
          <p>Email: <a href="mailto:info@tezro.pk">info@rifaah.org</a></p>
          {/* <p>Phone: <a href="tel:+923450040923">+92 345 0040 923</a></p> */}
        </div>

        <div className={styles.map}>
          <h3>Our Location</h3>
          <iframe
            title="RIFAAH Location"
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1747.5603825702024!2d70.57678940268178!3d28.835264375020206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1747822633435!5m2!1sen!2s"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} RIFAAH CROP SCIENCES PVT. LTD  - ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};

export default Footer;