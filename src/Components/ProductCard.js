// src/components/ProductCard.js
import React from "react";
import styles from "../styles/ProductCard.module.css";

const ProductCard = ({ product }) => {
  return (
    <div className={styles.card}>
      <div className={styles.titleRow}>
        <h3>{product.name}</h3>
        {!product.inStock && <span className={styles.outOfStock}>Out of stock</span>}
      </div>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.prices}>
        <span className={styles.original}>₨ {product.originalPrice}</span>
        <span className={styles.sale}>₨ {product.salePrice}</span>
      </p>
      <button
        className={styles.button}
        disabled={!product.inStock}
      >
        {product.action}
      </button>
    </div>
  );
};

export default ProductCard;
