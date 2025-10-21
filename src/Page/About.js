import React, { useEffect, useState } from "react";
import styles from "../Page_Style/About.module.css";
import tezroLogo from "../assets/rifaah_logo.png";
import CountUp from "react-countup";

const About = () => {
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const stats = document.getElementById("stats");
      if (stats && stats.getBoundingClientRect().top < window.innerHeight) {
        setStartCount(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={styles.about}>
      <section className={styles.intro}>
        <div className={styles.logoText}>
          <img src={tezroLogo} alt="RIFAAH LOGO" className={styles.logo} />
          <h1>RIFAAH CROP SCIENCES PVT. LTD</h1>
        </div>
        <p>
          Established in 2015, RIFAAH was founded with a vision to enhance agricultural
          innovation and sustainability in Pakistan. Driven by a commitment to quality and
          progress, we empower farmers with high-performance seeds rooted in excellence and
          deep respect for Pakistan’s agricultural heritage.
        </p>
      </section>


      <section className={styles.infoCards}>
        <div className={styles.card}>
          <h3>Mission</h3>
          <p>
            Deliver high-quality seeds that boost agricultural productivity, support, and
            empower farmers for a better future.
          </p>
        </div>
        <div className={styles.card}>
          <h3>Vision</h3>
          <p>
            Lead innovation in agriculture by providing trusted seed solutions that
            cultivate growth, resilience, and prosperity.
          </p>
        </div>
        <div className={styles.card}>
          <h3>Our Product</h3>
          <p>
            Our products are carefully selected, high-quality seeds designed to deliver
            exceptional yield, reliability, and performance across diverse farming needs.
          </p>
        </div>
      </section>

      <section className={styles.stats} id="stats">
        <h2>Achievements That <span className={styles.proudText}>We Are Proud Of</span></h2>
        <div className={styles.statCards}>
          <div className={styles.stat}>
            <h3>
              {startCount && <CountUp start={100} end={4001} duration={3} />}+
            </h3>
            <p>Happy Customers</p>
          </div>
          <div className={styles.stat}>
            <h3>
              {startCount && <CountUp start={100} end={1000} duration={3} />}+
            </h3>
            <p>Employee</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
