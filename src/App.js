// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Header from "../src/Components/Header";
import Footer from "../src/Components/Footer";

// Pages
import Home from "../src/Page/Home";
import About from "../src/Page/About";
import Contact from "../src/Page/Contact";
import Products from "../src/Page/Products";
import ProductDetail from "../src/Page/ProductDetail";

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Header shown on all pages */}
        <Header />

        {/* Routes (pages) */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
        </Routes>

        {/* Footer shown on all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
