import React from "react";
import { useNavigate } from "react-router-dom";
import productsData from "../data/productsData";
import styles from "../Page_Style/Products.module.css";

const Products = () => {
  const navigate = useNavigate();

  const groupedByCategory = productsData.reduce((acc, product) => {
    acc[product.category] = acc[product.category] || [];
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <div className={styles.productsContainer}>
      <h1 className={styles.pageTitle}>Our Products</h1>

      {Object.entries(groupedByCategory).map(([category, products]) => (
        <div key={category} className={styles.categorySection}>
          <h2 className={styles.categoryTitle}>{category}</h2>
          <div className={styles.productsGrid}>
            {products.map((product) => (
              <div
                key={product.id}
                className={styles.productCard}
                onClick={() => navigate(`/products/${product.slug}`)}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={product.image || "/images/default-seed.jpg"}
                    alt={product.variety}
                    className={styles.productImage}
                  />
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.productVariety}>{product.variety}</h3>
                  <p className={styles.productDetail}><strong>Crop:</strong> {product.crop}</p>
                  <p className={styles.productDetail}><strong>Type:</strong> {product.type}</p>
                  <p className={styles.productDetail}><strong>Pack:</strong> {product.packSize}</p>
                  <button className={styles.readMoreBtn}>Read More</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
