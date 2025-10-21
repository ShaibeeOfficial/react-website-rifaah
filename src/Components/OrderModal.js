import React, { useState, useEffect } from "react";
import styles from "../styles/OrderModal.module.css";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const OrderModal = ({ onClose, onAddProduct }) => {
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProducts = async () => {
      const querySnapshot = await getDocs(collection(db, "products"));
      const fetched = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(fetched);
    };
    fetchProducts();
  }, []);

  const handleAdd = () => {
    const product = products.find(p => p.id === selectedProductId);
    if (product && quantity > 0) {
      onAddProduct({ ...product, quantity: parseInt(quantity, 10) });
      onClose();
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <h3>Select Product</h3>
        <select value={selectedProductId} onChange={e => setSelectedProductId(e.target.value)}>
          <option value="">-- Select Product --</option>
          {products.map(product => (
            <option key={product.id} value={product.id}>
              {product.name} - {product.variety} ({product.packSize} {product.packType})
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Quantity"
          min="1"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
        />
        <div className={styles.actions}>
          <button onClick={handleAdd}>Add Product</button>
          <button className={styles.cancel} onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
