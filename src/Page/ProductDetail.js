import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/productsData";
import styles from "../Page_Style/ProductDetail.module.css";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h2>Product not found</h2>
        <Link to="/products" className={styles.backLink}>← Back to Products</Link>
      </div>
    );
  }

  return (
    <div className={styles.detailPage}>
      <div className={styles.card}>
        <img
          src={product.image || "/images/default-seed.jpg"}
          alt={product.variety}
          className={styles.image}
        />
        <h1>{product.variety}</h1>
        <p><strong>Crop:</strong> {product.crop}</p>
        <p><strong>Type:</strong> {product.type}</p>
        <p><strong>Pack Size:</strong> {product.packSize}</p>
        <div className={styles.urduDescription}>
          <h3>تفصیل:</h3>
          <p><strong>پیداوار کی تفصیل:</strong> {product.descriptionUrdu}</p>
        </div>
        <Link to="/products" className={styles.backLink}>← Back to Products</Link>
      </div>
    </div>
  );
};

export default ProductDetail;
