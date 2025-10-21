// src/pages/Contact.js
import React from "react";
import styles from "../Page_Style/Contact.module.css";

const Contact = () => {
  return (
    <div className={styles.contactPage}>
      <div className={styles.contactContainer}>
        <div className={styles.formSection}>
          <h2>Get in Touch</h2>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          <form className={styles.contactForm}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <input type="text" name="subject" placeholder="Subject" />
            <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className={styles.infoSection}>
          <h3>Contact Information</h3>
          <p><strong>Address:</strong>  6KM KLP, Zahir Pir, Punjab, Pakistan</p>
          {/* <p><strong>Phone:</strong> +92 300 1234567</p> */}
          <p><strong>Email:</strong> info@rifaah.org</p>

          <h3>Our Location</h3>
          <div className={styles.mapWrapper}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1747.5559191488335!2d70.57546183646477!3d28.83553017483224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393a05007111ce23%3A0x18f976cb807f2706!2sTEZ%20RO%20PVT%20LTD!5e0!3m2!1sen!2s!4v1747915213094!5m2!1sen!2s"
              loading="lazy"
              allowFullScreen=""
              title="RIFAAH Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;