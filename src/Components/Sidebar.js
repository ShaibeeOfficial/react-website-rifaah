import React from "react";
import styles from "./Sidebar.module.css";

const Sidebar = ({ onLogout, activeTab, setActiveTab }) => {
  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>
        <h2>Tezro</h2>
      </div>
      <ul className={styles.nav}>
        <li
          className={`${styles.navItem} ${activeTab === "orders" ? styles.active : ""}`}
          onClick={() => setActiveTab("orders")}
        >
          Orders
        </li>
        <li
          className={`${styles.navItem} ${activeTab === "profile" ? styles.active : ""}`}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </li>
        <li className={styles.navItem} onClick={onLogout}>
          Logout
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
